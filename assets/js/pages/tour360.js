/* REQ-21, ADR-014 — Tham quan 360°: vẽ ảnh toàn cảnh 2:1 bằng WebGL2, không dùng thư viện ngoài.
 * Dữ liệu ở SD.tours (data/places.js); khung HTML dựng sẵn ở scripts/pages/map.mjs. Chỉ tải ảnh khi người xem bấm bắt đầu. */
(function () {
  "use strict";
  var SD = window.SD = window.SD || {}, RAD = Math.PI / 180;

  /* ---------- Hàm thuần (tests/unit.mjs) ---------- */
  var M = SD.tourMath = {
    wrap: function (d) { return ((d + 180) % 360 + 360) % 360 - 180; },
    /* Góc nhìn ngang tối đa 100°, và không để góc dọc quá 100° khi khung hẹp (điện thoại cầm dọc) */
    fov: function (want, w, h) { return Math.max(30, Math.min(want, 100, 2 * Math.atan(Math.tan(50 * RAD) * w / h) / RAD)); },
    /* Hướng (yaw, pitch) → vị trí trên khung w×h; null nếu ở sau lưng */
    project: function (yaw, pitch, cam, w, h) {
      var d = (yaw - cam.yaw) * RAD, p = pitch * RAD, c = cam.pitch * RAD;
      var x = Math.cos(p) * Math.sin(d), y = Math.sin(p), z = Math.cos(p) * Math.cos(d);
      var y2 = y * Math.cos(c) - z * Math.sin(c), z2 = z * Math.cos(c) + y * Math.sin(c);
      if (z2 < 0.05) return null;
      var k = w / 2 / Math.tan(cam.fov * RAD / 2);
      return { x: w / 2 + x / z2 * k, y: h / 2 - y2 / z2 * k };
    }
  };

  /* Câu đang đọc ở giây t; "" khi chưa tới câu đầu */
  SD.tourLine = function (lines, t) { var s = ""; for (var i = 0; i < lines.length && lines[i][0] <= t + .05; i++) s = lines[i][1]; return s; };

  if (typeof document === "undefined") return;
  var root = document.getElementById("tour"); if (!root) return;
  var T = SD.tours[root.getAttribute("data-tour")], ROOT = document.body.getAttribute("data-root") || "";
  var $ = function (s) { return root.querySelector(s); }, $$ = function (s) { return [].slice.call(root.querySelectorAll(s)); };
  var stage = $(".t360-stage"), canvas = $("canvas"), pins = $(".t360-pins"), nameEl = $(".t360-name"), hint = $(".t360-hint"), msg = $(".t360-msg"), ctl = $(".t360-ctl"), startBtn = $(".t360-start");
  var cam = { yaw: 0, pitch: 0, fov: 95 }, want = 95, cur = null, job = 0, gl = null, prog, loc = {}, tex = null, frame = 0, flat = null;

  /* Màn hình hẹp: gập phần chữ để tới bản đồ nhanh hơn */
  var about = document.querySelector(".t360-side details"); if (about && window.innerWidth < 1000) about.open = false;

  /* ---------- WebGL ---------- */
  var VS = "#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0.,1.);}";
  var FS = "#version 300 es\nprecision highp float;uniform sampler2D pano;uniform vec2 size;uniform vec4 cam;out vec4 color;const float PI=3.141592653589793;\n" +
    "void main(){vec2 p=(gl_FragCoord.xy*2.-size)*(cam.w/size.x);float y=cam.z+p.y*cam.y,z=cam.y-p.y*cam.z;\n" +
    "vec2 uv=vec2(.5+cam.x+atan(p.x,z)/(2.*PI),.5-atan(y,length(vec2(p.x,z)))/PI);\n" +
    /* đạo hàm nhảy vọt ở mép nối ±180°: trừ phần nguyên để không hiện vệt */
    "vec2 dx=dFdx(uv),dy=dFdy(uv);dx.x-=round(dx.x);dy.x-=round(dy.x);color=vec4(textureGrad(pano,uv,dx,dy).rgb,1.);}";
  function setup() {
    gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false });
    if (!gl) return false;
    prog = gl.createProgram();
    [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]].forEach(function (a) { var s = gl.createShader(a[0]); gl.shaderSource(s, a[1]); gl.compileShader(s); gl.attachShader(prog, s); });
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { gl = null; return false; }
    gl.useProgram(prog);
    loc = { size: gl.getUniformLocation(prog, "size"), cam: gl.getUniformLocation(prog, "cam") };
    tex = null;
    return true;
  }
  function upload(img) {
    if (tex) gl.deleteTexture(tex);
    tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    var an = gl.getExtension("EXT_texture_filter_anisotropic");
    if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
  }
  function draw() {
    frame = 0;
    var w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
    cam.fov = M.fov(want, w, h);
    if (gl && tex) {
      var r = Math.min(window.devicePixelRatio || 1, 2), W = Math.round(w * r), H = Math.round(h * r);
      if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
      gl.viewport(0, 0, W, H); gl.uniform2f(loc.size, W, H);
      gl.uniform4f(loc.cam, cam.yaw / 360, Math.cos(cam.pitch * RAD), Math.sin(cam.pitch * RAD), Math.tan(cam.fov * RAD / 2));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    [].forEach.call(pins.children, function (b) {
      var q = M.project(+b.getAttribute("data-yaw"), +b.getAttribute("data-pitch"), cam, w, h);
      b.hidden = !q || q.x < 0 || q.x > w || q.y < 0 || q.y > h;
      if (!b.hidden) { b.style.left = q.x + "px"; b.style.top = q.y + "px"; }
    });
  }
  function redraw() { if (!frame) frame = requestAnimationFrame(draw); }
  function look(yaw, pitch) { cam.yaw = M.wrap(yaw); cam.pitch = Math.max(-80, Math.min(80, pitch)); redraw(); }
  function zoom(f) { want = Math.max(30, Math.min(100, Math.min(want, cam.fov) * f)); redraw(); }

  /* ---------- Tải ảnh ---------- */
  function fetchImg(url) {
    return fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.blob(); }).then(function (b) { return createImageBitmap(b); });
  }
  function say(t) { msg.textContent = t || ""; msg.hidden = !t; }
  /* Ảnh 8192px nặng 1,5–4,5 MB và tốn bộ nhớ: chỉ dùng cho màn hình lớn, không bật tiết kiệm dữ liệu */
  function wantBig() {
    var c = navigator.connection || {};
    return gl && gl.getParameter(gl.MAX_TEXTURE_SIZE) >= 8192 && window.innerWidth >= 1000 && !c.saveData && !/2g|3g/.test(c.effectiveType || "") && !(navigator.deviceMemory < 8);
  }
  function go(id) {
    var s = T.scenes.filter(function (x) { return x.id === id; })[0]; if (!s) return;
    var my = ++job, base = ROOT + "assets/img/360/" + s.id;
    startBtn.hidden = true;
    say("Đang tải ảnh…");
    if (flat) { flat.firstChild.src = base + ".webp"; flat.firstChild.alt = s.name + ", " + T.title; say(""); enter(s); return; }
    fetchImg(base + ".webp").then(function (img) {
      if (my !== job) return;
      upload(img); img.close(); say(""); enter(s);
      if (!wantBig()) return;
      return fetchImg(base + "-8k.webp").then(function (big) {
        if (my === job) { upload(big); redraw(); root.setAttribute("data-big", s.id); }
        big.close();
      }).catch(function () { /* giữ ảnh vừa */ });
    }).catch(function () { if (my === job) say("Chưa tải được ảnh. Bạn kiểm tra mạng rồi bấm lại vị trí muốn xem."); });
  }
  function enter(s) {
    if (!cur) setTimeout(function () { root.setAttribute("data-moved", "1"); hint.hidden = true; }, 5000);
    cur = s; want = 95;
    nameEl.textContent = s.name; nameEl.hidden = false; ctl.hidden = !!flat; hint.hidden = !!root.getAttribute("data-moved") || !!flat; if (vbtn) vbtn.hidden = false;
    pins.innerHTML = "";
    if (!flat) s.points.forEach(function (p) {
      var b = document.createElement("button"); b.type = "button"; b.className = "t360-pin";
      b.setAttribute("data-yaw", p.yaw); b.setAttribute("data-pitch", p.pitch); b.setAttribute("data-to", p.to);
      b.innerHTML = (SD.icons || {}).navigation || ""; var t = document.createElement("span"); t.textContent = p.label; b.appendChild(t);
      pins.appendChild(b);
    });
    $$("[data-scene]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-scene") === s.id)); });
    root.setAttribute("data-ready", s.id);
    look(s.home[0], s.home[1]);
  }
  /* Máy không có WebGL2: cho xem ảnh trải phẳng, kéo ngang */
  function useFlat() { flat = document.createElement("div"); flat.className = "t360-flat"; flat.appendChild(new Image()); canvas.replaceWith(flat); }
  function start() { if (!cur && !job) { if (!setup()) useFlat(); go(T.scenes[0].id); talk(true); } }

  /* ---------- Giọng thuyết minh ---------- */
  var voice = $(".t360-voice"), vbtn = $(".t360-vbtn"), cap = $(".t360-cap");
  function talk(on) { if (!voice) return; if (on) { [].forEach.call(document.querySelectorAll("video"), function (v) { v.pause(); }); var p = voice.play(); if (p) p.catch(function () { showVoice(); }); } else voice.pause(); }
  function showVoice() {
    var on = !voice.paused && !voice.ended, line = voice.ended ? "" : SD.tourLine(T.voice.lines, voice.currentTime);
    vbtn.setAttribute("aria-pressed", String(on)); vbtn.querySelector("b").textContent = voice.ended ? "Nghe lại" : on || !voice.currentTime ? "Thuyết minh" : "Nghe tiếp";
    vbtn.setAttribute("aria-label", on ? "Tạm dừng thuyết minh" : "Nghe thuyết minh");
    if (cap.textContent !== line) cap.textContent = line;
    cap.hidden = !on || !line;
  }
  if (voice) {
    ["play", "pause", "ended", "timeupdate"].forEach(function (t) { voice.addEventListener(t, showVoice); });
    /* Bật tiếng này thì tắt tiếng kia: giọng thuyết minh và video cùng một lời */
    document.addEventListener("play", function (e) { if (e.target !== voice) voice.pause(); }, true);
  }

  /* ---------- Thao tác ---------- */
  startBtn.addEventListener("click", start);
  root.addEventListener("click", function (e) {
    var b = e.target.closest("[data-scene], [data-to], [data-act]"); if (!b) return;
    var id = b.getAttribute("data-scene") || b.getAttribute("data-to");
    if (id) { if (!gl && !flat && !setup()) useFlat(); go(id); return; }
    var a = b.getAttribute("data-act");
    if (a === "left") look(cam.yaw - 30, cam.pitch); else if (a === "right") look(cam.yaw + 30, cam.pitch);
    else if (a === "in") zoom(.8); else if (a === "out") zoom(1.25); else if (a === "full") toggleFull(); else if (a === "voice") talk(voice.paused);
  });
  document.addEventListener("click", function (e) { if (e.target.closest("[data-tour-open]")) start(); });

  var ptr = {}, last = null;
  function pts() { return Object.keys(ptr).map(function (k) { return ptr[k]; }); }
  function snap() { var a = pts(); if (!a.length) return null; return { x: a[0].x, y: a[0].y, n: a.length, d: a.length > 1 ? Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) : 0 }; }
  canvas.addEventListener("pointerdown", function (e) { if (!cur || e.button) return; canvas.setPointerCapture(e.pointerId); ptr[e.pointerId] = { x: e.clientX, y: e.clientY }; last = snap(); });
  canvas.addEventListener("pointermove", function (e) {
    if (!ptr[e.pointerId]) return;
    ptr[e.pointerId] = { x: e.clientX, y: e.clientY };
    var n = snap(), k = cam.fov / stage.clientWidth;
    if (n.n > 1 && last.d) zoom(last.d / n.d); else look(cam.yaw - (n.x - last.x) * k, cam.pitch + (n.y - last.y) * k);
    last = n; hint.hidden = true; root.setAttribute("data-moved", "1");
  });
  ["pointerup", "pointercancel"].forEach(function (t) { canvas.addEventListener(t, function (e) { delete ptr[e.pointerId]; last = snap(); }); });
  /* Lăn chuột thường để cuộn trang; chỉ phóng to khi giữ Ctrl hoặc đang toàn màn hình */
  canvas.addEventListener("wheel", function (e) { if (!cur || !(e.ctrlKey || isFull())) return; e.preventDefault(); zoom(e.deltaY > 0 ? 1.1 : .9); }, { passive: false });
  canvas.addEventListener("keydown", function (e) {
    var k = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, 8], ArrowDown: [0, -8] }[e.key];
    if (!cur) return;
    if (k) { e.preventDefault(); look(cam.yaw + k[0], cam.pitch + k[1]); } else if (e.key === "+" || e.key === "=") zoom(.85); else if (e.key === "-") zoom(1.18);
  });

  /* Toàn màn hình; iPhone không cho phần tử thường vào toàn màn hình nên phủ kín trang bằng CSS */
  function isFull() { return document.fullscreenElement === stage || stage.classList.contains("full"); }
  function cssFull(on) { stage.classList.toggle("full", on); document.documentElement.classList.toggle("t360-lock", on); redraw(); }
  function toggleFull() {
    if (document.fullscreenElement === stage) document.exitFullscreen();
    else if (stage.classList.contains("full")) cssFull(false);
    else if (stage.requestFullscreen) stage.requestFullscreen().catch(function () { cssFull(true); });
    else cssFull(true);
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && stage.classList.contains("full")) cssFull(false); });
  document.addEventListener("fullscreenchange", redraw);
  if (window.ResizeObserver) new ResizeObserver(redraw).observe(stage); else window.addEventListener("resize", redraw);
  canvas.addEventListener("webglcontextlost", function (e) { e.preventDefault(); });
  canvas.addEventListener("webglcontextrestored", function () { if (setup() && cur) go(cur.id); });

  SD.currentTour = { cam: cam, go: go, draw: draw, gl: function () { return gl; }, scene: function () { return cur && cur.id; } };
})();
