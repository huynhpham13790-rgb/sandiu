/* REQ-04, REQ-11 — Từ điển mini Sán Dìu – Việt.
 * word: từ viết theo chữ quốc ngữ như nguồn ghi; variants: cách viết khác gặp trong lời hát;
 * mean: nghĩa tiếng Việt; group: nhóm; note: ghi chú; source + status (ADR-003).
 * Mục "suy-luan" là nghĩa suy ra từ đối chiếu câu phiên âm ↔ câu dịch trong các bài ở data/songs.js — CẦN NGHỆ NHÂN XÁC NHẬN.
 * Ví dụ trong bài hát được trang Từ điển tự tìm (không cần nhập tay). */
window.SD = window.SD || {};

SD.dictGroups = [
  { id: "hat", name: "Tên gọi & lối hát" },
  { id: "dem-hat", name: "Chặng hát đêm giao duyên" },
  { id: "doi-song", name: "Trang phục & đời sống" },
  { id: "loi-hat", name: "Từ trong lời hát" }
];

SD.dictionary = [
  /* — Tên gọi & lối hát (có nguồn công bố) — */
  { word: "soọng", variants: ["sọng"], mean: "hát", group: "hat",
    note: "Trong lời hát ở các nguồn còn được ghi là \"sọng\".", source: "S1", status: "nguon-cong-bo" },
  { word: "cô", mean: "ca", group: "hat", source: "S1", status: "nguon-cong-bo" },
  { word: "soọng cô", mean: "hát ca — lối hát đối đáp, giao duyên nam nữ của người Sán Dìu",
    note: "Đọc theo âm Hán nghĩa là \"xướng ca\" (theo S6).", group: "hat", source: "S1", status: "nguon-cong-bo" },
  { word: "hị soon soọng cô", mean: "hát giao duyên gắn với đời sống sinh hoạt, lao động sản xuất",
    note: "Hát trong nhà phải theo trình tự; hát ngoài trời có thể ứng tác.", group: "hat", source: "S6", status: "nguon-cong-bo" },
  { word: "sênh ca chíu cô", mean: "hát đối đáp trong lễ hội, lễ cưới (theo bài bản, giai điệu bắt buộc)",
    group: "hat", source: "S6", status: "nguon-cong-bo" },
  { word: "trụ soọng cô", mean: "hát khi lao động sản xuất — ca ngợi sự cần cù, phê phán thói lười biếng",
    group: "hat", source: "S4", status: "nguon-cong-bo" },
  { word: "tạo nén cô", mean: "hát trong dịp Tết", group: "hat", source: "S4", status: "nguon-cong-bo" },
  { word: "hị son cô", mean: "hát khi đi chơi làng", group: "hat", source: "S4", status: "nguon-cong-bo" },
  { word: "ếnh slảy cô", mean: "hát ru con ngủ", group: "hat", source: "S4", status: "nguon-cong-bo" },

  /* — Các chặng của một đêm hát giao duyên (S5) — */
  { word: "pát cô thói", mean: "hát mở đầu", group: "dem-hat", order: 1, source: "S5", status: "nguon-cong-bo" },
  { word: "soi cô", mean: "hát mời gọi cùng hát", group: "dem-hat", order: 2, source: "S5", status: "nguon-cong-bo" },
  { word: "long hói cô", mean: "hát tỏ tình trai gái", group: "dem-hat", order: 3, source: "S5", status: "nguon-cong-bo" },
  { word: "sêch phan cô", mean: "hát mời ăn đêm", group: "dem-hat", order: 4, source: "S5", status: "nguon-cong-bo" },
  { word: "cay tháy cô", mean: "hát gà gáy năm canh", group: "dem-hat", order: 5, source: "S5", status: "nguon-cong-bo" },
  { word: "then song cô", mean: "hát sáng bình minh", group: "dem-hat", order: 6, source: "S5", status: "nguon-cong-bo" },
  { word: "hun lý cô", mean: "hát chia tay, hẹn gặp lại", group: "dem-hat", order: 7, source: "S5", status: "nguon-cong-bo" },

  /* — Trang phục & đời sống (S6) — */
  { word: "pại", mean: "khăn cô dâu đội trong ngày cưới, thay cho khăn mỏ quạ", group: "doi-song", source: "S6", status: "nguon-cong-bo" },
  { word: "săn su quả đào", mean: "đồ trang sức đựng trầu têm sẵn của phụ nữ Sán Dìu (nhà giàu làm bằng bạc; nhà nghèo khâu túi hình múi bưởi, thêu nhiều màu)",
    note: "Được xem là vật đánh giá nhân phẩm, đức hạnh của người con gái.", group: "doi-song", source: "S6", status: "nguon-cong-bo" },
  { word: "xệch khúm", mean: "\"váy lá\" — chiếc váy cổ gồm 8–10 mảnh vải nhỏ", group: "doi-song", source: "S6", status: "nguon-cong-bo" },
  { word: "khâu nhục", mean: "món thịt lợn ba chỉ để cả miếng lớn, ướp gia vị, mật ong, hấp cách thủy — nhất thiết phải có trên mâm cỗ cưới",
    group: "doi-song", source: "S6", status: "nguon-cong-bo" },

  /* — Từ trong lời hát: nghĩa SUY RA từ đối chiếu, cần nghệ nhân xác nhận — */
  { word: "Súi Nam", mean: "Việt Nam", group: "loi-hat",
    note: "Đối chiếu câu \"Súi Nam nam ngữ…\" ↔ \"Việt Nam giàu đẹp…\" (bài Hát ca ngợi Việt Nam).", source: "S2", status: "suy-luan" },
  { word: "sếnh cô", variants: ["sềnh cô"], mean: "bài ca, khúc ca", group: "loi-hat",
    note: "\"Sọng theo sếnh cô\" ↔ \"Hát một bài ca\"; \"Sọng théo sềnh cô\" ↔ \"Hát khúc tình ca\".", source: "S2", status: "suy-luan" },
  { word: "xun", mean: "mùa xuân", group: "loi-hat",
    note: "\"Xun lòi…\" ↔ \"Đến xuân…\"; \"Xun dzen…\" ↔ \"Xuân nói…\".", source: "S5", status: "suy-luan" },
  { word: "hác", mean: "khách", group: "loi-hat",
    note: "\"…thoi nhìn hác\" ↔ \"…tiếp khách đến\"; \"Hác tạo…\" ↔ \"Khách tới…\".", source: "S5", status: "suy-luan" },
  { word: "háo", mean: "tốt", group: "loi-hat",
    note: "\"Háo chấy\" ↔ \"trai tốt\", \"Háo nhúy\" ↔ \"gái tốt\", \"Háo hụ\" ↔ \"dâu tốt\".", source: "S5", status: "suy-luan" },
  { word: "chấy", mean: "trai, con trai", group: "loi-hat", note: "\"Háo chấy\" ↔ \"Trai tốt\".", source: "S5", status: "suy-luan" },
  { word: "nhúy", mean: "gái, con gái", group: "loi-hat", note: "\"Háo nhúy\" ↔ \"Gái tốt\"; \"Nàm nhúy\" ↔ \"Trai gái\".", source: "S5", status: "suy-luan" },
  { word: "nèn", mean: "năm", group: "loi-hat", note: "\"Ít nèn\" ↔ \"Một năm\"; \"sen nèn\" ↔ \"ngàn năm\".", source: "S5", status: "suy-luan" },
  { word: "hí ốc", mean: "làm nhà, dựng nhà", group: "loi-hat", note: "\"Ít nèn hí ốc\" ↔ \"Một năm làm nhà\".", source: "S5", status: "suy-luan" },
  { word: "nhóng", mean: "nàng, em (người con gái)", group: "loi-hat",
    note: "\"Nhóng lý on xim…\" ↔ \"Nàng ơi đừng nghĩ…\".", source: "S6", status: "suy-luan" }
];
