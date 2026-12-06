/* 主页 Spotify 播放器：仅在首页显示，液态玻璃风格 */
(function () {
  if (location.pathname !== "/" && location.pathname !== "/index.html") return;
  var TRACKS = [
    { id: "3UEwPrMwvnqXs2nv4yDwTm", title: "Sacrifice" },
    { id: "7l6s51AJqhtOOzYCTpCxK9", title: "雫" },
    { id: "4hQERpLF8hgWH3rMCItILX", title: "Call of Silence" },
    { id: "7EJmiLMTRzBTad6ak393V8", title: "PLANET" },
    { id: "4AGxj47gFQ3cD9G2Ocwk4a", title: "春なのに" },
    { id: "6cQT6DT7QMkQm9W5IIwlDC", title: "The Heart of the Ocean - Radio Mix" },
    { id: "5ExE1x7WIIsb159d2cZ0Z2", title: "Loonboon" }
  ];
  var idx = 0;
  var box = document.createElement("div");
  box.id = "spotify-player";
  box.style.cssText = "position:fixed;right:16px;bottom:16px;width:320px;max-width:calc(100vw - 32px);z-index:999;background:rgba(255,255,255,0.55);-webkit-backdrop-filter:blur(22px) saturate(180%);backdrop-filter:blur(22px) saturate(180%);border:1px solid rgba(255,255,255,0.45);border-radius:18px;box-shadow:inset 0 1px 0 rgba(255,255,255,0.55),0 8px 32px rgba(31,38,135,0.12);overflow:hidden;font-family:inherit;";
  var head = document.createElement("div");
  head.style.cssText = "display:flex;justify-content:space-between;align-items:center;padding:10px 14px;font-weight:600;cursor:pointer;";
  head.innerHTML = "<span>\u266a Spotify \u00b7 7 \u9996</span><span id=\"sp-toggle\">\u2212</span>";
  var body = document.createElement("div");
  body.id = "sp-body";
  var frame = document.createElement("iframe");
  frame.style.cssText = "border:0;width:100%;height:152px;display:block;background:transparent;";
  frame.setAttribute("allow", "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture");
  frame.setAttribute("loading", "lazy");
  var list = document.createElement("div");
  list.style.cssText = "padding:4px 8px 10px;";
  function load(i) {
    idx = (i + TRACKS.length) % TRACKS.length;
    frame.src = "https://open.spotify.com/embed/track/" + TRACKS[idx].id + "?utm_source=generator&theme=0";
    var btns = list.querySelectorAll("button");
    btns.forEach(function (b, j) { b.style.background = j === idx ? "rgba(66,90,239,0.15)" : "transparent"; b.style.fontWeight = j === idx ? "600" : "400"; });
  }
  TRACKS.forEach(function (t, i) {
    var b = document.createElement("button");
    b.textContent = (i + 1) + ". " + t.title;
    b.style.cssText = "display:block;width:100%;text-align:left;padding:6px 8px;border:0;background:transparent;cursor:pointer;border-radius:8px;font-size:13px;color:inherit;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;";
    b.onclick = function () { load(i); };
    list.appendChild(b);
  });
  var nav = document.createElement("div");
  nav.style.cssText = "display:flex;gap:8px;padding:0 14px 12px;";
  var prev = document.createElement("button");
  prev.textContent = "\u25c0 \u4e0a\u4e00\u9996";
  var next = document.createElement("button");
  next.textContent = "\u4e0b\u4e00\u9996 \u25b6";
  [prev, next].forEach(function (b) { b.style.cssText = "flex:1;padding:6px 0;border:1px solid rgba(0,0,0,0.08);border-radius:10px;background:rgba(255,255,255,0.5);cursor:pointer;font-size:13px;color:inherit;"; });
  prev.onclick = function () { load(idx - 1); };
  next.onclick = function () { load(idx + 1); };
  nav.appendChild(prev);
  nav.appendChild(next);
  body.appendChild(frame);
  body.appendChild(list);
  body.appendChild(nav);
  box.appendChild(head);
  box.appendChild(body);
  head.onclick = function () {
    var hidden = body.style.display === "none";
    body.style.display = hidden ? "" : "none";
    document.getElementById("sp-toggle").textContent = hidden ? "\u2212" : "+";
  };
  document.body.appendChild(box);
  load(0);
})();
