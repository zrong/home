/** 预览包的可独立验证时间语义；无浏览器与运行时依赖。 */
export function validateReview(p) {
  if (p.format !== "spine-review/1" || p.schemaVersion !== 1) throw Error("预览包格式不受支持");
  if (!["monster", "prop", "character"].includes(p.kind)) throw Error("素材类型须为怪物、道具或人物");
  if (!/^3\.8(?:\.|$)/.test(p.skeleton?.spineVersion)) throw Error("本页只加载 Spine 3.8 数据");
  const r = p.registration;
  if (
    !r ||
    ![r.canvasWidth, r.canvasHeight].every((v) => Number.isFinite(v) && v > 0) ||
    ![r.skeletonOriginX, r.skeletonOriginY].every(Number.isFinite) ||
    typeof r.yUp !== "boolean"
  )
    throw Error("源画布注册参数不完整");
  if (!p.clips?.length) throw Error("缺少动作");
  const names = new Set();
  for (const c of p.clips) {
    if (!c.name || names.has(c.name)) throw Error("动作名称缺失或重复");
    names.add(c.name);
    if (!["once", "loop"].includes(c.mode) || c.loop !== (c.mode === "loop"))
      throw Error(`动作 ${c.name} 的播放模式不受支持或相互矛盾`);
    if (!(c.duration > 0 && Number.isFinite(c.duration))) throw Error(`动作 ${c.name} 时长无效`);
    const fs = c.sourceFrames || [],
      ts = c.sourceFrameTimes || [];
    if (
      fs.length !== ts.length ||
      (fs.length &&
        (ts[0] !== 0 ||
          ts.some(
            (t, i) => !Number.isFinite(t) || t < 0 || t >= c.duration || (i && t <= ts[i - 1]),
          )))
    )
      throw Error(`动作 ${c.name} 原帧时间表无效`);
    if (!fs.length && !c.sourceVideo && !p.skinMaster?.skeleton?.json)
      throw Error(`动作 ${c.name} 没有参考源`);
    if (c.sourceVideo) {
      const v = c.sourceVideo,
        parts = videoParts(c);
      if (
        !parts.length ||
        !Number.isFinite(v.duration) ||
        v.duration <= 0 ||
        (v.targetDuration != null
          ? !Number.isFinite(v.targetDuration) || Math.abs(v.targetDuration - c.duration) > 1e-6
          : v.duration + 1e-7 < c.duration) ||
        !["original_video", "derived_from_frames"].includes(v.provenance) ||
        parts.some(
          (p) =>
            !p.path ||
            !Number.isFinite(p.startTime) ||
            p.startTime < 0 ||
            !Number.isFinite(p.duration) ||
            p.duration <= 0 ||
            !["original_video", "derived_from_frames"].includes(p.provenance) ||
            !validTimes(p),
        ) ||
        !validTimes(v) ||
        (v.segments && Math.abs(parts.reduce((s, p) => s + p.duration, 0) - v.duration) > 1e-6)
      )
        throw Error(`动作 ${c.name} 视频注册无效`);
    }
  }
  for (const t of p.transitions || [])
    if (!names.has(t.from) || !names.has(t.to) || !Number.isFinite(t.mixSeconds) || t.mixSeconds < 0)
      throw Error("动作过渡配置无效");
  return p;
}
function validTimes({ frameTimes: ts, duration }) {
  return (
    ts === undefined ||
    (Array.isArray(ts) &&
      ts[0] === 0 &&
      ts.every((t, i) => Number.isFinite(t) && t < duration && (!i || t > ts[i - 1])))
  );
}

// 多段拼接仅在显式声明目标时长时变速；所有 part 的 offset 均为未变速的源秒。
export function videoRatio(clip) {
  return clip?.sourceVideo?.targetDuration ? clip.sourceVideo.duration / clip.duration : 1;
}
export function videoParts(clip) {
  const v = clip.sourceVideo;
  if (!v) return [];
  let offset = 0;
  return (v.segments ?? [v]).map((part) => {
    const result = {
      ...part,
      offset,
      duration: v.segments || v.targetDuration ? part.duration : clip.duration,
    };
    offset += part.duration;
    return result;
  });
}
export function videoPart(clip, t) {
  return videoParts(clip).findLast((part) => t + 1e-8 >= part.offset);
}

export function frameIndex(times, time) {
  let n = 0;
  while (n + 1 < times.length && times[n + 1] <= time + 1e-8) n++;
  return n;
}
export function displayTime(elapsed, duration, loop) {
  return loop ? elapsed % duration : Math.min(duration, elapsed);
}
export function stepTime(clip, time, direction, source) {
  const frames = source !== "video" && clip.sourceFrameTimes?.length;
  const times = frames
    ? clip.sourceFrameTimes
    : (clip.sourceVideo?.frameTimes ??
      videoParts(clip).flatMap((p) => (p.frameTimes || []).map((t) => t + p.offset)));
  const ratio = frames ? 1 : videoRatio(clip);
  const ts = ratio === 1 ? times : times.map((t) => t / ratio);
  if (direction < 0 && time >= clip.duration && ts.length) return ts.at(-1);
  if (ts.length)
    return ts[Math.max(0, Math.min(ts.length - 1, frameIndex(ts, time) + Math.sign(direction)))];
  return Math.max(0, Math.min(clip.duration, time + Math.sign(direction) / 30));
}

export function shouldLoop(clip, mode) {
  return mode === "always" || (mode !== "once" && clip.loop);
}

// 以相对画布中心的偏移量定位。切换版本或改变窗口大小时沿用同一观察点。
export function fitView(w, h, width, height, zoom, x = 0, y = 0) {
  const factor = Math.min(w / width, h / height) * zoom;
  const bound = (offset, extent, viewport) => {
    const max = Math.max(0, (extent - viewport) / 2);
    return max ? Math.max(-max, Math.min(max, offset * extent)) : 0;
  };
  const cw = width * factor,
    ch = height * factor;
  return { width: cw, height: ch, dx: bound(x, cw, w), dy: bound(y, ch, h) };
}

export function reviewStatus(review, inventory) {
  const ac = review.acceptance || {},
    proof = review.userAcceptance;
  if (["failed", "rejected", "needs_revision"].some((v) => Object.values(ac).includes(v)))
    return ["bad", "需修正"];
  const binding = proof?.runtimeBinding;
  const hashes = new Map(inventory?.files?.map((f) => [f.path, f.sha256]));
  const sk = review.skeleton;
  if (
    ac.user === "accepted" &&
    proof?.status === "accepted" &&
    proof.directQuote &&
    proof.source &&
    binding?.jsonSha256 &&
    hashes.get(sk.json) === binding.jsonSha256 &&
    binding.atlasSha256 &&
    hashes.get(sk.atlas) === binding.atlasSha256 &&
    sk.textures.every(
      (p) => hashes.has(p) && hashes.get(p) === binding.texturesSha256?.[p.split("/").pop()],
    )
  )
    return ["ok", "已验收"];
  return ["pending", "待验收"];
}

export function resourceBytes(review, inventory) {
  const sk = review.skeleton;
  const sizes = new Map(inventory?.files?.map((f) => [f.path, f.bytes]));
  const runtime = [...new Set([sk.json, sk.atlas, ...sk.textures])].reduce(
    (n, p) => n + sizes.get(p),
    0,
  );
  const master = !review.sizeBaseline && review.skinMaster?.skeleton;
  if (master) {
    const baseline = [master.json, master.atlas, ...master.textures].reduce(
      (n, p) => n + sizes.get(p),
      0,
    );
    return { runtime, baseline };
  }
  const original = new Map(review.sizeBaseline?.files?.map((f) => [f.sha256, f.bytes]));
  const baseline = [...original.values()].reduce((a, b) => a + b, 0);
  return { runtime, baseline };
}

export function filterAssets(items, query) {
  const normalize = (value) => value.normalize("NFKC").toLowerCase();
  const terms = normalize(query).trim().split(/\s+/);
  return items.filter(({ key, name, title }) => {
    const text = normalize([key, name, title].join(" "));
    return terms.every((term) => text.includes(term));
  });
}

export function cleanTitle(title) {
  return (
    title
      ?.split(/\s*\|\s*Sorb\s*#/i)[0]
      .replace(/(?:\s*·)?\s+v\d{3,}\b.*$/i, "")
      .trim() || ""
  );
}

export function commonTitle(titles) {
  const names = titles
    .map(cleanTitle)
    .filter(Boolean)
    .map((t) => t.split(/\s+·\s+/));
  if (!names.length) return "";
  const shared = [];
  for (const [i, part] of names[0].entries()) {
    if (!names.every((n) => n[i] === part)) break;
    shared.push(part);
  }
  if (shared.length) return shared.join(" · ");
  // 老清单中同一名称可能带有场景前缀或括号中的制作记录。
  const tokens = titles.map((t) =>
    cleanTitle(t)
      .split(/[·（(]/)
      .map((v) => v.trim()),
  );
  return (
    tokens[0].find(
      (part) => part && part !== "人战" && tokens.every((parts) => parts.includes(part)),
    ) || ""
  );
}
