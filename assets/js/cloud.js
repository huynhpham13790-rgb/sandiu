/* REQ-18 — Bài viết lưu ở Firebase (ADR-009): gọi thẳng REST của Google, không cần thư viện.
 * apiKey của Firebase web là mã nhận dạng công khai, KHÔNG phải mật khẩu; quyền do firebase/firestore.rules quyết định. */
(function () {
  "use strict";
  var SD = window.SD, C = SD.cloud = {};
  function cfg() { return (SD.config || {}).firebase || {}; }
  C.ready = function () { return !!(cfg().apiKey && cfg().projectId); };
  function base(k) {
    return (cfg().base || {})[k] || { auth: "https://identitytoolkit.googleapis.com/v1", token: "https://securetoken.googleapis.com/v1", db: "https://firestore.googleapis.com/v1" }[k];
  }
  function root() { return "projects/" + cfg().projectId + "/databases/(default)/documents"; }
  function key(s) { return s + (s.indexOf("?") < 0 ? "?" : "&") + "key=" + encodeURIComponent(cfg().apiKey); }

  /* ---------- Hàm thuần (có kiểm thử đơn vị) ---------- */
  /* Nhận mọi dạng link YouTube (watch, youtu.be, shorts, live, embed) hoặc mã 11 ký tự; sai → "" */
  C.youtubeId = function (s) {
    s = String(s || "").trim();
    if (/^[A-Za-z0-9_-]{11}$/.test(s)) return s;
    var m = s.match(/^(?:https?:\/\/)?(?:www\.|m\.|music\.)?(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/|live\/|embed\/))([A-Za-z0-9_-]{11})(?![A-Za-z0-9_-])/i);
    return m ? m[1] : "";
  };
  /* Cho đăng nhập bằng tên ngắn: "admin" → "admin@vanhoasoongco.github.io" (Firebase bắt buộc dạng email; địa chỉ này không nhận thư) */
  C.loginEmail = function (s) { s = String(s || "").trim().toLowerCase(); return s && s.indexOf("@") < 0 ? s + "@vanhoasoongco.github.io" : s; };
  C.isImage = function (s) { return /^data:image\/(jpeg|webp|png);base64,[A-Za-z0-9+\/=]+$/.test(String(s || "")); };
  C.encode = function (o) {
    var f = {};
    Object.keys(o).forEach(function (k) { f[k] = typeof o[k] === "number" ? { integerValue: String(o[k]) } : { stringValue: String(o[k]) }; });
    return f;
  };
  C.decode = function (doc) {
    var o = { id: String(doc.name || "").split("/").pop() }, f = doc.fields || {};
    Object.keys(f).forEach(function (k) { var v = f[k]; o[k] = "integerValue" in v ? Number(v.integerValue) : "timestampValue" in v ? v.timestampValue : v.stringValue; });
    return o;
  };

  async function call(url, opt) {
    var r;
    try { r = await fetch(url, opt); } catch (e) { throw new Error("MANG"); }
    var j = await r.json().catch(function () { return {}; });
    if (Array.isArray(j) && j[0] && j[0].error) j = j[0];
    if (!r.ok) { var err = new Error((j.error && (j.error.message || j.error.status)) || "HTTP " + r.status); err.status = r.status; throw err; }
    return j;
  }
  function post(url, body, token) {
    var h = { "Content-Type": "application/json" }; if (token) h.Authorization = "Bearer " + token;
    return call(url, { method: "POST", headers: h, body: JSON.stringify(body) });
  }
  /* Lỗi → câu tiếng Việt dễ hiểu */
  C.message = function (e) {
    var m = String(e && e.message || e);
    if (m === "MANG") return "Không kết nối được. Kiểm tra mạng rồi thử lại.";
    if (/INVALID_LOGIN_CREDENTIALS|INVALID_PASSWORD|EMAIL_NOT_FOUND|INVALID_EMAIL/.test(m)) return "Sai tên đăng nhập hoặc mật khẩu.";
    if (/WEAK_PASSWORD|PASSWORD_DOES_NOT_MEET/.test(m)) return "Mật khẩu mới quá yếu. Hãy đặt dài hơn.";
    if (/TOO_MANY_ATTEMPTS/.test(m)) return "Nhập sai quá nhiều lần. Chờ ít phút rồi thử lại.";
    if (/USER_DISABLED/.test(m)) return "Tài khoản này đã bị khóa.";
    if (m === "KHONG_QUYEN") return "Tài khoản này chưa được cấp quyền đăng bài.";
    if (m === "TRUNG") return "Video này đã có trong mục Video mới đăng.";
    if (m === "HET_PHIEN" || e && e.status === 401 || /TOKEN_EXPIRED|INVALID_REFRESH_TOKEN/.test(m)) return "Phiên đăng nhập đã hết. Hãy đăng nhập lại.";
    if (e && e.status === 403) return "Không có quyền thực hiện, hoặc nội dung không hợp lệ.";
    if (e && e.status === 429) return "Đã hết lượt dùng miễn phí hôm nay. Mai thử lại nhé.";
    return "Có lỗi xảy ra, thử lại sau ít phút.";
  };

  /* ---------- Đọc bài (không cần đăng nhập) ---------- */
  C.list = async function (limit, after, col) { /* col: "bai" (mặc định) hoặc "video" */
    var q = { from: [{ collectionId: col || "bai" }], orderBy: [{ field: { fieldPath: "tao" }, direction: "DESCENDING" }], limit: limit };
    if (after) q.startAt = { values: [{ timestampValue: after }], before: false };
    var rows = await post(key(base("db") + "/" + root() + ":runQuery"), { structuredQuery: q });
    return rows.filter(function (r) { return r.document; }).map(function (r) { return C.decode(r.document); });
  };
  C.get = async function (id) { return C.decode(await call(key(base("db") + "/" + root() + "/bai/" + encodeURIComponent(id)))); };
  C.images = async function (p) {
    var ids = []; for (var i = 0; i < Math.min(p.soAnh || 0, 6); i++) ids.push(p.id + "-" + i);
    var l = await Promise.all(ids.map(function (id) { return call(key(base("db") + "/" + root() + "/anh/" + encodeURIComponent(id))).then(C.decode).catch(function () { return {}; }); }));
    return l.map(function (d) { return d.du; }).filter(C.isImage);
  };

  /* ---------- Đăng nhập: chỉ nhớ trong thẻ đang mở (máy dùng chung ở trường) ---------- */
  var S = null;
  function save(s) { S = s; try { if (s) sessionStorage.setItem("sd:phien", JSON.stringify(s)); else sessionStorage.removeItem("sd:phien"); } catch (e) { /* chế độ riêng tư */ } }
  try { S = JSON.parse(sessionStorage.getItem("sd:phien") || "null"); } catch (e) { S = null; }
  C.user = function () { return S; };
  C.logout = function () { save(null); };
  async function token() {
    if (!S) throw new Error("HET_PHIEN");
    if (Date.now() < S.exp - 60000) return S.id;
    var j;
    try { j = await post(key(base("token") + "/token"), { grant_type: "refresh_token", refresh_token: S.refresh }); }
    catch (e) { if (e.message !== "MANG") { save(null); throw new Error("HET_PHIEN"); } throw e; }
    save({ id: j.id_token, refresh: j.refresh_token, uid: j.user_id, email: S.email, exp: Date.now() + Number(j.expires_in) * 1000 });
    return S.id;
  }
  C.login = async function (email, pass) {
    var j = await post(key(base("auth") + "/accounts:signInWithPassword"), { email: C.loginEmail(email), password: pass, returnSecureToken: true });
    try { await call(key(base("db") + "/" + root() + "/quan_tri/" + j.localId), { headers: { Authorization: "Bearer " + j.idToken } }); }
    catch (e) { throw e.status === 404 || e.status === 403 ? new Error("KHONG_QUYEN") : e; }
    save({ id: j.idToken, refresh: j.refreshToken, uid: j.localId, email: j.email, exp: Date.now() + Number(j.expiresIn) * 1000 });
  };

  /* Đổi mật khẩu: phải nhập đúng mật khẩu cũ; đổi xong các phiên ở máy khác hết hiệu lực khi tới hạn gia hạn */
  C.changePassword = async function (oldPass, newPass) {
    if (!S) throw new Error("HET_PHIEN");
    var email = S.email;
    await C.login(email, oldPass);
    await post(key(base("auth") + "/accounts:update"), { idToken: S.id, password: newPass, returnSecureToken: true });
    await C.login(email, newPass);
  };

  /* ---------- Đăng / xóa (bài và ảnh đi cùng một lần ghi: hoặc xong hết, hoặc không gì cả) ---------- */
  C.create = async function (p, images) {
    var id = "", abc = "abcdefghijklmnopqrstuvwxyz0123456789", rnd = crypto.getRandomValues(new Uint8Array(16));
    for (var i = 0; i < 16; i++) id += abc[rnd[i] % 36];
    var w = [{ update: { name: root() + "/bai/" + id, fields: C.encode({ tieuDe: p.tieuDe, noiDung: p.noiDung, tacGia: p.tacGia, youtube: p.youtube, thumb: p.thumb, soAnh: images.length }) },
      updateTransforms: [{ fieldPath: "tao", setToServerValue: "REQUEST_TIME" }], currentDocument: { exists: false } }];
    images.forEach(function (d, n) { w.push({ update: { name: root() + "/anh/" + id + "-" + n, fields: C.encode({ du: d }) }, currentDocument: { exists: false } }); });
    await post(key(base("db") + "/" + root() + ":commit"), { writes: w }, await token());
    return id;
  };
  /* Video của Thư viện: mã tài liệu = mã YouTube nên không đăng trùng được */
  C.createVideo = async function (v) {
    var name = root() + "/video/" + v.youtube, had = true;
    try { await call(key(base("db") + "/" + name)); } catch (e) { if (e.status !== 404) throw e; had = false; }
    if (had) throw new Error("TRUNG");
    await post(key(base("db") + "/" + root() + ":commit"), { writes: [{ update: { name: name, fields: C.encode({ tieuDe: v.tieuDe, moTa: v.moTa, youtube: v.youtube }) },
      updateTransforms: [{ fieldPath: "tao", setToServerValue: "REQUEST_TIME" }], currentDocument: { exists: false } }] }, await token());
  };
  C.removeVideo = async function (v) { await post(key(base("db") + "/" + root() + ":commit"), { writes: [{ delete: root() + "/video/" + v.id }] }, await token()); };
  C.remove = async function (p) {
    var w = [{ delete: root() + "/bai/" + p.id }];
    for (var i = 0; i < (p.soAnh || 0); i++) w.push({ delete: root() + "/anh/" + p.id + "-" + i });
    await post(key(base("db") + "/" + root() + ":commit"), { writes: w }, await token());
  };
})();
