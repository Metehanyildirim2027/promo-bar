(function () {
  const s = document.currentScript;
  if (!s) return;

  const text = s.dataset.text || "Sınırlı Süre İndirimi!";
  const end = s.dataset.end || "";
  const bg = s.dataset.bg || "#111827";
  const color = s.dataset.color || "#ffffff";
  const btnText = s.dataset.btnText || "İncele";
  const btnUrl = s.dataset.btnUrl || "#";
  const pro = s.dataset.pro === "1";

  const bar = document.createElement("div");
  bar.style.cssText = `position:fixed;top:0;left:0;width:100%;z-index:999999;background:${bg};color:${color};font-family:system-ui,sans-serif;font-size:14px;padding:10px 14px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:center;box-sizing:border-box;box-shadow:0 2px 8px rgba(0,0,0,.2);`;

  const msg = document.createElement("span");
  msg.textContent = text;
  msg.style.fontWeight = "600";

  const timer = document.createElement("span");
  timer.style.cssText = "background:rgba(255,255,255,.15);padding:3px 8px;border-radius:6px;font-variant-numeric:tabular-nums;";

  const btn = document.createElement("a");
  btn.textContent = btnText;
  btn.href = btnUrl;
  btn.target = "_blank";
  btn.style.cssText = "background:#f59e0b;color:#111;padding:5px 12px;border-radius:6px;text-decoration:none;font-weight:700;";

  bar.append(msg);
  if (end) bar.append(timer);
  if (btnText && btnUrl) bar.append(btn);
  if (s.dataset.paddle === "true") {
  btn.removeAttribute("target");
  btn.href = "#";
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    loadPaddleAndOpenCheckout();
  });
  }
  

  if (!pro) {
    const badge = document.createElement("a");
    badge.textContent = "Powered by PromoBar";
    badge.href = s.src.replace(/widget\.js.*$/, "");
    badge.target = "_blank";
    badge.style.cssText = "font-size:11px;opacity:.75;color:inherit;text-decoration:underline;margin-left:6px;";
    bar.append(badge);
  }
if (location.pathname.includes('/generator.html') || location.pathname === '/promo-bar/') return;
  
  document.body.prepend(bar);
  document.body.style.paddingTop = (bar.offsetHeight) + "px";

  if (end) {
    const target = new Date(end).getTime();
    const tick = () => {
      const diff = target - Date.now();
      if (diff <= 0) {
        timer.textContent = "Süre doldu";
        return;
      }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const sec = Math.floor((diff % 60000) / 1000);
      timer.textContent = `${d}g ${h}s ${m}d ${sec}sn`;
    };
    tick();
    setInterval(tick, 1000);
  }
})();
const PADDLE_CONFIG = {
  token:"live_7f6ada391fea7f133433adfef57",
  priceId: "pri_01mampcfjq4bc7y5wkwg0sctk4"
};

let paddleInitialized = false;

function loadPaddleAndOpenCheckout() {
  const open = () => {
    if (!paddleInitialized) {
      window.Paddle.Initialize({ token: PADDLE_CONFIG.token });
      paddleInitialized = true;
    }
    window.Paddle.Checkout.open({
      items: [{ priceId: PADDLE_CONFIG.priceId, quantity: 1 }]
    });
  };

  if (window.Paddle) {
    open();
    return;
  }

  const script = document.createElement("script");
  script.src = "https://cdn.paddle.com/paddle/v2/paddle.js";
  script.onload = open;
  document.head.appendChild(script);
}

