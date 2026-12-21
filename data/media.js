/* REQ-16 — Hình ảnh & bản ghi thật (ADR-005).
 * SD.photos: ảnh có giấy phép tự do, đã nén WebP trong assets/img/photos/ — BẮT BUỘC ghi tác giả, giấy phép, trang gốc.
 * SD.videos: video công khai trên YouTube — chỉ NHÚNG (youtube-nocookie), không tải về.
 *   start/end: đoạn hát rõ nhất (giây); verified=false nghĩa là mốc chưa được người kiểm tra nghe lại.
 *   song: id bài trong data/songs.js nếu lời trong video trùng lời bài đó (khi đó có thể đồng bộ lời 3 cột).
 * Cấu trúc: docs/contracts/data.md */
window.SD = window.SD || {};
/* Ảnh tải từ Wikimedia Commons ngày 21/12/2026 (bản thu nhỏ 1920px), đã thu nhỏ và chuyển WebP, bỏ dữ liệu EXIF/GPS.
 * Chưa có ảnh tự do nào chụp người Sán Dìu hát Soọng Cô ở Nam Hòa — ảnh đồi chè là ảnh vùng chè Thái Nguyên, KHÔNG phải Nam Hòa
 * (chú thích ghi rõ nơi chụp). Ảnh thật của nghệ nhân chỉ dùng khi có sự đồng ý (xem docs/content-status.md). */
SD.photos = {
  "hero": {
   "src": "assets/img/photos/doi-che-vo-tranh.webp",
   "srcSmall": "assets/img/photos/doi-che-vo-tranh-800.webp",
   "w": 1600,
   "h": 900,
   "alt": "Đồi chè xếp tầng ở xã Vô Tranh, Thái Nguyên, có người đang hái chè",
   "caption": "Đồi chè Vô Tranh, Thái Nguyên",
   "author": "Bacthai20",
   "license": "CC0",
   "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
   "page": "https://commons.wikimedia.org/wiki/File:Tea_hill_in_Thai_Nguyen.jpg"
  },
  "tea": {
   "src": "assets/img/photos/che-khe-mo.webp",
   "srcSmall": "assets/img/photos/che-khe-mo-800.webp",
   "w": 1600,
   "h": 935,
   "alt": "Nương chè bên đường ở Văn Hán (Khe Mo cũ), Thái Nguyên",
   "caption": "Nương chè Văn Hán (Khe Mo cũ), Thái Nguyên",
   "author": "Bacthai20",
   "license": "CC0",
   "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
   "page": "https://commons.wikimedia.org/wiki/File:Tea_plantation_Khe_Mo.jpg"
  },
  "tea-2": {
   "src": "assets/img/photos/nuong-che-vo-tranh.webp",
   "srcSmall": "assets/img/photos/nuong-che-vo-tranh-800.webp",
   "w": 1600,
   "h": 900,
   "alt": "Nương chè và hàng cau ở xã Vô Tranh, Thái Nguyên",
   "caption": "Nương chè Vô Tranh, Thái Nguyên",
   "author": "Bacthai20",
   "license": "CC0",
   "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
   "page": "https://commons.wikimedia.org/wiki/File:Tea_plantation_Vo_Tranh.jpg"
  },
  "landscape": {
   "src": "assets/img/photos/nui-voi-dong-hy.webp",
   "srcSmall": "assets/img/photos/nui-voi-dong-hy-800.webp",
   "w": 1600,
   "h": 1200,
   "alt": "Núi Voi và cánh đồng lúa ở Đồng Hỷ, Thái Nguyên",
   "caption": "Núi Voi, Đồng Hỷ, Thái Nguyên",
   "author": "Lê Nguyễn Quỳnh Như",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "page": "https://commons.wikimedia.org/wiki/File:Nui_Voi,_Dong_Hy,_Thai_Nguyen.jpg"
  },
  "museum": {
   "src": "assets/img/photos/bao-tang-vhdt.webp",
   "srcSmall": "assets/img/photos/bao-tang-vhdt-800.webp",
   "w": 1600,
   "h": 901,
   "alt": "Mặt tiền Bảo tàng Văn hóa các dân tộc Việt Nam ở thành phố Thái Nguyên",
   "caption": "Bảo tàng Văn hóa các dân tộc Việt Nam, Thái Nguyên",
   "author": "Tycho (shansov.net)",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
   "page": "https://commons.wikimedia.org/wiki/File:B%E1%BA%A3o_t%C3%A0ng_V%C4%83n_h%C3%B3a_c%C3%A1c_D%C3%A2n_t%E1%BB%99c_Vi%E1%BB%87t_Nam.jpg"
  },
  "culture": {
   "src": "assets/img/photos/am-thuc-san-diu.webp",
   "srcSmall": "assets/img/photos/am-thuc-san-diu-800.webp",
   "w": 1600,
   "h": 1446,
   "alt": "Món bánh gói lá truyền thống của người Sán Dìu ở Thái Nguyên",
   "caption": "Ẩm thực truyền thống của người Sán Dìu, Thái Nguyên",
   "author": "Hoàng Lương",
   "license": "CC0",
   "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
   "page": "https://commons.wikimedia.org/wiki/File:San_Diu_cuisine.jpg"
  },
  "artifact": {
   "src": "assets/img/photos/gio-ca-san-diu.webp",
   "srcSmall": "assets/img/photos/gio-ca-san-diu-800.webp",
   "w": 1600,
   "h": 1256,
   "alt": "Giỏ đựng cá đan tre của người Sán Dìu, hiện vật Bảo tàng Dân tộc học Việt Nam",
   "caption": "Giỏ cá của người Sán Dìu — Bảo tàng Dân tộc học Việt Nam (Hà Nội)",
   "author": "Daderot",
   "license": "CC0",
   "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
   "page": "https://commons.wikimedia.org/wiki/File:Fish_basket,_San_Diu_-_Vietnam_Museum_of_Ethnology_-_Hanoi,_Vietnam_-_DSC02982.JPG"
  }
};
/* Danh sách do nhóm thực hiện tìm và kiểm tra ngày 21/12/2026: mọi ID đều nhúng được (oEmbed trả 200).
 * Đã xem khung hình ở 25/50/75% thời lượng của mỗi video (ảnh thu nhỏ tự động của YouTube) để loại video không có người biểu diễn;
 * CHƯA nghe hết từng video. Mô tả ghi "(theo tiêu đề)" là lấy từ tiêu đề/mô tả của kênh. Chưa đối chiếu lời với data/songs.js (song chưa gán). */
SD.videos = [
  {
   "id": "SzFw93dnMBU",
   "title": "Điệu hát Soọng Cô của người Sán Dìu xã Nam Hoà, huyện Đồng Hỷ",
   "channel": "Dũng Nguyễn Quốc",
   "published": "2022-11-11",
   "duration": "2:51",
   "region": "Nam Hòa, Thái Nguyên",
   "content": "Video ngắn về điệu hát Soọng Cô ở xã Nam Hòa (theo tiêu đề).",
   "start": 0,
   "verified": false,
   "featured": true
  },
  {
   "id": "JzuClFwkHrU",
   "title": "Hát Soọng Cô xóm Bờ Suối – Nam Hòa",
   "channel": "Hong Ngo",
   "published": "2022-11-10",
   "duration": "2:38",
   "region": "Nam Hòa, Thái Nguyên (xóm Bờ Suối)",
   "performers": "Bà con xóm Bờ Suối",
   "content": "Nhóm phụ nữ xóm Bờ Suối mặc trang phục Sán Dìu đứng thành hàng biểu diễn (ghi hình mộc).",
   "start": 0,
   "verified": false,
   "featured": true
  },
  {
   "id": "bsxCNEECl0A",
   "title": "Hát Soọng Cô xóm Bờ Suối – Nam Hòa (đoạn 2)",
   "channel": "Hong Ngo",
   "published": "2022-11-10",
   "duration": "1:17",
   "region": "Nam Hòa, Thái Nguyên (xóm Bờ Suối)",
   "performers": "Bà con xóm Bờ Suối",
   "content": "Đoạn ghi hình ngắn khác của cùng nhóm phụ nữ xóm Bờ Suối.",
   "start": 0,
   "verified": false
  },
  {
   "id": "DVvBheE_3dI",
   "title": "Người Sán Dìu xóm Bờ Suối – Nam Hòa",
   "channel": "Hong Ngo",
   "published": "2022-11-10",
   "duration": "2:14",
   "region": "Nam Hòa, Thái Nguyên (xóm Bờ Suối)",
   "performers": "Bà con xóm Bờ Suối",
   "content": "Nhóm phụ nữ xóm Bờ Suối đứng thành hàng biểu diễn (theo tiêu đề kênh).",
   "start": 0,
   "verified": false
  },
  {
   "id": "U30dji4nHjM",
   "title": "Hát Soọng Cô dân tộc Sán Dìu – nghệ nhân Trịnh Ngọc Thông",
   "channel": "Nói Tiếng Dân Tộc Sán Dìu – THPT Trại Cau",
   "published": "2022-12-02",
   "duration": "18:14",
   "region": "Nam Hòa, Thái Nguyên (xóm Na Quán)",
   "performers": "Nghệ nhân Trịnh Ngọc Thông, CLB Soọng Cô xóm Na Quán",
   "content": "Giao lưu với nghệ nhân Trịnh Ngọc Thông — chủ nhiệm CLB Soọng Cô xóm Na Quán. Theo phụ đề tự động của YouTube: ông hát bài ca ngợi Tam Đảo từ khoảng 2:06, ca ngợi cán bộ khoảng 3:30 (video mở từ 2:06).",
   "start": 126,
   "verified": false,
   "featured": true
  },
  {
   "id": "EDmqjCMnu94",
   "title": "Câu lạc bộ Soọng Cô xóm Chí Son – Nam Hòa – Đồng Hỷ",
   "channel": "Hung Hoang",
   "published": "2018-02-02",
   "duration": "19:45",
   "region": "Nam Hòa, Thái Nguyên (xóm Chí Son)",
   "performers": "CLB Soọng Cô xóm Chí Son",
   "content": "Ghi hình buổi sinh hoạt của câu lạc bộ xóm Chí Son năm 2018 (theo tiêu đề).",
   "start": 0,
   "verified": false
  },
  {
   "id": "NpvVc1-fSYM",
   "title": "Soọng Cô xóm Chí Son (phần 3)",
   "channel": "Hung Hoang",
   "published": "2018-02-02",
   "duration": "22:48",
   "region": "Nam Hòa, Thái Nguyên (xóm Chí Son)",
   "performers": "CLB Soọng Cô xóm Chí Son",
   "content": "Phần 3 buổi sinh hoạt câu lạc bộ xóm Chí Son (theo tiêu đề).",
   "start": 0,
   "verified": false
  },
  {
   "id": "pEY45WttygE",
   "title": "Lưu giữ hát Soọng Cô của người Sán Dìu",
   "channel": "Báo và Phát thanh Truyền hình Thái Nguyên",
   "published": "2025-11-07",
   "duration": "2:24",
   "region": "Đồng Hỷ, Thái Nguyên",
   "content": "Bản tin của Đài Thái Nguyên về việc lưu giữ hát Soọng Cô (theo tiêu đề).",
   "start": 0,
   "verified": false
  },
  {
   "id": "N2GyVb7_ZG4",
   "title": "Độc đáo làn điệu Soọng Cô của đồng bào Sán Dìu (Thainguyen Corner 2016)",
   "channel": "Truyền hình Thái Nguyên TNTV",
   "published": "2016-04-26",
   "duration": "9:27",
   "region": "Đồng Hỷ, Thái Nguyên (xã Hóa Thượng)",
   "performers": "CLB xóm Tam Thái, xã Hóa Thượng",
   "content": "Phóng sự Thainguyen Corner 2016 về làn điệu Soọng Cô (theo tiêu đề).",
   "start": 0,
   "verified": false
  },
  {
   "id": "3i9ZAZzVvqY",
   "title": "Âm sắc Soọng Cô – Bản sắc người Sán Dìu ở Trại Cau",
   "channel": "Báo và Phát thanh Truyền hình Thái Nguyên",
   "published": "2025-12-24",
   "duration": "10:25",
   "region": "Đồng Hỷ, Thái Nguyên (Trại Cau)",
   "content": "Phóng sự của Đài Thái Nguyên về Soọng Cô ở Trại Cau (theo tiêu đề).",
   "start": 0,
   "verified": false
  },
  {
   "id": "1TUTLE7yvO4",
   "title": "‘Giữ lửa’ Soọng Cô – Hồn dân ca giữa núi rừng Thái Nguyên (Sắc màu Việt Nam)",
   "channel": "Ấn tượng VTV",
   "published": "2025-10-28",
   "duration": "15:33",
   "region": "Thái Nguyên",
   "performers": "Nghệ nhân Diệp Minh Tài",
   "content": "Phóng sự VTV (Sắc màu Việt Nam) về nghệ nhân Diệp Minh Tài (theo mô tả của kênh).",
   "start": 0,
   "verified": false
  },
  {
   "id": "SwtM-HipIps",
   "title": "Soọng Cô Sán Dìu: Mời nước",
   "channel": "HỌC TIẾNG SÁN DÌU",
   "published": "2020-09-21",
   "duration": "2:27",
   "region": "Sơn Dương, Tuyên Quang",
   "performers": "Ông Hoàng Lục Thái",
   "content": "Ông Hoàng Lục Thái hát bài mời nước (theo tiêu đề).",
   "start": 0,
   "verified": false
  },
  {
   "id": "WqLybA4wDEo",
   "title": "Hát Soọng Cô của người Sán Dìu tỉnh Quảng Ninh",
   "channel": "Di Sản Văn Hoá Phi Vật Thể tỉnh Quảng Ninh",
   "published": "2025-07-18",
   "duration": "21:30",
   "region": "Quảng Ninh",
   "content": "Phim tư liệu của kênh Di sản văn hóa phi vật thể tỉnh Quảng Ninh.",
   "start": 0,
   "verified": false
  },
  {
   "id": "oc6_DOmX35U",
   "title": "Về Đạo Trù nghe câu hát Soọng Cô",
   "channel": "Phát thanh Phú Thọ",
   "published": "2022-03-22",
   "duration": "11:43",
   "region": "Đạo Trù, Tam Đảo (nay thuộc Phú Thọ)",
   "performers": "CLB Đạo Trù",
   "content": "Phóng sự về câu hát Soọng Cô ở Đạo Trù (theo tiêu đề).",
   "start": 0,
   "verified": false
  },
  {
   "id": "r-rW3Yfif78",
   "title": "Tìm về câu hát Soọng Cô – CLB Dân ca Sán Dìu xã Giáp Sơn, Lục Ngạn",
   "channel": "Good life",
   "published": "2020-02-27",
   "duration": "28:40",
   "region": "Lục Ngạn, Bắc Giang (nay thuộc Bắc Ninh)",
   "performers": "CLB Dân ca Sán Dìu xã Giáp Sơn",
   "content": "Phim về câu lạc bộ dân ca Sán Dìu xã Giáp Sơn, Lục Ngạn (theo tiêu đề).",
   "start": 0,
   "verified": false
  }
];
