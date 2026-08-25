// 年份
document.getElementById("year").textContent = new Date().getFullYear();

// 移动端菜单
const toggle = document.getElementById("navToggle");
const links = document.getElementById("navLinks");
toggle.addEventListener("click", () => links.classList.toggle("open"));
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => links.classList.remove("open"))
);

// 导航滚动阴影
const nav = document.getElementById("nav");
window.addEventListener("scroll", () => {
  nav.style.boxShadow = window.scrollY > 10 ? "0 4px 18px rgba(15,23,42,.08)" : "none";
});

// 二维码占位提示：若未替换，给出友好提示
const qr = document.getElementById("qrImg");
if (qr) {
  qr.addEventListener("error", () => {
    qr.style.display = "none";
    const tip = document.querySelector(".qr-note");
    if (tip) tip.textContent = "请将你的微信二维码截图保存为 assets/wechat-qr.png";
  });
}
