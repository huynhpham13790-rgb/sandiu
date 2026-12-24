/* REQ-17, REQ-11 — Kho nghệ nhân. Chỉ ghi thông tin đã công bố (có nguồn). Ảnh chân dung: chỉ đăng khi đã xin được, luôn ghi nguồn (ADR-010).
 * Cấu trúc: docs/contracts/data.md */
window.SD = window.SD || {};
SD.artisans = [
  {
    id: "trinh-ngoc-thong",
    name: "Trịnh Ngọc Thông",
    photo: { src: "assets/img/artisans/trinh-ngoc-thong.webp", credit: "Báo Quân đội nhân dân", source: "S2" },
    born: 1943,
    place: "Xóm Na Quán, xã Nam Hòa",
    role: "Chủ nhiệm CLB Soọng cô xóm Na Quán",
    facts: [
      "Học hát Soọng cô từ năm 14–15 tuổi.",
      "Phó chủ nhiệm CLB Soọng cô xã (2012), Chủ nhiệm từ năm 2016.",
      "Sưu tầm, dịch lại, ghi chép hơn 5.000 bài hát viết bằng chữ Hán cổ."
    ],
    quote: "Không có những phương án bảo tồn cụ thể thì sớm muộn gì làn điệu này cũng mai một.",
    songs: ["ca-ngoi-viet-nam"],
    source: ["S2"],
    status: "nguon-cong-bo"
  },
  {
    id: "mieu-thi-nguyet",
    name: "Miêu Thị Nguyệt",
    photo: { src: "assets/img/artisans/mieu-thi-nguyet.webp", credit: "Báo Quân đội nhân dân", source: "S2" },
    born: 1942,
    place: "Xóm Na Quán, xã Nam Hòa",
    role: "Chủ nhiệm CLB Soọng cô xã Nam Hòa (2012–2016)",
    facts: [
      "Người đặt nền móng cho hoạt động hát Soọng cô ở Nam Hòa.",
      "Từng là Chủ tịch UBND xã Nam Hòa (1968–1970).",
      "Sau Đại hội đại biểu toàn quốc các dân tộc thiểu số (5/2010), bắt tay sưu tầm, sao chép các bài Soọng cô."
    ],
    songs: [],
    source: ["S2"],
    status: "nguon-cong-bo"
  },
  {
    id: "vi-thi-tranh",
    name: "Vi Thị Tranh",
    photo: { src: "assets/img/artisans/vi-thi-tranh.webp", credit: "Nhóm dự án sưu tầm" },
    place: "Xóm Chí Son, xã Nam Hòa",
    role: "Nghệ nhân truyền dạy",
    facts: [
      "Mở lớp truyền dạy hát Soọng cô cho các cháu trong xóm.",
      "Cùng các nghệ nhân dịch một số bài Soọng cô cổ ra tiếng phổ thông để các cháu hiểu."
    ],
    quote: "Tôi cố gắng mở lớp truyền dạy cho các cháu để các cháu hiểu bài hát, hiểu lời ăn tiếng nói của dân tộc mình.",
    songs: [],
    source: ["S1"],
    status: "nguon-cong-bo"
  },
  {
    id: "hoang-van-phuc",
    name: "Hoàng Văn Phúc",
    photo: { src: "assets/img/artisans/hoang-van-phuc.webp", credit: "Nhóm dự án sưu tầm" },
    place: "Xã Nam Hòa",
    role: "Chủ nhiệm CLB hát Soọng cô xã Nam Hòa (theo bài năm 2023)",
    facts: [
      "Được Cổng thông tin xã giới thiệu là Chủ nhiệm CLB hát Soọng cô xã (08/2023).",
      "Tình trạng CLB xã hiện chưa thống nhất giữa các nguồn (2023 và 2025) — cần xác minh."
    ],
    quote: "Đặc điểm các bài hát dân ca của dân tộc Sán Dìu thường có 4 câu 7 chữ.",
    songs: [],
    source: ["S1"],
    status: "nguon-cong-bo"
  }
];
