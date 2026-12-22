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
  /* REQ-08: dán link Google Form (dạng https://docs.google.com/forms/d/e/.../viewform). Để "" nếu chưa có. */
  googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfIuOJ0cKvA7LbkzIIT4D70gFqDMtAPHAG2o0a_aSZTXYuyCQ/viewform",
  /* REQ-18: nơi lưu bài viết (Firebase). Hai mã này là mã nhận dạng công khai, không phải mật khẩu (ADR-009).
   * Không đổi sang gói trả phí Blaze. Để "" thì mục Bài viết hiện "đang được chuẩn bị". */
  firebase: { apiKey: "AIzaSyDec17YP-WvTd3dDmJ3wR_hbfPjMcqvsOo", projectId: "vanhoasoongco" },
  /* Tên nhóm/trường thực hiện (hiện ở chân trang và học liệu in). Để "" nếu chưa muốn hiện. */
  author: "",
  /* Thời lượng mặc định mỗi câu (giây) khi CHƯA có bản ghi — chế độ chạy lời theo nhịp (REQ-03). */
  secondsPerLine: 5
};
