/* REQ-02, REQ-03, REQ-11 — Kho làn điệu.
 * QUY TẮC (ADR-003): chỉ nhập lời đã công bố hoặc do nghệ nhân cung cấp; KHÔNG tự sáng tác tiếng Sán Dìu.
 * Mỗi câu (line): sd = chữ gốc (Hán Nôm Sán Dìu, để "" nếu chưa có), pa = phiên âm chữ Việt, vn = dịch nghĩa,
 *                 t  = giây bắt đầu câu trong bản ghi (tùy chọn — dùng công cụ tools/dong-bo-loi.html để lấy).
 * media: null | { type: "audio" | "video", src: "media/ten-file.mp3", credit: "..." }
 * Cấu trúc đầy đủ: docs/contracts/data.md */
window.SD = window.SD || {};

SD.themes = [
  { id: "que-huong", name: "Hát mừng quê hương", icon: "house",
    desc: "Ca ngợi quê hương, đất nước, mừng xuân, mừng nhà mới, nếp nhà hiếu khách." },
  { id: "lao-dong", name: "Hát khi hái chè & lao động", icon: "sprout",
    desc: "Tiếng hát trong lao động sản xuất (trụ soọng cô) — xua tan mệt nhọc trên nương đồi.",
    note: "Chưa tìm thấy bài hát hái chè của Nam Hòa đã được công bố. Mời nghệ nhân, bà con gửi bản ghi ở mục Đóng góp." },
  { id: "giao-duyen", name: "Hát giao duyên", icon: "heart",
    desc: "Hát đối đáp nam nữ — linh hồn của Soọng cô: làm quen, mời trầu, tỏ tình, hẹn ước." },
  { id: "dam-cuoi", name: "Hát đám cưới & nghi lễ", icon: "flower-2",
    desc: "Sênh ca chíu cô — hát đối đáp giữa hai họ trong lễ cưới, kính dâng tổ tiên." }
];

SD.songs = [
  {
    id: "ca-ngoi-viet-nam",
    title: "Hát ca ngợi Việt Nam",
    theme: "que-huong",
    region: "Xóm Na Quán, xã Nam Hòa",
    isNamHoa: true,
    performer: "Nghệ nhân Trịnh Ngọc Thông",
    context: "Bài lời mới theo làn điệu Soọng cô do nghệ nhân Trịnh Ngọc Thông (xóm Na Quán) hát, ca ngợi đất nước giàu đẹp, hòa bình thống nhất. Theo ông, hiện nay có những lời ca mới được sáng tác để ca ngợi Đảng, Bác Hồ và cuộc sống lao động.",
    source: "S2",
    status: "nguon-cong-bo",
    media: null,
    parts: [
      { label: "", lines: [
        { sd: "", pa: "Sọng theo sếnh cô hồ Súi Nam", vn: "Hát một bài ca ngợi Việt Nam" },
        { sd: "", pa: "Súi Nam nam ngữ hồ sọng hang", vn: "Việt Nam giàu đẹp rộng bao la" },
        { sd: "", pa: "Tá tách vàn cúi my sạch chói", vn: "Đánh cho Mỹ cút, ngụy chào thua" },
        { sd: "", pa: "Vàn cúi my sạch, hồ sọng hang", vn: "Hòa bình thống nhất chung nước nhà" }
      ] }
    ]
  },
  {
    id: "mung-nha-moi",
    title: "Hát mừng nhà mới (khách hát – chủ đáp)",
    theme: "que-huong",
    region: "Lục Ngạn, Bắc Giang",
    isNamHoa: false,
    performer: "Tư liệu chép tay của nghệ nhân Phan Văn Minh (thôn Đồng Tuấn, xã Thanh Hải)",
    context: "Lời khách hát chúc mừng gia chủ khi lên nhà mới và lời chủ nhà đáp lại — ví dụ tiêu biểu cho kết cấu đối đáp của Soọng cô.",
    source: "S5",
    status: "nguon-cong-bo",
    note: "Giữ nguyên văn nguồn; chữ \"hpp\" ở câu 2 lời chủ nhà có thể là lỗi in ấn — cần nghệ nhân hiệu đính. Đã sửa lỗi gõ ở lời dịch: \"thảra\" → \"thả ra\".",
    media: null,
    parts: [
      { label: "Khách hát mừng", lines: [
        { sd: "", pa: "Sọng théo sềnh cô, hô chúy ca", vn: "Hát khúc tình ca mừng chủ nhà" },
        { sd: "", pa: "Chúy ca hí ốc, xỵ lồng ngà", vn: "Gia chủ dựng xây như rang rông" },
        { sd: "", pa: "Ít nèn hí ốc, sen nèn suy", vn: "Một năm làm nhà ngàn năm ở" },
        { sd: "", pa: "Sen nèn man dzọi báo phềnh ca", vn: "Ngàn năm vạn đời được bình an" }
      ] },
      { label: "Chủ nhà đáp", lines: [
        { sd: "", pa: "Nhòng kim hô hí, lòng hô hí", vn: "Nàng vui chúc mừng, chàng chúc mừng" },
        { sd: "", pa: "Xây ca hpp hí, chúy nhìn phồ", vn: "Cùng nhau chúc phúc bà chủ nhà" },
        { sd: "", pa: "Hô hí chúy nhìn, thai hu cụi", vn: "Phúc thọ an khang đại phú quý" },
        { sd: "", pa: "Ngô ắp vọng sút, mọn cong hồ", vn: "Gia cầm thả ra đầy ao nhà" }
      ] }
    ]
  },
  {
    id: "tiep-khach",
    title: "Dâu hiền tiếp khách",
    theme: "que-huong",
    region: "Lục Ngạn, Bắc Giang",
    isNamHoa: false,
    performer: "Tư liệu sưu tầm",
    context: "Hình ảnh người dâu hiền đun nước pha trà mời khách — nếp nhà hiếu khách, chân thật của người Sán Dìu.",
    source: "S5",
    status: "nguon-cong-bo",
    media: null,
    parts: [
      { label: "", lines: [
        { sd: "", pa: "Háo hụ thoi nhìn hác", vn: "Dâu tốt tiếp khách đến" },
        { sd: "", pa: "Chen sà hoẹn lốc xin", vn: "Đun nước pha trà mời người thân" },
        { sd: "", pa: "Hác tạo thềnh sèn sộ", vn: "Khách tới ngồi giữa nhà" },
        { sd: "", pa: "Hàng hông bút thộng sìn", vn: "Đi nhẹ không tung bụi" }
      ] }
    ]
  },
  {
    id: "mua-xuan",
    title: "Đến xuân hoa nở sớm",
    theme: "que-huong",
    region: "Lục Ngạn, Bắc Giang",
    isNamHoa: false,
    performer: "Tư liệu sưu tầm",
    context: "Mùa xuân — mùa của tình yêu, lễ hội, chợ phiên — là nguồn cảm hứng bất tận của Soọng cô.",
    source: "S5",
    status: "nguon-cong-bo",
    note: "Lời dịch giữ nguyên văn nguồn (bản dịch sát chữ, một số câu khó hiểu) — cần nghệ nhân hiệu đính.",
    media: null,
    parts: [
      { label: "", lines: [
        { sd: "", pa: "Xun lòi vã cháo dzọng", vn: "Đến xuân hoa nở sớm" },
        { sd: "", pa: "Thòi cóc thoại then vi", vn: "Đầu sừng lùi trời bay" },
        { sd: "", pa: "Sèn thèn kim nhìn chóc", vn: "Ruộng trước người nay làm" },
        { sd: "", pa: "Dziu nhìn sọi hoi thòi", vn: "Người thuở sau đầu" }
      ] }
    ]
  },
  {
    id: "moi-nguoi-mot-viec",
    title: "Trai gái mỗi người một việc",
    theme: "lao-dong",
    region: "Lục Ngạn, Bắc Giang",
    isNamHoa: false,
    performer: "Tư liệu sưu tầm",
    context: "Trai gái Sán Dìu hát với nhau cả khi cùng lao động sản xuất; lời ca xua đi mệt nhọc và nói về sự phân công việc nhà, hiếu thảo với ông bà cha mẹ.",
    source: "S5",
    status: "nguon-cong-bo",
    media: null,
    parts: [
      { label: "", lines: [
        { sd: "", pa: "Xun dzen thòng dzọng sộ", vn: "Xuân nói cùng chung ngồi" },
        { sd: "", pa: "Nàm nhúy bút thồng dèn", vn: "Trai gái mỗi người một việc" },
        { sd: "", pa: "Háo chấy dzy hu mụ", vn: "Trai tốt chăm bố mẹ" },
        { sd: "", pa: "Háo nhúy dzy công cu", vn: "Gái tốt chăm ông bà" }
      ] }
    ]
  },
  {
    id: "kia-em-ao-tim",
    title: "Kìa em áo tím (nam hỏi – nữ đáp)",
    theme: "giao-duyen",
    region: "Lục Ngạn, Bắc Giang",
    isNamHoa: false,
    performer: "Tư liệu sưu tầm",
    context: "Sau lời xin phép gia chủ, chàng trai hát làm quen, hỏi chuyện gửi trầu; cô gái đáp lời tinh nghịch — tiêu biểu cho sự nhanh trí, tài ứng khẩu trong hát đối đáp.",
    source: "S5",
    status: "nguon-cong-bo",
    media: null,
    parts: [
      { label: "Bên nam", lines: [
        { sd: "", pa: "Dọn mong sếnh nhóng sin choác u", vn: "Kìa em áo tím đứng xa trông" },
        { sd: "", pa: "Song nhít cai thói hay nhỉ mú", vn: "Có phải là em hôm chợ phiên" },
        { sd: "", pa: "Ngoi kẹn nhín tô mạo kảm mun", vn: "Bởi hội đông người không dám hỏi" },
        { sd: "", pa: "Kỵ hói bi nóng tạo sụy mú", vn: "Anh gửi miếng trầu đến em chưa" }
      ] },
      { label: "Bên nữ", lines: [
        { sd: "", pa: "Nhóng hổng ngơi", vn: "Anh nói gửi trầu có thấy đâu" },
        { sd: "", pa: "Ná kẹn bi nóng tạo ngơi ca", vn: "Anh nói gửi cau em chẳng thấy" },
        { sd: "", pa: "Ná tạo bi nóng tạo ngơi ốc", vn: "Chẳng thấy trầu cau anh gửi đến" },
        { sd: "", pa: "Bi nóng tạo ốc ngơi lói lén", vn: "Trầu cau đến nhà hẹn hết duyên" }
      ] }
    ]
  },
  {
    id: "dieu-thuoc-ngon",
    title: "Điếu thuốc ngon",
    theme: "giao-duyen",
    region: "Lục Ngạn, Bắc Giang",
    isNamHoa: false,
    performer: "Tư liệu sưu tầm",
    context: "Ví dụ thể biến tấu: câu đầu chỉ 3 chữ nêu sự vật chính, ba câu sau 7 chữ. Cô gái khiêm tốn mời chàng trai hút điếu thuốc tự vê.",
    source: "S5",
    status: "nguon-cong-bo",
    media: null,
    parts: [
      { label: "", lines: [
        { sd: "", pa: "Háo hói en", vn: "Điếu thuốc ngon" },
        { sd: "", pa: "Nhòng kim dzíu thùi tiêm mạo rèn", vn: "Em nay tay vụng, vê không tròn" },
        { sd: "", pa: "Lòng lý dịu dzim dzêch ít hói", vn: "Chàng nay vui lòng, hút một điếu" },
        { sd: "", pa: "Sòn chấy dip dzon kỵ man nèn", vn: "Cho con cháu mãi nhớ thuốc ngon" }
      ] }
    ]
  },
  {
    id: "nang-oi-dung-nghi",
    title: "Nàng ơi đừng nghĩ lo nhiều",
    theme: "giao-duyen",
    region: "Chưa ghi rõ nơi sưu tầm",
    isNamHoa: false,
    performer: "Tư liệu sưu tầm",
    context: "Lời hát ứng tác trong đời sống, mong ước được chung nhà, chung cổng. Nguồn in kèm bản \"tạm dịch\" theo thể lục bát.",
    source: "S6",
    status: "nguon-cong-bo",
    media: null,
    parts: [
      { label: "", lines: [
        { sd: "", pa: "Nhóng lý on xim mạo sóc xòi", vn: "Nàng ơi đừng nghĩ lo nhiều" },
        { sd: "", pa: "Nón tách lống nhòng không ết son", vn: "Để chàng cùng liệu việc mình với ta" },
        { sd: "", pa: "Nón tách lống nhòng không ết ốc", vn: "Ước gì chung mẹ chung cha" },
        { sd: "", pa: "Không già không nạ không thai mòn", vn: "Chung nhà, chung cổng cùng vào một sân" }
      ] }
    ]
  },
  {
    id: "chao-don-hai-ho",
    title: "Hát chào đón hai họ",
    theme: "dam-cuoi",
    region: "Thôn Muối, xã Giáp Sơn, Lục Ngạn, Bắc Giang",
    isNamHoa: false,
    performer: "Tư liệu sưu tầm",
    context: "Phần đầu trong 4 phần hát đám cưới (chào đón – khai hoa tửu – cung kính & chúc – đố chuyện lễ nghi): họ nhà gái hát đón ngoài cửa, họ nhà trai đáp lời.",
    source: "S6",
    status: "nguon-cong-bo",
    note: "Đã sửa lỗi gõ ở lời dịch của nguồn: \"giưã\" → \"giữa\", \"qua viên\" → \"quan viên\".",
    media: null,
    parts: [
      { label: "Họ nhà gái", lines: [
        { sd: "", pa: "Pha lán tạnh chấy ít théo khổng", vn: "Lễ nghi họ gái bày trước cửa" },
        { sd: "", pa: "Khống lống bọi sọng ít sông hống", vn: "Thiếp hồng nghênh tiếp giữa đường môn" },
        { sd: "", pa: "Dịu dón kim mạn sênh ca chíu", vn: "Hôm nay ngày đẹp thành hôn lễ" },
        { sd: "", pa: "Sênh ca chíu lạy ngỏi lán hống", vn: "Chào đón quan viên họ trai sang" }
      ] },
      { label: "Họ nhà trai đáp", lines: [
        { sd: "", pa: "Hống vún lói chép cao san cạy", vn: "Sao sáng đến gặp mây tương ngộ" },
        { sd: "", pa: "Hách vún lói chép ốc dém thói", vn: "Một lòng một dạ đến kết duyên" },
        { sd: "", pa: "Dịu don kim mạn sênh ca chíu", vn: "Hôm nay ngày đẹp thành hôn lễ" },
        { sd: "", pa: "Leng con sút chép tam lóng thói", vn: "Lễ vật dẫn sang kính gia tiên" }
      ] }
    ]
  },
  {
    id: "dang-ruou-gia-tien",
    title: "Hát dâng rượu kính gia tiên",
    theme: "dam-cuoi",
    region: "Thôn Muối, xã Giáp Sơn, Lục Ngạn, Bắc Giang",
    isNamHoa: false,
    performer: "Tư liệu sưu tầm",
    context: "Phần hát cung kính và hát chúc: dâng chén rượu đào kính tổ tiên, chúc đôi trẻ hạnh phúc bền lâu — đậm nghĩa tình thông gia.",
    source: "S6",
    status: "nguon-cong-bo",
    media: null,
    parts: [
      { label: "", lines: [
        { sd: "", pa: "Hoi híu leo", vn: "Quan viên hai họ cùng dâng lên" },
        { sd: "", pa: "Tam váng tạnh chấy lép váng thói", vn: "Dâng chén rượu đào kính gia tiên" },
        { sd: "", pa: "Na cọi mói nhín lói cón chíu", vn: "Hai nhà thông gia thành hôn lễ" },
        { sd: "", pa: "Na cọi tạm lóng ben sút lói", vn: "Hạnh phúc đôi trẻ mãi vững bền" }
      ] }
    ]
  }
];

/* Cặp đối đáp dùng cho trò chơi "Nối câu đối đáp" (REQ-05): phần 0 (lời xướng) ↔ phần 1 (lời đáp) */
SD.dialoguePairs = ["mung-nha-moi", "kia-em-ao-tim", "chao-don-hai-ho"];
