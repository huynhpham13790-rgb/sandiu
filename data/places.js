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
  { id: "xom-chi-son", name: "Xóm Chí Son — nghệ nhân Vi Thị Chanh truyền dạy", type: "truyen-day",
    lat: 21.6035, lng: 105.9060, status: "minh-hoa", source: "S1",
    desc: "Nghệ nhân Vi Thị Chanh mở lớp truyền dạy cho các cháu, dịch một số bài hát cổ ra tiếng phổ thông để các cháu hiểu.",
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
SD.journey = ["bao-tang", "trung-tam-xa", "xom-bo-suoi", "xom-chi-son", "xom-na-quan"];

/* Loại điểm chưa có dữ liệu → hiện lời mời đóng góp */
SD.placeGaps = [
  { type: "che", text: "Theo Báo Thái Nguyên (11/2023), xã Nam Hòa có 183 ha chè, dự kiến 18,6 ha đạt chuẩn VietGAP cuối năm 2023. Chưa có tọa độ đồi chè cụ thể — mời bà con, nhà trường gửi tên đồi chè và vị trí ở mục Đóng góp.", source: "S12" },
  { type: "nha-van-hoa", text: "Chưa có tọa độ nhà văn hóa các xóm. Mời bổ sung để hoàn thiện hành trình." }
];
