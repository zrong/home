import { spineRenderer } from "./core/spine-render.mjs";
import { measure } from "./core/inspect-model.mjs";
import { frameIndex } from "./core/model.mjs";

const $ = (s) => document.querySelector(s),
  query = new URLSearchParams(location.search);
const en = query.get("lang") === "en",
  tr = (zh, eng) => (en ? eng : zh);
const embedded = parent !== window,
  reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.lang = en ? "en" : "zh-CN";
document.body.classList.toggle("embed", embedded);
const names = {
  drone: tr("无人机", "Drone"),
  wenruan: tr("温阮", "Wenruan"),
  baizhi: tr("白芷", "Baizhi"),
};
const id = Object.hasOwn(names, query.get("case"))
  ? query.get("case")
  : "drone";
const labels = {
  idle: tr("待机", "Idle"),
  atk: id === "wenruan" ? tr("响指", "Snap") : tr("攻击", "Attack"),
  win: tr("胜利", "Victory"),
  move: tr("移动", "Move"),
  atk_left: tr("左攻", "Left"),
  atk_right: tr("右攻", "Right"),
  standard: tr("标准", "Standard"),
  night: tr("夜蝶", "Night Butterfly"),
  rig: "Spine",
  video: tr("视频", "Video"),
  frames: tr("逐帧", "Frames"),
};
const tabs = {
  events: tr("动作分析", "Analysis"),
  video: tr("视频区间", "Video"),
  frames: tr("帧时长", "Timing"),
  atlas: tr("图集", "Atlas"),
  motion: tr("动作数据", "Motion"),
  size: tr("资源体积", "Size"),
};
function link(key, language = en) {
  return "./?case=" + key + "&lang=" + (language ? "en" : "zh");
}
function add(parent, tag, text, click) {
  const el = document.createElement(tag);
  el.textContent = text;
  if (click) el.onclick = click;
  parent.append(el);
  return el;
}
for (const key of Object.keys(names)) {
  const a = add($("#cases"), "a", names[key]);
  a.href = link(key);
  a.classList.toggle("active", key === id);
}
$("#lang").href = link(id, !en);
$("#lang").textContent = tr("English", "中文");
const open = $("#open");
open.href = embedded ? link(id) : (en ? "/en" : "") + "/project/spineskill/";
open.textContent = embedded
  ? tr("独立打开 ↗", "Open viewer ↗")
  : tr("← 返回文章", "← Article");
if (embedded) {
  open.target = "_blank";
  open.rel = "noopener";
} else {
  // 文章已有自己的 PV 和留言。独立页各语言、案例和面板共用一个地址。
  if (["zengrong.net", "www.zengrong.net"].includes(location.hostname))
    loadCommunity("https://aid.zengrong.net");
  else if (["localhost", "127.0.0.1", "[::1]"].includes(location.hostname))
    loadCommunity("http://localhost:8000");
}

function loadCommunity(base) {
  const aid = document.createElement("script");
  aid.src = base + "/static/aidapi.js?v=6f4fd23002be";
  aid.onload = () => {
    const content = $("#community").content;
    const views = content.querySelector("aid-pageview");
    views.setAttribute("fmt-hit-num", tr("%s 次浏览", "Views · %s"));
    const comments = content.querySelector("aid-messageboard");
    comments.lang = document.documentElement.lang;
    comments.setAttribute("css-url", base + "/static/aidapi.css?v=e669b833d527");
    open.after(views);
    $("#community").replaceWith(content);
  };
  aid.onerror = () => {
    add($("main"), "p", tr("留言加载失败。", "Could not load comments."));
  };
  document.head.append(aid);
}

const data = await fetch(id + "/data.json").then((r) => r.json());
const small = matchMedia("(max-width: 600px)");
let key = { drone: "atk", wenruan: "win", baizhi: "idle" }[id],
  pair = 0,
  bg = 0,
  tab = "",
  focus = "standard";
let clip,
  video,
  frame,
  images,
  rigs = [],
  generation = 0,
  time = 0,
  playing = false,
  visible = !embedded,
  wants = !reduced,
  ready = false;
const progress = $("#seek"),
  stage = $("#stage"),
  panel = $("#panel");
const styles = ["", "light", "grid"];
for (const [selector, title] of Object.entries({
  "#full": tr("全屏", "Full screen"),
  "#prev": tr("上一帧", "Previous frame"),
  "#next": tr("下一帧", "Next frame"),
  "#bg": tr("背景", "Background"),
  "#seek": tr("进度", "Position"),
  "#rate": tr("倍速", "Speed"),
})) {
  $(selector).title = title;
  $(selector).setAttribute("aria-label", title);
}
function column(name, tag) {
  const f = add(stage, "figure", "");
  f.className = styles[bg];
  add(f, "figcaption", labels[name]);
  return add(f, tag, "");
}
function ratio() {
  return Number.isFinite(video?.duration) ? video.duration / clip.duration : 1;
}
function play() {
  playing = ready && wants && visible && !document.hidden;
  $("#play").textContent = playing ? "Ⅱ" : "▶";
  $("#play").title = playing ? tr("暂停", "Pause") : tr("播放", "Play");
  $("#play").setAttribute("aria-label", $("#play").title);
  if (video) {
    video.playbackRate = ratio() * parseFloat($("#rate").value);
    if (playing) video.play().catch(() => {});
    else video.pause();
  }
}
function draw(advance = false) {
  if (!ready) return;
  const t = Math.min(time, clip.duration - 0.00001);
  if (video && Number.isFinite(video.duration)) {
    const target = Math.min(video.duration - 0.001, t * ratio());
    if (!advance || Math.abs(video.currentTime - target) > 0.055)
      video.currentTime = target;
    const stamp = $("#stamp");
    if (stamp)
      stamp.textContent =
        tr("展示片段帧号", "Preview frame") +
        " " +
        Math.floor(target * 24) +
        " · PTS " +
        (Math.floor(target * 24) / 24).toFixed(3) +
        " s";
  }
  if (frame) {
    const index = frameIndex(
      clip.frames.map((f) => f[0]),
      t,
    );
    if (frame.src !== images[index].src) frame.src = images[index].src;
  }
  for (const r of rigs) r.draw(t, advance, 1, { loop: true, advance });
  progress.value = (t / clip.duration) * 10000;
  $("output").textContent =
    t.toFixed(2) + " / " + clip.duration.toFixed(2) + " s";
}
let last = performance.now();
function tick(now) {
  if (playing) {
    time =
      (time +
        Math.min((now - last) / 1000, 0.1) * parseFloat($("#rate").value)) %
      clip.duration;
    draw(true);
    if (video?.ended) video.play().catch(() => {});
  }
  last = now;
  requestAnimationFrame(tick);
}
function seek(t) {
  wants = false;
  play();
  time = Math.max(0, Math.min(t, clip.duration));
  draw();
}
function step(dir) {
  if (!ready) return;
  if (!clip.frames) return seek(time + dir / 24);
  const a = clip.frames.map((f) => f[0]);
  seek(a[frameIndex(a, time) + dir] ?? (dir > 0 ? clip.duration : 0));
}
async function load(reset = true) {
  const token = ++generation;
  ready = false;
  play();
  if (reset) time = 0;
  for (const r of rigs) r.close();
  rigs = [];
  video = frame = null;
  stage.replaceChildren();
  panel.hidden = true;
  clip = data.clips[key];
  $("#info").textContent = tr("加载中…", "Loading…");
  for (const b of $("#actions").children)
    b.classList.toggle("active", b.dataset.key === key);
  const pairs = [
    ["standard", "night"],
    ["video", "standard"],
    ["video", "night"],
  ];
  const compact = id === "wenruan" && small.matches;
  const cols = compact
    ? pairs[pair]
    : [
        ...(clip.bytes ? ["video"] : []),
        ...Object.keys(data.rigs || { frames: 0 }),
      ];
  $("#pair").hidden = !compact;
  $("#pair").textContent = tr("换一组", "Switch pair");
  focus = cols.includes("standard") ? "standard" : cols.at(-1);
  for (const name of cols) {
    if (name === "video") {
      video = column(name, "video");
      video.muted = true;
      video.playsInline = true;
      video.loop = true;
      video.src = id + "/" + key + ".mp4";
      video.onloadedmetadata = () => {
        if (token === generation && ready) {
          draw();
          play();
        }
      };
      video.onerror = () => {
        $("#info").textContent = tr("视频加载失败", "Video unavailable");
      };
    } else if (name === "frames") {
      frame = column(name, "img");
      frame.alt = labels[key];
      images = clip.frames.map((_, i) => {
        const im = new Image();
        im.src = id + "/" + key + "-" + i + ".png";
        return im;
      });
      await Promise.all(images.map((im) => im.decode()));
      if (token !== generation) return;
    } else {
      const canvas = column(name, "canvas");
      canvas.width = canvas.height = 640;
      const sourceVideo = {
        path: key + ".mp4",
        startTime: 0,
        duration: clip.duration,
        provenance: "original_video",
      };
      const action = {
        name: key,
        duration: clip.duration,
        mode: "loop",
        loop: true,
        sourceVideo,
      };
      const doc = {
        format: "spine-review/1",
        schemaVersion: 1,
        kind: "character",
        registration: {
          canvasWidth: 640,
          canvasHeight: 640,
          skeletonOriginX: 0,
          skeletonOriginY: 0,
          yUp: true,
        },
        skeleton: {
          json: "rig.json",
          atlas: "rig.atlas",
          spineVersion: "3.8.99",
        },
        clips: [action],
      };
      const r = await spineRenderer(
        canvas,
        { doc, clip: action, t: { events: [], duration: clip.duration } },
        (p) => id + "/" + name + "/" + p,
      );
      if (token !== generation) {
        r.close();
        return;
      }
      r.name = name;
      rigs.push(r);
    }
  }
  const marks = $("#moments");
  marks.replaceChildren();
  for (const [t, z, e] of notes[id + "/" + key] || []) {
    const opt = add(marks, "option", tr(z, e));
    opt.value = Math.round((10000 * t) / clip.duration);
  }
  ready = true;
  draw();
  play();
  $("#info").textContent =
    names[id] +
    " · " +
    (clip.frames
      ? clip.frames.length + tr(" 帧 · 202 × 248", " frames · 202 × 248")
      : "Spine 3.8.99") +
    " · " +
    (clip.bytes
      ? tr("按动作进度对齐", "Matched by action progress")
      : tr("仅逐帧，未匹配源片", "Frames only · no matching video"));
  inspect(tab);
}
function reload(reset) {
  load(reset).catch((e) => {
    $("#info").textContent =
      tr("无法播放，请检查 WebGL 或重试。", "Check WebGL and reload. ") +
      " " +
      e.message;
    console.error(e);
  });
}
for (const k of Object.keys(data.clips)) {
  const b = add($("#actions"), "button", labels[k], () => {
    key = k;
    reload(true);
  });
  b.dataset.key = k;
}
$("#pair").onclick = () => {
  pair = (pair + 1) % 3;
  reload(false);
};
small.onchange = () => {
  if (id === "wenruan") reload(false);
};
$("#play").onclick = () => {
  wants = !playing;
  play();
};
$("#prev").onclick = () => step(-1);
$("#next").onclick = () => step(1);
$("#rate").onchange = play;
progress.oninput = () => seek((progress.value / 10000) * clip.duration);
$("#bg").onclick = () => {
  bg = (bg + 1) % 3;
  for (const f of stage.children) f.className = styles[bg];
};
$("#full").onclick = async () => {
  if (document.fullscreenElement) return document.exitFullscreen();
  try {
    await document.documentElement.requestFullscreen();
  } catch {
    if (embedded) open.click();
  }
};
document.onvisibilitychange = play;
document.onkeydown = (e) => {
  // Shadow DOM 的表单事件在 document 上以留言组件为 target。
  if (
    e.target.closest("#comments, input, select, textarea, [contenteditable]") ||
    e.isComposing || e.altKey || e.metaKey || e.ctrlKey
  )
    return;
  if (e.shiftKey && ["ArrowRight", "ArrowLeft"].includes(e.key)) {
    e.preventDefault();
    const dir = e.key === "ArrowRight" ? 1 : -1;
    const times = (notes[id + "/" + key] || []).map((m) => m[0]);
    if (dir < 0) times.reverse();
    seek(
      times.find((t) => (t - time) * dir > 0.001) ??
        (dir === 1 ? clip.duration : 0),
    );
    return;
  }
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
    e.preventDefault();
    step(e.key === "ArrowRight" ? 1 : -1);
  }
  if (e.code === "Space" && !e.target.matches("button")) {
    e.preventDefault();
    $("#play").click();
  }
  if (e.key.toLowerCase() === "i") inspect(clip.frames ? "frames" : "atlas");
  if (e.key === "Escape") inspect("");
};
// 播放器教学标记只描述可见姿态，时间相对各展示片段。
const notes = {
  "drone/atk": [
    [0.42, "第一次蓝光", "First flash"],
    [1.35, "第二次蓝光", "Second flash"],
    [2.25, "第三次蓝光", "Third flash"],
  ],
  "wenruan/win": [
    [0, "手在肩侧", "Hand by shoulder"],
    [0.75, "手臂举起", "Arm raised"],
    [2.26, "手臂落下", "Arm lowered"],
  ],
  "wenruan/atk": [
    [0.38, "看指尖", "Watch fingertips"],
    [0.56, "看腕部", "Watch wrist"],
  ],
  "baizhi/idle": [
    [0, "看脚底位置", "Foot position"],
    [1.25, "比较持枪手", "Compare gun hand"],
    [2.3, "核对循环接点", "Check loop seam"],
  ],
};
const kib = (n) => (n / 1024).toFixed(2) + " KiB";
const line = (s) => add(panel, "p", s);
const btn = (s, f) => add(panel, "button", s, f);
const measures = new Map();
async function inspect(next) {
  tab = next;
  for (const r of rigs) r.locate(null);
  if (!ready) return;
  const allowed = [
    "events",
    ...(video ? ["video"] : []),
    ...(clip.frames ? ["frames"] : ["atlas", "motion"]),
    "size",
  ];
  if (!allowed.includes(tab)) tab = "";
  $("#tabs").replaceChildren();
  for (const k of allowed) {
    const b = add($("#tabs"), "button", tabs[k], () =>
      inspect(tab === k ? "" : k),
    );
    b.classList.toggle("active", tab === k);
  }
  panel.classList.toggle("atlas-panel", tab === "atlas");
  panel.replaceChildren();
  panel.hidden = !tab;
  if (!tab) return;
  if (tab === "events") {
    line(
      tr("教学标记 · 点击暂停到对应姿态", "Teaching notes · pause at a pose"),
    );
    const markers = notes[id + "/" + key] || [
      [0, "起始姿态", "Start"],
      [clip.duration / 2, "动作中段", "Midpoint"],
      [clip.duration - 0.02, "收尾姿态", "End"],
    ];
    for (const [t, z, e] of markers)
      btn(t.toFixed(2) + "s · " + tr(z, e), () => seek(t));
  } else if (tab === "video") {
    line(
      tr("源片选段", "Source interval") +
        " · " +
        clip.start.toFixed(3) +
        " – " +
        (clip.start + clip.duration).toFixed(3) +
        " s · " +
        kib(clip.bytes),
    );
    line(
      tr(
        "展示片段为 24 fps，帧号从 0 开始。",
        "Scaled preview at 24 fps, numbered from zero.",
      ),
    );
    line("").id = "stamp";
    draw();
  } else if (tab === "frames") {
    line(
      tr(
        "序号 / 停留时间 / 有效区域 / PNG 大小",
        "Frame / hold / visible bounds / PNG size",
      ),
    );
    clip.frames.forEach(([t, d, n, w, h], i) =>
      btn(
        i +
          1 +
          " · " +
          +(d * 1000).toFixed(2) +
          " ms · " +
          w +
          "×" +
          h +
          " · " +
          kib(n),
        () => seek(t),
      ),
    );
  } else if (tab === "size") {
    if (clip.frames)
      line(
        "PNG × " +
          clip.frames.length +
          " · " +
          kib(clip.frames.reduce((n, f) => n + f[2], 0)),
      );
    for (const [k, files] of Object.entries(data.rigs || {}))
      line(
        labels[k] +
          " · " +
          Object.entries(files)
            .map(([file, n]) => file + " " + kib(n))
            .join(" / "),
      );
    if (clip.bytes) line("MP4 · " + kib(clip.bytes));
  } else {
    const r = rigs.find((x) => x.name === focus);
    if (rigs.length > 1)
      for (const item of rigs)
        btn(labels[item.name], () => {
          focus = item.name;
          inspect(tab);
        }).classList.toggle("active", r === item);
    if (tab === "atlas") {
      const sheet = add(panel, "div", "");
      sheet.className = "atlas-sheet";
      const img = add(sheet, "img", "");
      img.src = id + "/" + focus + "/character.png";
      img.alt = labels[focus];
      if (id === "wenruan") sheet.classList.add("small");
      const label = add(panel, "label", ""),
        check = add(label, "input", "");
      check.type = "checkbox";
      label.append(tr(" 仅显示所选分件", " Isolate selected part"));
      let selected;
      const report = line(
        tr(
          "点击图集或下方名称选择分件。",
          "Select a part on the atlas or by name.",
        ),
      );
      function highlight() {
        if (!selected) return;
        r.locate({
          region: selected,
          mode: check.checked ? "isolate" : "highlight",
          clear() {},
          report: (shown) => {
            const msg =
              selected.name +
              " · " +
              selected.width +
              "×" +
              selected.height +
              (shown ? "" : tr(" · 当前不可见", " · Hidden in this pose"));
            if (report.textContent !== msg) report.textContent = msg;
          },
        });
      }
      check.onchange = highlight;
      const list = add(panel, "div", "");
      list.className = "atlas-parts";
      const parts = new Map();
      function select(region) {
        selected = region;
        for (const [part, { box, button }] of parts) {
          const active = part === region;
          box.classList.toggle("selected", active);
          button.classList.toggle("active", active);
          button.setAttribute("aria-pressed", String(active));
        }
        // 仅滚动名称列表，避免外层文章跟随焦点跳动。
        const { button } = parts.get(region);
        const top = button.offsetTop;
        const bottom = top + button.offsetHeight;
        if (top < list.scrollTop) list.scrollTop = top;
        else if (bottom > list.scrollTop + list.clientHeight)
          list.scrollTop = bottom - list.clientHeight;
        highlight();
      }
      for (const region of r.atlas.regions) {
        const box = add(sheet, "span", "", () => select(region));
        box.title = region.name;
        box.setAttribute("aria-hidden", "true");
        // 图集用打包后的区域，旋转 90° 时宽高互换。
        const swap = (region.degrees ?? (region.rotate ? 90 : 0)) % 180 !== 0;
        const { width, height } = region.page;
        Object.assign(box.style, {
          left: (region.x / width) * 100 + "%",
          top: (region.y / height) * 100 + "%",
          width: ((swap ? region.height : region.width) / width) * 100 + "%",
          height: ((swap ? region.width : region.height) / height) * 100 + "%",
        });
        const button = add(list, "button", region.name, () => select(region));
        button.setAttribute("aria-pressed", "false");
        button.onmouseenter = button.onfocus = () =>
          box.classList.add("preview");
        button.onmouseleave = button.onblur = () =>
          box.classList.remove("preview");
        box.onmouseenter = () => button.classList.add("preview");
        box.onmouseleave = () => button.classList.remove("preview");
        parts.set(region, { box, button });
      }
    } else {
      const hash = focus;
      if (!measures.has(hash))
        measures.set(
          hash,
          fetch(id + "/" + hash + "/rig.json")
            .then((res) => res.arrayBuffer())
            .then(measure),
        );
      const m = await measures.get(hash);
      if (tab !== "motion" || r !== rigs.find((x) => x.name === focus)) return;
      const a = m.actions.find((x) => x.name === key);
      line(labels[key] + " · " + kib(a.size) + " / JSON " + kib(m.total));
      for (const f of a.fields)
        if (f.size)
          line(
            (f.overhead ? tr("结构开销", "Structure") : f.name) +
              " · " +
              kib(f.size),
          );
      line(
        tr("全部动作", "All actions") +
          " " +
          kib(m.motion) +
          " · " +
          tr("共享字段", "Shared") +
          " " +
          kib(m.common) +
          " · " +
          tr("外层结构", "Envelope") +
          " " +
          kib(m.overhead),
      );
    }
  }
}
if (embedded) {
  const send = () =>
    parent.postMessage(
      { height: Math.ceil($("main").getBoundingClientRect().height) },
      location.origin,
    );
  new ResizeObserver(send).observe($("main"));
  window.addEventListener("message", (e) => {
    if (e.source !== parent || e.origin !== location.origin) return;
    if (typeof e.data?.visible === "boolean") {
      visible = e.data.visible;
      play();
    }
    if (Object.hasOwn(tabs, e.data?.panel)) inspect(e.data.panel);
  });
  parent.postMessage({ viewer: true }, location.origin);
}
tab = query.get("panel") || "";
reload(true);
requestAnimationFrame(tick);
