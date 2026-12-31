// 中英文 shortcode 都紧邻独立播放链接。
const article = document.querySelector(".project-content");
const en = document.documentElement.lang.startsWith("en");
const players = new Map();
for (const a of article.querySelectorAll('a[href*="/spine-viewer/?"]')) {
  const u = new URL(a.href);
  const key = u.searchParams.get("case");
  if (u.origin === "https://zengrong.net") {
    u.protocol = location.protocol;
    u.host = location.host;
    a.href = u.href;
  }
  if (
    u.origin !== location.origin ||
    u.pathname !== "/spine-viewer/" ||
    !["drone", "wenruan", "baizhi"].includes(key)
  )
    continue;
  const panel = u.searchParams.get("panel");
  if (panel) {
    a.onclick = (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const item = players.get(key);
      if (!item) return;
      e.preventDefault();
      item.show(panel);
    };
    continue;
  }
  const poster = a.closest("p")?.previousElementSibling;
  if (!poster?.querySelector("img")) continue;
  if (poster.dataset.spineDemo && poster.dataset.spineDemo !== key) continue;
  const frame = document.createElement("iframe");
  frame.title = a.textContent;
  frame.allowFullscreen = true;
  frame.style.cssText =
    "border:0;display:block;width:100%;height:480px;scroll-margin:70px";
  frame.hidden = true;
  frame.style.display = "none";
  poster.after(frame);
  let loaded = false,
    visible = false,
    requested,
    jump = false;
  function send() {
    frame.contentWindow.postMessage(
      { visible, panel: requested },
      location.origin,
    );
    requested = undefined;
  }
  function show(panel) {
    if (panel) {
      requested = panel;
      jump = true;
    }
    if (!frame.hasAttribute("src")) frame.src = u.href;
    if (loaded) {
      send();
      scrollToPlayer();
    }
  }
  function scrollToPlayer() {
    if (jump) {
      jump = false;
      frame.scrollIntoView({ block: "start" });
    }
  }
  window.addEventListener("message", (e) => {
    if (e.origin !== location.origin || e.source !== frame.contentWindow)
      return;
    if (e.data?.viewer) {
      loaded = true;
      poster.hidden = true;
      frame.hidden = false;
      frame.style.display = "block";
      a.closest("p").hidden = true;
      send();
      scrollToPlayer();
    }
    if (Number.isFinite(e.data?.height))
      frame.style.height = Math.min(1800, e.data.height + 2) + "px";
  });
  new IntersectionObserver(
    ([e], observer) => {
      if (e.isIntersecting) {
        show();
        observer.disconnect();
      }
    },
    { rootMargin: "320px" },
  ).observe(poster);
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (loaded) send();
  }).observe(frame);
  players.set(key, { frame, show });
}
for (const quote of article.querySelectorAll("blockquote")) {
  const text = quote.innerText.trim();
  const button = document.createElement("button");
  button.textContent = en ? "Copy prompt" : "复制提示词";
  button.style.cssText =
    "background:transparent;color:inherit;border:1px solid currentColor;border-radius:6px;cursor:pointer;padding:4px 10px";
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = en ? "Copied" : "已复制";
    } catch {
      button.textContent = en ? "Select and copy" : "请手动选择复制";
    }
  };
  quote.append(button);
}
