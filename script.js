const projects = [
  [
    "Startup Funding",
    "https://startup-insights-dashboard.streamlit.app/",
    [166, 141, 151, 123, 107, 123, 88, 105, 93, 68, 82, 35, 56, 39, 16],
  ],
  [
    "Edge Fashion",
    "https://edge-fashion-analysis.streamlit.app/",
    [125, 130, 87, 100, 58, 78, 35, 55, 90, 63, 71, 48, 26, 51, 30],
  ],
  [
    "Customer Behavior",
    "https://github.com/md-rzn-alm/ecommerce-customer-behavior-analysis",
    [145, 103, 127, 81, 97, 65, 91, 56, 78, 37, 68, 104, 59, 71, 40],
  ],
];
let index = 0;
function show(step) {
  index = (index + step + 3) % 3;
  const [name, url, points] = projects[index],
    title = document.querySelector("#project");
  title.href = url;
  title.innerHTML = name + " <span>↗</span>";
  let d = "M6 " + points[0],
    bars = "";
  points.slice(1).forEach((y, j) => {
    let x = 6 + j * 34.7;
    d +=
      " C" +
      (x + 14) +
      " " +
      points[j] +
      " " +
      (x + 21) +
      " " +
      y +
      " " +
      (x + 34.7) +
      " " +
      y;
  });

  const [left, right, labels, legend] = [
    [
      "Funding by stage",
      "Funding mix",
      ["Seed", "A", "B", "C"],
      ["Equity", "Debt", "Other"],
    ],
    [
      "Product prices",
      "Categories",
      ["Tops", "Jeans", "Shoes", "Bags"],
      ["Clothes", "Shoes", "Other"],
    ],
    [
      "Orders by season",
      "Payment mix",
      ["Spring", "Summer", "Fall", "Winter"],
      ["Card", "Cash", "Other"],
    ],
  ][index];
  document.querySelector("#l").textContent = left;
  document.querySelector("#r").textContent = right;
  document.querySelector(".bars").innerHTML = labels
    .map(
      (v, i) =>
        '<div><span style="height:' +
        Math.round((205 - points[i * 3]) * 0.38) +
        '%"></span><span style="height:' +
        Math.round((205 - points[2 + i * 3]) * 0.44) +
        '%"></span><em>' +
        v +
        "</em></div>",
    )
    .join("");
  document.querySelector(".legend").innerHTML = legend
    .map((v) => "<div>" + v + "</div>")
    .join("");
  document.querySelector(".ring").style.background =
    "conic-gradient(#1553fc " +
    (54 - index * 9) +
    "%,white 0 " +
    (55 - index * 9) +
    "%,#3bd3c6 0 " +
    (81 - index * 7) +
    "%,white 0 " +
    (82 - index * 7) +
    "%,#a3cbff 0)";
  document.querySelector("svg").innerHTML =
    '<defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="#469aff" stop-opacity=".47"/><stop offset="1" stop-color="#469aff" stop-opacity="0"/></linearGradient></defs>' +
    bars +
    '<path d="' +
    d +
    ' V205 H6Z" fill="url(#g)"/><path class="line" pathLength="1" stroke-dasharray="1" d="' +
    d +
    '" fill="none" stroke="#1455fc" stroke-width="3" style="filter:none"/><circle cx="492" cy="' +
    points[14] +
    '" r="5" fill="white" style="filter:none"/>';
}
show(0);
document
  .querySelectorAll(".controls button")
  .forEach((b, i) => (b.onclick = () => show(i ? 1 : -1)));

const menu = document.querySelector("#menu"),
  nav = document.querySelector("nav");
function toggle(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "Close ×" : "Menu ☰";
}
menu.onclick = () => toggle(!nav.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) toggle(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    toggle(false);
    menu.focus();
  }
});
const blocks = [...document.querySelectorAll("section")];
function highlight() {
  let current =
    blocks.filter((b) => b.getBoundingClientRect().top <= 110).pop() ||
    blocks[0];
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2)
    current =
      location.hash === "#resume"
        ? document.getElementById("resume")
        : blocks.at(-1);
  for (const a of nav.children)
    if (a.hash === "#" + current.id) a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
}
highlight();
addEventListener("scroll", highlight);
addEventListener("hashchange", highlight);
