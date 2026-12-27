// REQ-08, REQ-09, REQ-11, REQ-14 — Góc đóng góp, QR & học liệu, Nguồn & kiểm định, Tìm kiếm, trang 404.
import { esc, icon, breadcrumbs, badge, LOGO } from "../lib/site.mjs";
import { zaloCard } from "./parts.mjs";

const HOME = { label: "Trang chủ", path: "" };
const hero = (crumbs, eyebrow, h1, p, R) => `<section class="page-hero"><div class="wrap">${breadcrumbs(crumbs, R)}<span class="eyebrow" style="color:#f0b39f">${eyebrow}</span><h1>${h1}</h1><p>${p}</p></div></section>`;

function contribute(SD) {
  const R = "../";
  const crumbs = [HOME, { label: "Góc đóng góp", path: "dong-gop/" }];
  const link = SD.formLink(SD.config.googleFormUrl);
  let form;
  if (link && link.embed) {
    form = `<div class="card"><p style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center"><b>${icon("file-text")} Biểu mẫu đóng góp</b><a class="btn btn-line btn-sm" href="${esc(link.open)}" target="_blank" rel="noopener">Mở toàn màn hình ${icon("external-link")}</a></p>
      <iframe class="form-embed" src="${esc(link.embed)}" title="Biểu mẫu đóng góp Soọng Cô" loading="lazy">Đang tải…</iframe></div>`;
  } else if (link) {
    form = `<div class="card" id="form-open"><h2 style="font-size:24px">${icon("file-text")} Biểu mẫu đóng góp</h2>
      <p>Gửi bản ghi âm, video, ảnh, lời hát, từ vựng hoặc góp ý cho trang web. Biểu mẫu mở ở thẻ mới, trên Google Biểu mẫu.</p>
      <p><a class="btn btn-red" href="${esc(link.open)}" target="_blank" rel="noopener">Mở biểu mẫu ${icon("external-link")}</a></p>
      <p class="small muted"><b>Cần đăng nhập tài khoản Google (Gmail)</b> vì biểu mẫu có chỗ tải tệp lên. Khi tải tệp, Google ghi lại tên, email và ảnh tài khoản của người gửi. Chưa có tài khoản thì nhờ con cháu hoặc thầy cô gửi giúp.</p></div>`;
  } else {
    form = `<div class="notice warn" id="form-missing">${icon("triangle-alert")}<div><p><b>Biểu mẫu chưa được cấu hình.</b> Ban quản trị cần tạo Google Form và dán đường link vào mục <code>googleFormUrl</code> trong file <code>data/config.js</code> (hướng dẫn trong <code>docs/content-guide.md</code>).</p></div></div>
      <div class="card" style="margin-top:18px"><h2 style="font-size:24px">Gợi ý các câu hỏi cho Google Form</h2><ol>
      <li>Họ tên người gửi, lớp/xóm (tùy chọn)</li><li>Loại đóng góp: bản ghi làn điệu mới · sửa lời/phiên âm/dịch nghĩa · từ vựng mới · tọa độ địa điểm · góp ý giao diện</li>
      <li>Tên bài / chủ đề (Hát mừng quê hương, Hát khi hái chè, Hát giao duyên, Hát đám cưới…)</li><li>Người hát (nghệ nhân) và xóm — <i>đã được người hát đồng ý công khai chưa?</i></li>
      <li>Tải lên file ghi âm / video (Google Form hỗ trợ “Tải tệp lên”)</li><li>Lời hát: chữ gốc · phiên âm · dịch nghĩa (nếu có)</li><li>Góp ý khác</li></ol></div>`;
  }
  const body = `${hero(crumbs, "Cộng đồng cùng làm", "Góc đóng góp", "Bà con, thầy cô và các em học sinh có thể gửi bản ghi âm làn điệu, sửa lời – phiên âm – dịch nghĩa, chỉ vị trí điểm sinh hoạt văn hóa, hoặc góp ý hoàn thiện trang web.", R)}
<section class="band tight"><div class="wrap" style="max-width:1080px">${form}
  ${zaloCard(SD, R)}
  <div class="grid g2" style="margin-top:22px">
    <div class="card"><h2 style="font-size:22px">${icon("mic-vocal")} Mẹo ghi âm làn điệu (30–60 giây)</h2><ul>
      <li>Xin phép nghệ nhân trước khi ghi và hỏi ý kiến về việc đăng lên mạng.</li><li>Chọn nơi yên tĩnh, để điện thoại cách người hát khoảng 30–50 cm.</li>
      <li>Đầu bản ghi đọc rõ: tên bài, tên người hát, xóm, ngày ghi.</li><li>Nếu được, nhờ nghệ nhân đọc chậm từng câu để ghi lại phiên âm và nghĩa.</li></ul></div>
    <div class="card"><h2 style="font-size:22px">${icon("circle-check")} Nội dung được tiếp nhận thế nào?</h2><p>Nhóm thực hiện đối chiếu với nghệ nhân, sau đó cập nhật lên web kèm ghi công người đóng góp. Mỗi nội dung có nhãn trạng thái:</p>
      <p style="display:flex;gap:6px;flex-wrap:wrap">${Object.keys(SD.statusLabels).map((k) => badge(SD, k)).join("")}</p></div>
  </div></div></section>`;
  return { path: "dong-gop/", title: "Góc đóng góp — gửi bản ghi Soọng Cô", description: "Gửi bản ghi âm làn điệu Soọng Cô, sửa lời – phiên âm – dịch nghĩa, chỉ vị trí điểm sinh hoạt văn hóa Sán Dìu ở Nam Hòa.", body, crumbs };
}

function resources(SD) {
  const R = "../";
  const crumbs = [HOME, { label: "Mã QR & học liệu", path: "hoc-lieu/" }];
  const targets = [["", "Trang chủ"], ["lan-dieu/", "Kho làn điệu"], ["ghi-am/", "Thư viện video"], ["hoc-doi-dap/", "Học đối đáp & trò chơi"], ["tu-dien/", "Từ điển"], ["ban-do/", "Bản đồ hành trình"], ["nghe-nhan/", "Nghệ nhân"], ["dong-gop/", "Góc đóng góp"]]
    .concat(SD.songs.map((s) => [`bai-hat/${s.id}/`, "Bài: " + s.title]));
  const docs = [["loi-hat", "scroll-text", "Tập lời hát Soọng Cô (3 cột)", "Toàn bộ lời: chữ gốc – phiên âm – dịch nghĩa, kèm nguồn"],
    ["tu-dien", "book-a", "Bảng từ điển mini Sán Dìu – Việt", "Dùng làm phiếu tra cứu trong lớp"],
    ["phieu-trac-nghiem", "file-text", "Phiếu trắc nghiệm văn hóa", `${SD.quizCulture.length} câu hỏi, trang cuối có đáp án cho giáo viên`],
    ["poster-qr", "qr-code", "Poster mã QR khổ A4", "Dán ở lớp học, nhà văn hóa xóm, điểm du lịch"]];
  const body = `${hero(crumbs, "Học liệu", "Mã QR &amp; học liệu in ấn", "Quét mã để mở trang trên điện thoại. Học liệu in được tạo tự động từ dữ liệu mới nhất của trang web.", R)}
<section class="band tight"><div class="wrap" id="qr-page"><div class="grid g2">
  <div class="card"><h2 style="font-size:24px">${icon("qr-code")} Mã QR</h2>
    <div class="field"><label for="qr-target">Mã QR dẫn tới:</label><select id="qr-target">${targets.map(([p, l]) => `<option value="${p}">${esc(l)}</option>`).join("")}</select></div>
    <div class="qr-box" id="qr-box" style="margin:16px 0"></div><p class="small muted" style="word-break:break-all" id="qr-url">${esc(SD.config.siteUrl)}</p>
    <div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn btn-red" id="qr-dl" download="qr-soong-co.png">${icon("download")} Tải ảnh QR (PNG)</a><button type="button" class="btn btn-line" id="qr-copy">${icon("copy")} Sao chép link</button></div></div>
  <div class="card"><h2 style="font-size:24px">${icon("printer")} Tải học liệu in ấn</h2><p class="small muted">Mở trang in → chọn <b>In</b> hoặc <b>Lưu dưới dạng PDF</b>.</p>
    <div style="display:grid;gap:10px">${docs.map(([d, ic, t, s]) => `<a class="place" href="${R}print.html?doc=${d}" target="_blank" rel="noopener" style="text-decoration:none"><span class="num" style="background:var(--navy)">${icon(ic)}</span><span><strong>${esc(t)}</strong><small>${esc(s)}</small></span></a>`).join("")}</div></div>
</div></div></section>`;
  return { path: "hoc-lieu/", title: "Mã QR & học liệu in cho tiết Giáo dục địa phương", description: "Tạo mã QR tới từng trang và bài hát Soọng Cô; tải tập lời hát 3 cột, từ điển, phiếu trắc nghiệm và poster QR để in cho lớp học.", body, crumbs, scripts: ["data/config.js", "assets/vendor/qrcode/qrcode.js", "assets/js/pages/resources.js"] };
}

function sources(SD) {
  const R = "../";
  const crumbs = [HOME, { label: "Nguồn & kiểm định", path: "nguon/" }];
  const count = (l, st) => l.filter((x) => x.status === st).length;
  const songs = SD.songs, dict = SD.dictionary, places = SD.places;
  const withMedia = songs.filter((s) => s.media || (SD.videos || []).some((v) => v.song === s.id)).length;
  const withSd = songs.filter((s) => SD.util.songLines(s).some((l) => l.sd)).length;
  const sdVerified = songs.filter((s) => { const ls = SD.util.songLines(s); return ls.length && ls.every((l) => l.sd && l.sdStatus !== "suy-luan"); }).length;
  const photos = Object.values(SD.photos || {});
  const rows = [
    ["Bài hát có lời (phiên âm + dịch)", songs.length, songs.filter((s) => s.isNamHoa).length + " bài sưu tầm tại Nam Hòa"],
    ["Bài có bản ghi khớp lời", withMedia, withMedia ? "" : "Chưa có — cần nghệ nhân thu âm"],
    ["Video nhóm dự án tự quay", (SD.teamVideos || []).length, "Phát thẳng trên trang, ở đầu Thư viện video"],
    ["Video Soọng Cô thật (nhúng từ YouTube)", (SD.videos || []).length, "Ghi rõ kênh và vùng; chưa nghe hết từng video"],
    ["Bài có chữ gốc (Hán Nôm Sán Dìu)", withSd, withSd ? (withSd - sdVerified) + " bài là chữ phục dựng, chưa kiểm chứng · " + sdVerified + " bài đã đối chiếu sách chép tay" : "Chưa có — cần số hóa"],
    ["Mục từ điển", dict.length, count(dict, "nguon-cong-bo") + " có nguồn · " + count(dict, "suy-luan") + " suy luận cần xác nhận"],
    ["Câu hỏi văn hóa", SD.quizCulture.length, "Đều có nguồn"],
    ["Điểm bản đồ", places.length, count(places, "minh-hoa") + " điểm vị trí ước lượng"],
    ["Ảnh thật", photos.length, photos.filter((p) => p.own).length + " ảnh / khung hình của nhóm dự án · " + photos.filter((p) => !p.own).length + " ảnh giấy phép tự do"],
    ["Mục tri thức cho trợ lý", SD.knowledge.length, "Đều có nguồn"]
  ];
  const body = `${hero(crumbs, "Minh bạch", "Nguồn tham khảo &amp; trạng thái nội dung", "Trang web chỉ dùng tư liệu đã công bố hoặc do nghệ nhân cung cấp, ảnh – video của nhóm dự án, ảnh có giấy phép tự do và video công khai. Không tự sáng tác lời tiếng Sán Dìu (chữ Hán ở cột chữ gốc là bản phục dựng có gắn nhãn, chờ nghệ nhân kiểm chứng), không dùng ảnh do AI tạo từ đầu; riêng ảnh bìa trang chủ là ảnh chụp đã qua chỉnh sửa.", R)}
<section class="band tight"><div class="wrap" style="max-width:1080px">
  <div class="card"><h2 style="font-size:24px">Tình trạng dữ liệu</h2><div style="overflow-x:auto"><table class="table" id="status-table">${rows.map((r) => `<tr><td>${esc(r[0])}</td><td style="font-weight:800;color:var(--red)">${r[1]}</td><td class="small muted">${esc(r[2])}</td></tr>`).join("")}</table></div></div>
  <div class="card" style="margin-top:18px"><h2 style="font-size:24px">Nhãn trạng thái</h2>${Object.keys(SD.statusLabels).map((k) => `<p>${badge(SD, k)} ${esc(SD.statusLabels[k].hint)}</p>`).join("")}</div>
  <div class="card" style="margin-top:18px"><h2 style="font-size:24px">Danh mục nguồn</h2><ol>${Object.keys(SD.sources).map((id) => { const s = SD.sources[id]; return `<li id="src-${id}" style="margin-bottom:10px"><b>[${id}]</b> ${esc(s.title)}. <i>${esc(s.publisher)}</i>${s.date ? ", " + esc(s.date) : ""}. <a href="${esc(s.url)}" target="_blank" rel="noopener">Xem nguồn ${icon("external-link")}</a></li>`; }).join("")}</ol></div>
  ${photos.length ? `<div class="card" style="margin-top:18px"><h2 style="font-size:24px">Ảnh sử dụng trên trang</h2><table class="table">${Object.entries(SD.photos).map(([k, p]) => `<tr><td><img src="${R}${p.srcSmall || p.src}" alt="" width="96" height="64" loading="lazy" style="width:96px;height:64px;object-fit:cover;border-radius:6px"></td><td>${esc(p.alt)}<br><span class="small muted">${p.own ? "Ảnh: " + esc(p.author) : `${esc(p.author)} · <a href="${esc(p.licenseUrl)}" target="_blank" rel="noopener">${esc(p.license)}</a> · <a href="${esc(p.page)}" target="_blank" rel="noopener">trang gốc</a>`}</span></td></tr>`).join("")}</table></div>` : ""}
  <div class="card" style="margin-top:18px"><h2 style="font-size:24px">Ghi công</h2><p>Trân trọng cảm ơn các nghệ nhân Soọng Cô xã Nam Hòa và các tác giả, cơ quan báo chí đã ghi chép, công bố tư liệu. Bản đồ © những người đóng góp OpenStreetMap. Thư viện: Leaflet (BSD-2), qrcode-generator (MIT), icon Lucide (ISC).</p></div>
</div></section>`;
  return { path: "nguon/", title: "Nguồn tham khảo & trạng thái kiểm định", description: "Danh mục nguồn tư liệu về hát Soọng Cô Nam Hòa, nhãn kiểm định nội dung, giấy phép ảnh và tình trạng dữ liệu của trang web.", body, crumbs };
}

function search(SD) {
  const R = "../";
  const crumbs = [HOME, { label: "Tìm kiếm", path: "tim-kiem/" }];
  const body = `${hero(crumbs, "Tìm kiếm", "Tìm trong trang", "Tìm bài hát, từ điển, nghệ nhân, câu hỏi — gõ có dấu hay không dấu đều được.", R)}
<section class="band tight"><div class="wrap" style="max-width:900px">
  <form class="dict-search" role="search" style="max-width:none" id="search-page"><label class="sr" for="q-page">Từ khóa</label>${icon("search")}<input id="q-page" name="q" type="search" autocomplete="off" placeholder="Ví dụ: giao duyên, khach, Trịnh Ngọc Thông…"></form>
  <div id="search-results" style="margin-top:18px" aria-live="polite"></div></div></section>`;
  return { path: "tim-kiem/", title: "Tìm kiếm", description: "Tìm kiếm trong trang Soọng Cô Nam Hòa.", body, crumbs, noindex: true, scripts: ["assets/js/search-index.js"] };
}

function notFound(SD) {
  const base = new URL(SD.config.siteUrl).pathname;
  const body = `<section class="band"><div class="wrap empty">${LOGO.replace('class="logo-mark"', 'class="logo-mark" style="width:96px;height:96px;margin:0 auto 18px"')}<h1>Không tìm thấy trang</h1>
    <p>Đường dẫn không tồn tại hoặc đã được đổi. Mời bạn về trang chủ hoặc dùng ô tìm kiếm.</p>
    <p style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn btn-red" href="${base}">${icon("house")} Về trang chủ</a><a class="btn btn-line" href="${base}lan-dieu/">Kho làn điệu</a></p></div></section>`;
  return { path: "404/", file: "404.html", base, title: "Không tìm thấy trang", description: "Trang bạn tìm không tồn tại hoặc đã được đổi đường dẫn — về trang chủ Soọng Cô Nam Hòa.", body, noindex: true };
}

export default function misc(SD) { return [contribute(SD), resources(SD), sources(SD), search(SD), notFound(SD)]; }
