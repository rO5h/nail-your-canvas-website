const CONFIG = {
  steamUrl: "",
  heroImage: "images/shot-hero.jpg",
  youtubeId: "f-qBdeWJhiY",
  videoFile: "video/video-1.mp4",
  games: [
    ["Buzz Off!", 3507830],
    ["100 Hidden Kooky & Hiking Boots", 3245740],
    ["It's Kooky: Land of Aotearoa", 2650510],
    ["100 Hidden Kooky: Sand & Sun", 2746760],
    ["It's Kooky", 1842050]
  ]
};

//#region Content
const $ = s => document.querySelector(s);
const el = (tag, props) => Object.assign(document.createElement(tag), props);

$("#hero").src = CONFIG.heroImage;

if (CONFIG.steamUrl) Object.assign($("#wishlist"), { href: CONFIG.steamUrl, hidden: false });

if (CONFIG.youtubeId) {
  $("#video").append(el("iframe", { src: "https://www.youtube-nocookie.com/embed/" + CONFIG.youtubeId, title: "Nail Your Canvas trailer", allow: "fullscreen; encrypted-media; picture-in-picture" }));
} else if (CONFIG.videoFile) {
  $("#video").append(el("video", { src: CONFIG.videoFile, controls: true, preload: "metadata" }));
} else {
  $("#video").append(el("p", { textContent: "Trailer coming soon" }));
}

const findShot = (number, types = ["jpg", "png", "jpeg"]) => new Promise(resolve => {
  if (!types.length) return resolve(null);
  const src = `images/shot-${number}.${types[0]}`;
  const test = new Image();
  test.onload = () => resolve(src);
  test.onerror = () => resolve(findShot(number, types.slice(1)));
  test.src = src;
});

(async () => {
  for (let number = 1, src; (src = await findShot(number)); number++) {
    const alt = `Nail Your Canvas screenshot ${number}`;
    const button = el("button", { type: "button" });
    button.append(el("img", { src, alt, className: "frame" }));
    button.onclick = () => {
      Object.assign($("#viewer img"), { src, alt });
      $("#viewer").showModal();
    };
    $("#shots").append(button);
  }
})();

for (const [name, id] of CONFIG.games) {
  const link = el("a", { href: `https://store.steampowered.com/app/${id}/` });
  const img = el("img", { src: `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${id}/header.jpg`, alt: "", loading: "lazy" });
  img.onerror = () => img.remove();
  link.append(img, el("span", { textContent: name }));
  const item = el("li");
  item.append(link);
  $("#games").append(item);
}
//#endregion

//#region String art title
const LETTERS = {
  N: [[[0,6],[0,0],[4,6],[4,0]]],
  A: [[[0,6],[2,0],[4,6]], [[1,4],[3,4]]],
  I: [[[0,0],[2,0]], [[1,0],[1,6]], [[0,6],[2,6]]],
  L: [[[0,0],[0,6],[3,6]]],
  Y: [[[0,0],[2,3],[4,0]], [[2,3],[2,6]]],
  O: [[[1,0],[3,0],[4,2],[4,4],[3,6],[1,6],[0,4],[0,2],[1,0]]],
  U: [[[0,0],[0,4],[1,6],[3,6],[4,4],[4,0]]],
  R: [[[0,6],[0,0],[3,0],[4,1.5],[3,3],[0,3]], [[2,3],[4,6]]],
  C: [[[4,1],[3,0],[1,0],[0,2],[0,4],[1,6],[3,6],[4,5]]],
  V: [[[0,0],[2,6],[4,0]]],
  S: [[[4,1],[3,0],[1,0],[0,1.5],[1,3],[3,3],[4,4.5],[3,6],[1,6],[0,5]]]
};
const COLOURS = ["#fdeac8", "#ffdc60", "#ff4d3d"];
const svg = $("#title");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const narrow = matchMedia("(max-width: 600px)");

const shape = (tag, attrs) => {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const key in attrs) node.setAttribute(key, attrs[key]);
  return node;
};

function drawTitle() {
  const lines = narrow.matches ? ["NAIL", "YOUR", "CANVAS"] : ["NAIL YOUR", "CANVAS"];
  const widthOf = c => c === " " ? 2.5 : Math.max(...LETTERS[c].flat().map(p => p[0]));
  const lineWidth = text => [...text].reduce((sum, c) => sum + widthOf(c) + 1.5, -1.5);
  const total = Math.max(...lines.map(lineWidth));
  const threads = shape("g", { fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" });
  const nails = shape("g", {});
  let delay = 0;

  lines.forEach((text, row) => {
    let x = (total - lineWidth(text)) / 2;
    for (const c of text) {
      for (const stroke of LETTERS[c] || []) {
        const points = stroke.map(([px, py]) => [x + px, row * 8.5 + py]);
        const colour = COLOURS[row === lines.length - 1 ? 1 : 0];
        for (const [offset, tone, width] of [[.14, "#3f1f1366", .34], [0, colour, .3], [-.05, "#ffffff80", .07]]) {
          const line = shape("polyline", { points: points.map(([a, b]) => `${a + offset},${b + offset}`).join(" "), stroke: tone, "stroke-width": width, pathLength: 1 });
          if (!calm) {
            line.style.strokeDasharray = "1 2";
            line.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 450, delay, fill: "backwards" });
          }
          threads.append(line);
        }
        delay += 110;
        for (const [a, b] of points) {
          nails.append(
            shape("circle", { cx: a + .1, cy: b + .14, r: .27, fill: "#3f1f1366" }),
            shape("circle", { cx: a, cy: b, r: .24, fill: "#c9cdd1" }),
            shape("circle", { cx: a - .07, cy: b - .07, r: .09, fill: "#fff" })
          );
        }
      }
      x += widthOf(c) + 1.5;
    }
  });

  svg.setAttribute("viewBox", `-.4 -.4 ${total + .8} ${(lines.length - 1) * 8.5 + 6.8}`);
  svg.replaceChildren(threads, nails);
}

narrow.addEventListener("change", drawTitle);
drawTitle();
//#endregion
