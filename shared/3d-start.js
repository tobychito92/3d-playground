/* Shared startup recovery for Playground entries that require WebGL 2. */
(() => {
  const home = new URL("../", document.currentScript.src).href;
  let overlay;
  function show(contextLost = false) {
    if (overlay) return;
    const param = new URL(location.href).searchParams.get("lang");
    const en = (param || document.documentElement.lang).toLowerCase().startsWith("en");
    const text = en
      ? contextLost
        ? ["3D display interrupted", "The browser stopped the 3D display. Retrying restarts this page.", "Retry", "Back to Playground"]
        : ["3D can’t start", "This browser couldn’t start WebGL 2. Try enabling hardware acceleration or opening the game in another browser.", "Retry", "Back to Playground"]
      : contextLost
        ? ["3D 畫面已中斷", "瀏覽器停止咗 3D 顯示。重試會重新載入遊戲。", "重試", "返遊樂場"]
        : ["開唔到 3D", "瀏覽器無法啟動 WebGL 2。試吓開啟硬件加速，或者用另一個瀏覽器開遊戲。", "重試", "返遊樂場"];
    if (!document.getElementById("playground-3d-start-css")) {
      const style = document.createElement("style");
      style.id = "playground-3d-start-css";
      style.textContent = `
      #playground-3d-start{position:fixed;max-width:min(440px,calc(100vw - 36px));width:100%;box-sizing:border-box;margin:auto;padding:clamp(22px,6vw,40px);background:#17253a;color:#fff;border:1px solid #50617e;border-radius:25px;text-align:left;font:600 16px/1.55 system-ui,sans-serif;box-shadow:0 18px 60px #0008;inset:0;height:max-content}
      #playground-3d-start::backdrop{background:#111a2de8}
      #playground-3d-start .pg-icon{display:inline-grid;place-items:center;width:54px;height:54px;border-radius:18px;background:#a8f0de;color:#153142;font-weight:900;margin-bottom:15px}
      #playground-3d-start h2{font:800 1.55rem/1.2 system-ui,sans-serif;color:#fff;margin:0 0 10px}
      #playground-3d-start p{margin:0 0 20px;color:#ced9ed}
      #playground-3d-start nav{display:flex;flex-wrap:wrap;gap:8px}
      #playground-3d-start nav>*{display:inline-flex;align-items:center;min-height:44px;box-sizing:border-box;padding:7px 14px;border-radius:999px;font:inherit;color:#132937;background:#a8f0de;text-decoration:none;border:0;cursor:pointer}
      #playground-3d-start nav a{color:#fff;background:#314565}
      #playground-3d-start nav>*:focus-visible{outline:3px solid #fff;outline-offset:3px}
      `;
      document.head.append(style);
    }
    overlay = document.createElement("dialog");
    overlay.id = "playground-3d-start";
    overlay.setAttribute("aria-labelledby", "playground-3d-start-title");
    overlay.setAttribute("aria-describedby", "playground-3d-start-detail");
    const icon = document.createElement("span"); icon.className = "pg-icon"; icon.textContent = "3D"; icon.setAttribute("aria-hidden", "true");
    const title = document.createElement("h2"); title.id = "playground-3d-start-title"; title.textContent = text[0];
    const detail = document.createElement("p"); detail.id = "playground-3d-start-detail"; detail.textContent = text[1];
    const nav = document.createElement("nav");
    const retry = document.createElement("button"); retry.type = "button"; retry.textContent = text[2]; retry.addEventListener("click", () => location.reload());
    const back = document.createElement("a"); back.href = home; back.textContent = text[3];
    nav.append(retry, back); overlay.append(icon, title, detail, nav); document.body.append(overlay);
    overlay.addEventListener("cancel", event => event.preventDefault());
    overlay.showModal();
  }
  let gl;
  try { gl = document.createElement("canvas").getContext("webgl2"); } catch {}
  if (!gl) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => show(), {once:true});
    else show();
    return;
  }
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  addEventListener("webglcontextlost", event => {
    if (event.target instanceof HTMLCanvasElement && event.target.isConnected) show(true);
  }, true);
})();
