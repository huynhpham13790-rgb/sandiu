/* REQ-18, REQ-19, REQ-20 — Bài viết, video, bài hát, tài khoản lưu ở Firebase (ADR-009, ADR-011, ADR-013): gọi thẳng REST của Google, không cần thư viện.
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
    Object.keys(f).forEach(function (k) { var v = f[k]; o[k] = "integerValue" in v ? Number(v.integerValue) : "timestampValue" in v ? v.timestampValue : "bytesValue" in v ? v.bytesValue : v.stringValue; });
    o._sua = doc.updateTime; /* để duyệt nạp tiền đúng bản đang xem */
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
    if (/EMAIL_EXISTS/.test(m)) return "Tên đăng nhập này đã có người dùng. Hãy chọn tên khác.";
    if (/OPERATION_NOT_ALLOWED|ADMIN_ONLY_OPERATION/.test(m)) return "Web chưa mở đăng ký tài khoản.";
    if (m === "DANG_CHO") return "Bạn đang có một yêu cầu nạp chờ duyệt.";
    if (m === "DA_DOI") return "Yêu cầu này đã được xử lý hoặc vừa thay đổi. Danh sách đã tải lại.";
    if (m === "BAI_DOI") return "Bài này vừa được sửa hoặc xóa ở nơi khác. Hãy bấm Hủy sửa rồi mở lại bản mới nhất.";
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
  C.get = async function (id, col) { return C.decode(await call(key(base("db") + "/" + root() + "/" + (col || "bai") + "/" + encodeURIComponent(id)))); };
  C.images = async function (p, strict) { /* strict: thiếu một ảnh là báo lỗi (khi sửa bài, để không lưu đè làm mất ảnh) */
    var ids = []; for (var i = 0; i < Math.min(p.soAnh || 0, 6); i++) ids.push(p.id + "-" + i);
    var l = await Promise.all(ids.map(function (id) { return call(key(base("db") + "/" + root() + "/anh/" + encodeURIComponent(id))).then(C.decode).catch(function (e) { if (strict) throw e; return {}; }); }));
    return l.map(function (d) { return d.du; }).filter(C.isImage);
  };

  /* ---------- Đăng nhập: chỉ nhớ trong thẻ đang mở (máy dùng chung ở trường) ---------- */
  /* Khách có thể chọn "Nhớ trên máy này" (nho = true) → lưu ở localStorage; admin thì không */
  var S = null, KEY = "sd:phien";
  function save(s) {
    S = s;
    try { sessionStorage.removeItem(KEY); localStorage.removeItem(KEY); if (s) (s.nho ? localStorage : sessionStorage).setItem(KEY, JSON.stringify(s)); } catch (e) { /* chế độ riêng tư */ }
  }
  try { S = JSON.parse(sessionStorage.getItem(KEY) || localStorage.getItem(KEY) || "null"); } catch (e) { S = null; }
  C.user = function () { return S; };
  C.isAdmin = function () { var u = C.user(); return !!u && u.vai !== "khach"; }; /* chỉ để hiện giao diện; quyền ghi do luật Firestore quyết định */
  C.logout = function () { save(null); };
  async function token() {
    if (!S) throw new Error("HET_PHIEN");
    if (Date.now() < S.exp - 60000) return S.id;
    var j;
    try { j = await post(key(base("token") + "/token"), { grant_type: "refresh_token", refresh_token: S.refresh }); }
    catch (e) { if (e.message !== "MANG") { save(null); throw new Error("HET_PHIEN"); } throw e; }
    save({ id: j.id_token, refresh: j.refresh_token, uid: j.user_id, email: S.email, vai: S.vai, nho: S.nho, exp: Date.now() + Number(j.expires_in) * 1000 });
    return S.id;
  }
  C.login = async function (email, pass) {
    var j = await post(key(base("auth") + "/accounts:signInWithPassword"), { email: C.loginEmail(email), password: pass, returnSecureToken: true });
    try { await call(key(base("db") + "/" + root() + "/quan_tri/" + j.localId), { headers: { Authorization: "Bearer " + j.idToken } }); }
    catch (e) { throw e.status === 404 || e.status === 403 ? new Error("KHONG_QUYEN") : e; }
    begin(j, "admin", false);
  };
  function begin(j, vai, nho) { save({ id: j.idToken, refresh: j.refreshToken, uid: j.localId, email: j.email, vai: vai, nho: !!nho, exp: Date.now() + Number(j.expiresIn) * 1000 }); }

  /* Đổi mật khẩu: phải nhập đúng mật khẩu cũ; đổi xong các phiên ở máy khác hết hiệu lực khi tới hạn gia hạn */
  C.changePassword = async function (oldPass, newPass) {
    if (!S) throw new Error("HET_PHIEN");
    var email = S.email, nho = S.nho, login = S.vai === "khach" ? function (e, p) { return C.memberLogin(e, p, nho); } : C.login;
    await login(email, oldPass);
    await post(key(base("auth") + "/accounts:update"), { idToken: S.id, password: newPass, returnSecureToken: true });
    await login(email, newPass);
  };

  /* ---------- Đăng / xóa (bài và ảnh đi cùng một lần ghi: hoặc xong hết, hoặc không gì cả) ---------- */
  function newId() {
    var id = "", abc = "abcdefghijklmnopqrstuvwxyz0123456789", rnd = crypto.getRandomValues(new Uint8Array(16));
    for (var i = 0; i < 16; i++) id += abc[rnd[i] % 36];
    return id;
  }
  C.create = async function (p, images) {
    var id = newId();
    var w = [{ update: { name: root() + "/bai/" + id, fields: C.encode({ tieuDe: p.tieuDe, noiDung: p.noiDung, tacGia: p.tacGia, youtube: p.youtube, thumb: p.thumb, soAnh: images.length }) },
      updateTransforms: [{ fieldPath: "tao", setToServerValue: "REQUEST_TIME" }], currentDocument: { exists: false } }];
    images.forEach(function (d, n) { w.push({ update: { name: root() + "/anh/" + id + "-" + n, fields: C.encode({ du: d }) }, currentDocument: { exists: false } }); });
    await post(key(base("db") + "/" + root() + ":commit"), { writes: w }, await token());
    return id;
  };
  /* Sửa tại chỗ: giữ ngày đăng, ghi thêm "sua". Chỉ lưu khi bài vẫn đúng là bản đang mở (p._sua) */
  function edit(path, fields, p) {
    return { update: { name: root() + "/" + path, fields: C.encode(fields) }, updateMask: { fieldPaths: Object.keys(fields) },
      updateTransforms: [{ fieldPath: "sua", setToServerValue: "REQUEST_TIME" }], currentDocument: { updateTime: p._sua } };
  }
  async function saveEdit(writes, path, p) {
    try { await commit(writes); }
    catch (e) {
      if (e.status !== 403) stale(e, "BAI_DOI"); /* 403: bài đã bị xóa, hoặc luật chưa cập nhật — xem lại để báo đúng */
      var c = await getDoc(path); throw c && c._sua === p._sua ? e : new Error("BAI_DOI");
    }
  }
  /* images = null: giữ nguyên ảnh cũ */
  C.update = function (old, p, images) {
    var n = images ? images.length : old.soAnh || 0, w = [edit("bai/" + old.id, { tieuDe: p.tieuDe, noiDung: p.noiDung, tacGia: p.tacGia, youtube: p.youtube, thumb: p.thumb, soAnh: n }, old)];
    (images || []).forEach(function (d, i) { w.push({ update: { name: root() + "/anh/" + old.id + "-" + i, fields: C.encode({ du: d }) } }); });
    for (var i = n; i < (old.soAnh || 0); i++) w.push({ delete: root() + "/anh/" + old.id + "-" + i });
    return saveEdit(w, "bai/" + old.id, old);
  };
  /* Đổi link = video khác: gỡ mục cũ, thêm mục mới trong cùng một lần ghi */
  C.updateVideo = async function (old, v) {
    if (v.youtube === old.id) return saveEdit([edit("video/" + old.id, { tieuDe: v.tieuDe, moTa: v.moTa }, old)], "video/" + old.id, old);
    await freeVideo(v.youtube);
    return saveEdit([{ delete: root() + "/video/" + old.id, currentDocument: { updateTime: old._sua } }, newVideo(v)], "video/" + old.id, old);
  };
  /* Video của Thư viện: mã tài liệu = mã YouTube nên không đăng trùng được */
  async function freeVideo(id) { if (await getDoc("video/" + id)) throw new Error("TRUNG"); }
  function newVideo(v) { return { update: { name: root() + "/video/" + v.youtube, fields: C.encode({ tieuDe: v.tieuDe, moTa: v.moTa, youtube: v.youtube }) }, updateTransforms: TIME, currentDocument: { exists: false } }; }
  C.createVideo = async function (v) { await freeVideo(v.youtube); await commit([newVideo(v)]); };
  C.removeVideo = async function (v) { await post(key(base("db") + "/" + root() + ":commit"), { writes: [{ delete: root() + "/video/" + v.id }] }, await token()); };
  C.remove = async function (p) {
    var w = [{ delete: root() + "/bai/" + p.id }];
    for (var i = 0; i < (p.soAnh || 0); i++) w.push({ delete: root() + "/anh/" + p.id + "-" + i });
    await post(key(base("db") + "/" + root() + ":commit"), { writes: w }, await token());
  };

  /* ---------- Bài hát của Kho làn điệu (REQ-20, ADR-013) ---------- */
  /* goc = 1: bản sửa của bài có sẵn trong data/songs.js (mã tài liệu = id bài) */
  C.songs = async function () { return (await C.list(200, null, "lan_dieu")).reverse(); };
  /* Truy vấn thay vì đọc thẳng: phần lớn bài có sẵn không có bản sửa, đọc thẳng sẽ báo lỗi 404 ở mọi trang */
  C.song = async function (id) {
    var q = { from: [{ collectionId: "lan_dieu" }], where: { fieldFilter: { field: { fieldPath: "__name__" }, op: "EQUAL", value: { referenceValue: root() + "/lan_dieu/" + id } } }, limit: 1 };
    var rows = (await post(key(base("db") + "/" + root() + ":runQuery"), { structuredQuery: q })).filter(function (r) { return r.document; });
    return rows.length ? C.decode(rows[0].document) : null;
  };
  /* Bản ghi cắt thành mẩu vì mỗi tài liệu Firestore tối đa 1 MB */
  C.AUDIO_MAX = 6 * 1024 * 1024; var PART = 700000;
  C.audio = async function (d) {
    var ids = []; for (var i = 0; i < Math.min(d.soAm || 0, 12); i++) ids.push(d.id + "-" + i);
    var l = await Promise.all(ids.map(function (id) { return C.get(id, "am"); }));
    return new Blob(l.map(function (x) { var s = atob(x.du), a = new Uint8Array(s.length); for (var k = 0; k < s.length; k++) a[k] = s.charCodeAt(k); return a; }), { type: d.loaiAm });
  };
  function b64(a) { var s = ""; for (var i = 0; i < a.length; i += 8192) s += String.fromCharCode.apply(null, a.subarray(i, i + 8192)); return btoa(s); }
  /* old = null: bài mới; s.id có sẵn: bản sửa của bài gốc. audio: undefined = giữ nguyên, null = bỏ, Uint8Array = bản ghi mới */
  C.saveSong = async function (old, s, audio) {
    var id = old ? old.id : s.goc ? s.id : newId(), had = old ? old.soAm || 0 : 0, n = audio === undefined ? had : audio ? Math.ceil(audio.length / PART) : 0, w, i;
    var f = { tieuDe: s.tieuDe, chuDe: s.chuDe, diaPhuong: s.diaPhuong, nguoiHat: s.nguoiHat, hoanCanh: s.hoanCanh, ghiChu: s.ghiChu, nguon: s.nguon, youtube: s.youtube, loi: s.loi, phucDung: s.phucDung, soAm: n, loaiAm: s.loaiAm, goc: s.goc ? 1 : 0 };
    w = [old ? edit("lan_dieu/" + id, f, old) : { update: { name: root() + "/lan_dieu/" + id, fields: C.encode(f) }, updateTransforms: TIME.concat({ fieldPath: "sua", setToServerValue: "REQUEST_TIME" }), currentDocument: { exists: false } }];
    if (audio) for (i = 0; i < n; i++) w.push({ update: { name: root() + "/am/" + id + "-" + i, fields: { du: { bytesValue: b64(audio.subarray(i * PART, (i + 1) * PART)) } } } });
    for (i = n; i < had; i++) w.push({ delete: root() + "/am/" + id + "-" + i });
    await (old ? saveEdit(w, "lan_dieu/" + id, old) : commit(w));
    return id;
  };
  C.removeSong = function (d) {
    var w = [{ delete: root() + "/lan_dieu/" + d.id }]; for (var i = 0; i < (d.soAm || 0); i++) w.push({ delete: root() + "/am/" + d.id + "-" + i });
    return commit(w);
  };

  /* ---------- Khách: đăng ký, lượt mở khóa, nạp tiền (REQ-19, ADR-011) ---------- */
  function commit(writes) { return token().then(function (t) { return post(key(base("db") + "/" + root() + ":commit"), { writes: writes }, t); }); }
  async function getDoc(path) { /* không có → null */
    var t = await token();
    try { return C.decode(await call(key(base("db") + "/" + root() + "/" + path), { headers: { Authorization: "Bearer " + t } })); }
    catch (e) { if (e.status === 404) return null; throw e; }
  }
  async function query(q) {
    var rows = await post(key(base("db") + "/" + root() + ":runQuery"), { structuredQuery: q }, await token());
    return rows.filter(function (r) { return r.document; }).map(function (r) { return C.decode(r.document); });
  }
  var TIME = [{ fieldPath: "tao", setToServerValue: "REQUEST_TIME" }];
  function inc(f, n) { return { fieldPath: f, increment: { integerValue: String(n) } }; }
  C.userName = function (s) { s = String(s || "").trim().toLowerCase(); return /^[a-z0-9._-]{3,30}$/.test(s) ? s : ""; };
  C.shortName = function (email) { return String(email || "").replace(/@vanhoasoongco\.github\.io$/, ""); };
  C.memberLogin = async function (name, pass, nho) {
    begin(await post(key(base("auth") + "/accounts:signInWithPassword"), { email: C.loginEmail(name), password: pass, returnSecureToken: true }), "khach", nho);
  };
  C.signUp = async function (ten, name, pass, nho) {
    begin(await post(key(base("auth") + "/accounts:signUp"), { email: C.loginEmail(name), password: pass, returnSecureToken: true }), "khach", nho);
    await C.wallet(ten);
  };
  /* Ví của mình; chưa có (vd. mất mạng giữa lúc đăng ký) thì tạo ví 0 lượt */
  C.wallet = async function (ten) {
    var v = await getDoc("vi/" + S.uid); if (v) return v;
    var tk = C.shortName(S.email), o = { ten: ten || tk, tk: tk, luot: 0, daNap: 0, cuoi: "" };
    await commit([{ update: { name: root() + "/vi/" + S.uid, fields: C.encode(o) }, currentDocument: { exists: false } }]);
    return o;
  };
  C.owned = async function () {
    return (await query({ from: [{ collectionId: "mua" }], where: { fieldFilter: { field: { fieldPath: "uid" }, op: "EQUAL", value: { stringValue: S.uid } } } })).map(function (d) { return d.bai; });
  };
  C.unlock = async function (bai) {
    await token(); var u = S.uid;
    await commit([
      { update: { name: root() + "/vi/" + u, fields: C.encode({ cuoi: bai }) }, updateMask: { fieldPaths: ["cuoi"] }, updateTransforms: [inc("luot", -1)], currentDocument: { exists: true } },
      { update: { name: root() + "/mua/" + u + "_" + bai, fields: C.encode({ uid: u, bai: bai }) }, updateTransforms: TIME, currentDocument: { exists: false } }]);
  };
  C.bank = function () { return getDoc("cai_dat/ngan_hang"); };
  C.saveBank = function (b) { return commit([{ update: { name: root() + "/cai_dat/ngan_hang", fields: C.encode({ bin: b.bin, so: b.so, chu: b.chu }) } }]); };
  C.topup = function () { return getDoc("nap/" + S.uid); };
  C.askTopup = async function (v, goi, ma) {
    if (await C.topup()) throw new Error("DANG_CHO");
    await commit([{ update: { name: root() + "/nap/" + S.uid, fields: C.encode({ ten: v.ten, tk: v.tk, goi: goi, ma: ma }) }, updateTransforms: TIME, currentDocument: { exists: false } }]);
  };
  C.cancelTopup = function () { return commit([{ delete: root() + "/nap/" + S.uid }]); };
  C.topups = function (col, limit) { /* col: "nap" (đang chờ, cũ trước) hoặc "so_nap" (đã duyệt, mới trước) */
    return query({ from: [{ collectionId: col }], orderBy: [{ field: { fieldPath: "tao" }, direction: col === "nap" ? "ASCENDING" : "DESCENDING" }], limit: limit || 100 });
  };
  /* Yêu cầu đã bị rút / thay / người khác duyệt → máy chủ từ chối cả lần ghi */
  function stale(e, ma) { if (/NOT_FOUND|FAILED_PRECONDITION|base version|No document|does not match/i.test(e.message) || e.status === 409) throw new Error(ma || "DA_DOI"); throw e; }
  C.approve = function (n, luot) {
    return commit([
      { delete: root() + "/nap/" + n.id, currentDocument: { updateTime: n._sua } },
      { transform: { document: root() + "/vi/" + n.id, fieldTransforms: [inc("luot", luot), inc("daNap", n.goi)] } },
      { update: { name: root() + "/so_nap/" + n.id + "-" + n.ma, fields: C.encode({ uid: n.id, ten: n.ten, tk: n.tk, goi: n.goi, ma: n.ma }) }, updateTransforms: TIME, currentDocument: { exists: false } }]).catch(async function (e) {
      if (e.status !== 403) stale(e); /* 403: yêu cầu đã xử lý / đổi, hoặc luật chưa cập nhật — xem lại để báo đúng */
      var c = await getDoc("nap/" + n.id); throw c && c._sua === n._sua ? e : new Error("DA_DOI");
    });
  };
  C.reject = function (n) { return commit([{ delete: root() + "/nap/" + n.id, currentDocument: { updateTime: n._sua } }]).catch(function (e) { stale(e); }); };
})();
