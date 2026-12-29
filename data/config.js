/* Cấu hình chung — giáo viên chỉ cần sửa file này. Xem docs/content-guide.md */
window.SD = window.SD || {};
SD.config = {
  /* Tên web: hiện ở thẻ trình duyệt, Google, khi chia sẻ link */
  siteName: "Văn hóa hát Soọng Cô",
  /* Chữ cạnh logo (góc trái trên cùng, menu, chân trang) và dòng nhỏ bên dưới */
  brandName: "Âm vang Soọng Cô",
  tagline: "Nền tảng số bảo tồn, trao truyền và lan tỏa dân ca Sán Dìu Nam Hòa",
  /* Địa chỉ web công khai — dùng để tạo mã QR (REQ-09). */
  siteUrl: "https://vanhoasoongco.github.io/",
  /* REQ-08: link Google Form. Dạng https://docs.google.com/forms/d/e/.../viewform → nhúng vào trang;
   * dạng https://forms.gle/... → nút mở thẻ mới (bắt buộc dùng khi form có câu "Tải tệp lên", vì Google đòi đăng nhập
   * và chặn nhúng). Để "" nếu chưa có. */
  googleFormUrl: "https://forms.gle/R5dkLZPhjSLn79c79",
  /* REQ-08: nhóm Zalo cộng đồng. link: địa chỉ nằm trong mã QR của nhóm; qrImage: ảnh mã QR. Đổi mã trong Zalo thì phải thay cả hai.
   * Để link: "" thì web ẩn hết phần nhóm Zalo. */
  zalo: { name: "CLB Âm vang Soọng Cô", link: "https://zaloapp.com/qr/g/bqoexwcvzseedvrxddbw?src=qr", qrImage: "assets/img/zalo/qr.webp" },
  /* REQ-18: nơi lưu bài viết (Firebase). Hai mã này là mã nhận dạng công khai, không phải mật khẩu (ADR-009).
   * Không đổi sang gói trả phí Blaze. Để "" thì mục Bài viết hiện "đang được chuẩn bị". */
  firebase: { apiKey: "AIzaSyDec17YP-WvTd3dDmJ3wR_hbfPjMcqvsOo", projectId: "vanhoasoongco" },
  /* REQ-19, ADR-011: nghe thử rồi nạp tiền để mở khóa. enabled: false → mọi thứ lại xem miễn phí.
   * trialSeconds: số giây nghe/xem thử; freeWords: số từ điển xem miễn phí; freeLines: số câu đầu mỗi bài hát xem miễn phí;
   * qrImage: ảnh mã QR nhận tiền (chủ dự án yêu cầu dùng ảnh này); "" → chỉ dùng số tài khoản admin nhập; packs: gói nạp [nghìn đồng, số bài] —
   * đổi gói phải sửa cả firebase/firestore.rules. Admin nhập số tài khoản ở quan-tri/ thì mã có sẵn số tiền, nội dung sẽ thay cho ảnh. */
  pay: { enabled: true, trialSeconds: 15, freeWords: 10, freeLines: 2, qrImage: "assets/img/nap-tien/qr.webp", packs: [[10, 2], [20, 5]] },
  /* REQ-22, ADR-015: dải "lượt truy cập, lượt tải về" ở trang chủ và chân trang (tính từ start, mỗi hôm tăng ngẫu nhiên trong [min, max]).
   * Đặt enabled: false để ẩn. */
  demoStats: {
    enabled: true,
    visits: { start: 1000, from: "2026-12-29", min: 3, max: 5, seed: 11 },
    downloads: { start: 1000, from: "2026-12-29", min: 3, max: 5, seed: 29 }
  },
  /* Tên nhóm/trường thực hiện (hiện ở chân trang và học liệu in). Để "" nếu chưa muốn hiện. */
  author: "",
  /* Thời lượng mặc định mỗi câu (giây) khi CHƯA có bản ghi — chế độ chạy lời theo nhịp (REQ-03). */
  secondsPerLine: 5
};
