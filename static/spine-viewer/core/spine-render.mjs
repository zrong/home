import { runtime, loadRig } from "./rig.mjs";
import { validateReview } from "./model.mjs";

function record(history, item) {
  if (history.length >= 5000) history.shift();
  history.push(item);
}

export async function spineRenderer(canvas, { doc, clip, t, previous, transition }, url) {
  validateReview(doc);
  await runtime();
  const r = doc.registration,
    spec = t.format === "master" ? doc.skinMaster.skeleton : doc.skeleton;
  const response = await fetch(url(spec.json), { redirect: "error" });
  if (!response.ok) throw Error("骨架读取失败：" + response.status);
  const raw = await response.json();
  if (!/^3\.8(?:\.|$)/.test(raw.skeleton?.spine)) throw Error("仅支持 Spine 3.8");
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: true,
  });
  if (!gl) throw Error("浏览器不支持 WebGL");
  try {
    const { data, atlas } = await loadRig(spec, raw, gl, url);
    for (const c of doc.clips) {
      const a = data.findAnimation(c.name);
      if (!a || Math.abs(a.duration - c.duration) > 1e-5)
        throw Error("骨架缺失动作或动作时长不匹配：" + c.name);
    }
    const action = data.findAnimation(clip.name);
    const skeleton = new spine.Skeleton(data),
      config = new spine.AnimationStateData(data);
    for (const m of doc.transitions || []) config.setMix(m.from, m.to, m.mixSeconds);
    const state = new spine.AnimationState(config);
    const stats = { elapsed: 0, normalUpdates: 0, seekCount: 0, completions: [], events: [] };
    let advancing = false,
      last,
      focus,
      closed = false;
    state.addListener({
      complete(e) {
        if (advancing)
          record(stats.completions, {
            action: e.animation.name,
            trackTime: e.trackTime,
            at: stats.elapsed,
          });
      },
      event(e, v) {
        if (advancing)
          record(stats.events, { action: e.animation.name, name: v.data.name, time: v.time });
      },
    });
    // 在新骨架上重建上一段轨道，避免跨 WebGL 上下文复用 TrackEntry。
    const outgoing = transition && previous?.state?.getCurrent(0);
    if (
      outgoing &&
      previous.url(previous.spec.json) === url(spec.json) &&
      config.getMix(data.findAnimation(outgoing.animation.name), action) > 0
    ) {
      const entry = state.setAnimation(0, outgoing.animation.name, outgoing.loop);
      entry.animationEnd = outgoing.animationEnd;
      entry.trackTime = outgoing.trackTime;
      state.apply(skeleton);
    }
    previous = null;
    const batch = new spine.webgl.PolygonBatcher(gl),
      shader = spine.webgl.Shader.newTwoColoredTextured(gl),
      renderer = new spine.webgl.SkeletonRenderer(gl),
      mvp = new spine.webgl.Matrix4();
    renderer.premultipliedAlpha = spec.premultipliedAlpha === true;
    mvp.ortho2d(
      r.skeletonOriginX,
      r.skeletonOriginY,
      r.canvasWidth,
      r.yUp ? r.canvasHeight : -r.canvasHeight,
    );
    if (!t.events.length)
      t.events = (raw.animations[clip.name]?.events ?? []).map((e) => ({
        ...e,
        kind: "runtime",
        time: e.time ?? 0,
      }));

    function paint() {
      if (closed) return;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      shader.bind();
      shader.setUniformi(spine.webgl.Shader.SAMPLER, 0);
      shader.setUniform4x4f(spine.webgl.Shader.MVP_MATRIX, mvp.values);
      batch.begin(shader);
      const restore = [];
      let visible = false;
      try {
        if (focus)
          for (const slot of skeleton.drawOrder) {
            const a = slot.getAttachment();
            if (!a?.region) continue;
            if (a.region === focus.region) {
              if (slot.bone.active && slot.color.a > 0 && a.color.a > 0) visible = true;
            } else {
              restore.push([slot, slot.color.a]);
              slot.color.a *= focus.mode === "isolate" ? 0 : 0.18;
            }
          }
        renderer.draw(batch, skeleton);
      } finally {
        for (const [slot, alpha] of restore) slot.color.a = alpha;
        batch.end();
        shader.unbind();
      }
      focus?.report(visible);
    }
    return {
      data,
      atlas,
      state,
      skeleton,
      spec,
      stats,
      url,
      canvas,
      locate(target) {
        focus = target;
        paint();
      },
      draw(time, playing, speed, options, extra) {
        if (closed) return;
        const { loop = false, advance = playing } = extra ?? options ?? {};
        if (last === time) return;
        const delta = time - last + (time < last && loop ? t.duration : 0);
        advancing = advance && delta >= 0;
        if (advancing) {
          state.getCurrent(0).loop = loop;
          stats.elapsed += delta;
          stats.normalUpdates++;
          state.update(delta);
        } else {
          if (last !== undefined || time !== 0) {
            stats.seekCount++;
            state.clearTracks();
            skeleton.setToSetupPose();
          }
          const entry = state.setAnimation(0, clip.name, loop && time < t.duration);
          entry.animationEnd = t.duration;
          entry.trackTime = stats.elapsed = time;
        }
        last = time;
        state.apply(skeleton);
        skeleton.updateWorldTransform();
        paint();
        if (advancing) this.onAdvance?.();
        advancing = false;
      },
      close() {
        if (closed) return;
        closed = true;
        focus?.clear();
        atlas.dispose();
        batch.dispose();
        shader.dispose();
        gl.getExtension("WEBGL_lose_context")?.loseContext();
      },
    };
  } catch (error) {
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    throw error;
  }
}
