/* REQ-06, REQ-11 — Điểm trên bản đồ "Hành trình Soọng Cô & Vùng chè Nam Hòa".
 * status "minh-hoa" = tọa độ GIỮ CHỖ (chưa phải vị trí thật) → bản đồ vẽ ghim nét đứt + cảnh báo.
 * Cách lấy tọa độ thật: mở Google Maps, nhấn giữ vào vị trí → sao chép 2 số (vĩ độ, kinh độ). Xem docs/content-guide.md.
 * Chỉ ghim ở cấp XÓM / địa điểm công cộng — không ghim nhà riêng của nghệ nhân (quyền riêng tư). */
window.SD = window.SD || {};

SD.placeTypes = [
  { id: "clb", name: "CLB hát Soọng cô", color: "#b23a2b" },
  { id: "truyen-day", name: "Nghệ nhân & truyền dạy", color: "#7a4fb5" },
  { id: "nha-van-hoa", name: "Nhà văn hóa xóm", color: "#2b5797" },
  { id: "che", name: "Nương chè tiêu biểu", color: "#2e7d4f" },
  { id: "tham-quan", name: "Tham quan – tư liệu", color: "#b07a12" }
];

SD.mapCenter = { lat: 21.6117, lng: 105.9173, zoom: 13 };

/* Nền bản đồ dự phòng lưu ngay trong web (vẽ từ dữ liệu OpenStreetMap bằng scripts/make-basemap.py):
 * luôn nằm dưới, nên bản đồ không bao giờ bị xám kể cả khi mạng chặn máy chủ ảnh nền. bounds = [[nam, tây], [bắc, đông]] */
SD.basemap = { src: "assets/img/map/nen-ban-do.webp", bounds: [[21.53, 105.78], [21.69, 106.00]] };

SD.places = [
  { id: "trung-tam-xa", name: "Xã Nam Hòa (khu vực trung tâm)", type: "tham-quan",
    lat: 21.6116959, lng: 105.9173142, status: "nguon-cong-bo", source: "S9",
    desc: "Điểm trung tâm vùng ranh giới hành chính xã Nam Hòa trên OpenStreetMap (không phải vị trí trụ sở UBND). Xã Nam Hòa mới gồm địa bàn xã Nam Hòa và xã Cây Thị cũ (từ 01/7/2025).",
    songs: [] },
  { id: "xom-na-quan", name: "Xóm Na Quán — CLB Soọng cô xóm", type: "clb",
    lat: 21.6215, lng: 105.9305, status: "minh-hoa", source: "S2",
    desc: "Nơi sinh hoạt của Câu lạc bộ Soọng cô xóm Na Quán do nghệ nhân Trịnh Ngọc Thông làm Chủ nhiệm; người Sán Dìu chiếm hơn 90% dân số xóm. Nơi sinh sống của hai nghệ nhân Trịnh Ngọc Thông và Miêu Thị Nguyệt.",
    songs: ["ca-ngoi-viet-nam"] },
  { id: "xom-bo-suoi", name: "Xóm Bờ Suối — lớp truyền dạy 2023", type: "truyen-day",
    lat: 21.6150, lng: 105.8990, status: "minh-hoa", source: "S3",
    desc: "Nơi khai giảng lớp truyền dạy, thực hành hát Soọng Cô (22–29/8/2023) với 35 học viên người Sán Dìu, do 2 nghệ nhân địa phương giảng dạy.",
    songs: [] },
  { id: "xom-chi-son", name: "Xóm Chí Son — nghệ nhân Vi Thị Tranh truyền dạy", type: "truyen-day",
    lat: 21.6035, lng: 105.9060, status: "minh-hoa", source: "S1",
    desc: "Nghệ nhân Vi Thị Tranh mở lớp truyền dạy cho các cháu, dịch một số bài hát cổ ra tiếng phổ thông để các cháu hiểu.",
    songs: [] },
  { id: "dinh-dong-choc", name: "Đình làng Đồng Chốc — tham quan 360°", type: "tham-quan",
    lat: 21.6159, lng: 105.9249, status: "minh-hoa", source: "S13",
    photo: "dinh-wide", tour: "dinh-dong-choc",
    desc: "Đình có từ thế kỷ 18, trước kia tên là Khuân Phú; thờ thành hoàng làng và các bậc tiền bối có công khai phá, xây dựng, bảo vệ làng xóm. Ghim đặt theo nhà văn hóa xóm Đồng Chốc, chưa phải đúng vị trí đình.",
    songs: [] },
  { id: "bao-tang", name: "Bảo tàng Văn hóa các dân tộc Việt Nam", type: "tham-quan",
    lat: 21.5972260, lng: 105.8386288, status: "nguon-cong-bo", source: "S9",
    photo: "museum",
    desc: "Số 1 đường Đội Cấn, TP Thái Nguyên. Bảo tàng phối hợp tổ chức chương trình phục hồi, bảo tồn hát Soọng cô cho 43 học viên ở Nam Hòa và trao tặng 30 bộ trang phục truyền thống Sán Dìu (theo S4).",
    songs: [] },
  { id: "clb-tam-thai", name: "CLB hát Soọng cô Tam Thái (Hóa Thượng cũ, nay xã Đồng Hỷ)", type: "clb",
    lat: 21.6325997, lng: 105.8495483, status: "nguon-cong-bo", source: "S11",
    desc: "Thành lập năm 2011 — câu lạc bộ hát Soọng cô đầu tiên của đồng bào Sán Dìu tỉnh Thái Nguyên; Nghệ nhân Ưu tú Diệp Minh Tài là một trong những người có công khôi phục (theo S11). Ghim đặt tại điểm tổ dân phố Tam Thái trên OpenStreetMap, không phải địa chỉ nơi sinh hoạt.",
    songs: [] }
];

/* Thứ tự gợi ý cho "Hành trình trải nghiệm" (vẽ đường nét đứt nối các điểm) */
SD.journey = ["bao-tang", "trung-tam-xa", "xom-bo-suoi", "xom-chi-son", "dinh-dong-choc", "xom-na-quan"];

/* REQ-21, ADR-014 — Tham quan 360°. Khóa = id của điểm trên bản đồ (điểm đó ghi tour: "<khóa>").
 * scenes: ảnh toàn cảnh 2:1 trong assets/img/360/<id>.webp (4096px), <id>-8k.webp (8192px), <id>-nho.webp (ảnh nhỏ).
 * home = góc nhìn lúc mới vào [ngang, dọc]; points = nút đi sang cảnh khác: yaw/pitch (độ, 0 = giữa ảnh, phải/lên là dương), to = id cảnh. */
SD.tours = {
  "dinh-dong-choc": {
    title: "Đình làng Đồng Chốc",
    author: "Nhóm dự án Soọng Cô Nam Hòa",
    source: "S13",
    poster: "assets/img/360/bia.webp",
    intro: [
      "Đình làng Đồng Chốc ở xã Nam Hòa thờ thành hoàng làng và các bậc tiền bối có công khai phá, xây dựng, bảo vệ làng xóm. Đình có từ thế kỷ 18, trước kia tên là Khuân Phú.",
      "Đình dựng theo kiểu đình chùa: mái lợp ngói vảy, khung gỗ xoan, ba gian hai chái, tường gạch nung đỏ, nền lát gạch men.",
      "Khoảng năm 1950, đình từng là nơi huấn luyện, bồi dưỡng kiến thức chuyên môn cho cán bộ xã và huyện Đồng Hỷ. Ngày nay đây là nơi giáo dục truyền thống cho thế hệ trẻ."
    ],
    video: { id: "gioi-thieu-dinh-dong-choc", title: "Giới thiệu đình làng Đồng Chốc", src: "media/video/gioi-thieu-dinh-dong-choc.mp4", poster: "media/video/gioi-thieu-dinh-dong-choc.webp",
      w: 854, h: 480, seconds: 50, date: "2026-12-28", author: "Nhóm dự án Soọng Cô Nam Hòa", content: "Video có lời thuyết minh về lịch sử, kiến trúc đình làng Đồng Chốc, xã Nam Hòa." },
    /* Giọng thuyết minh lấy từ tiếng của video trên; lines = [giây bắt đầu, lời] hiện chạy theo giọng đọc */
    voice: { src: "media/thuyet-minh-dinh-dong-choc.mp3", seconds: 50, lines: [
      [0, "Đình làng Đồng Chốc tại xã Nam Hòa, huyện Đồng Hỷ, tỉnh Thái Nguyên."],
      [4.3, "Đây là nơi thờ thành hoàng làng và các bậc tiền bối,"],
      [7.9, "những người có công khai phá, xây dựng và bảo vệ làng xóm, non sông, quê hương, đất nước."],
      [13.6, "Đây còn là nơi tổ chức huấn luyện, bồi dưỡng kiến thức chuyên môn"],
      [17.2, "cho đội ngũ cán bộ xã, huyện Đồng Hỷ vào những năm 1950."],
      [23.1, "Đình làng Đồng Chốc được xây dựng từ thế kỷ 18, trước kia có tên gọi là Khuân Phú."],
      [28.7, "Ngôi đình được xây dựng theo kiến trúc đình chùa, mái lợp ngói vảy, kết cấu bằng gỗ xoan,"],
      [34.8, "được chia làm ba gian, hai chái, tường xây bằng gạch nung đỏ, nền lát gạch men."],
      [40.8, "Đình làng Đồng Chốc là nơi giáo dục truyền thống cho thế hệ trẻ"],
      [44.5, "tiếp tục học tập, phấn đấu, xây dựng quê hương, đất nước ngày càng giàu mạnh, văn minh."]
    ] },
    scenes: [
      { id: "cong", name: "Cổng đình", home: [62, 6], points: [{ yaw: 87.8, pitch: -8.1, to: "san", label: "Vào sân đình" }] },
      { id: "san", name: "Sân đình", home: [118, 4], points: [
        { yaw: -143, pitch: -6.8, to: "cong", label: "Về cổng" },
        { yaw: 126.6, pitch: -4.3, to: "trong-dinh", label: "Vào trong đình" },
        { yaw: 53.6, pitch: -7.3, to: "gian-ben", label: "Sang gian bên" }] },
      { id: "trong-dinh", name: "Trong đình", home: [0, 6], points: [{ yaw: 178.6, pitch: -14.2, to: "san", label: "Ra ngoài" }] },
      { id: "gian-ben", name: "Gian thờ bên", home: [0, 4], points: [{ yaw: 178.2, pitch: -19.1, to: "san", label: "Ra ngoài" }] }
    ]
  }
};

/* Loại điểm chưa có dữ liệu → hiện lời mời đóng góp */
SD.placeGaps = [
  { type: "che", text: "Theo Báo Thái Nguyên (11/2023), xã Nam Hòa có 183 ha chè, dự kiến 18,6 ha đạt chuẩn VietGAP cuối năm 2023. Chưa có tọa độ đồi chè cụ thể — mời bà con, nhà trường gửi tên đồi chè và vị trí ở mục Đóng góp.", source: "S12" },
  { type: "nha-van-hoa", text: "Chưa có tọa độ nhà văn hóa các xóm. Mời bổ sung để hoàn thiện hành trình." }
];
