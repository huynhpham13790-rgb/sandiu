/* REQ-02, REQ-03, REQ-11 — Kho làn điệu.
 * QUY TẮC (ADR-003): chỉ nhập lời đã công bố hoặc do nghệ nhân cung cấp; KHÔNG tự sáng tác tiếng Sán Dìu.
 * Mỗi câu (line): sd = chữ gốc (Hán Nôm Sán Dìu, để "" nếu chưa có; "[字]" = chữ chưa chắc), sdStatus = "suy-luan" (phục dựng, ADR-006)
 *                 | "da-kiem-dinh" | "nguon-cong-bo", pa = phiên âm chữ Việt, vn = dịch nghĩa,
 *                 t  = giây bắt đầu câu trong bản ghi (tùy chọn — dùng công cụ tools/dong-bo-loi.html để lấy).
 *                 Bản ghi chỉ có phần đầu bài: các câu cuối chưa có giọng hát thì không ghi t (ADR-012).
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
    media: { type: "audio", src: "media/ca-ngoi-viet-nam.mp3", credit: "nhóm dự án sưu tầm" },
    parts: [
      { label: "", lines: [
        { sd: "唱條[聲]歌賀[越]南", sdStatus: "suy-luan", pa: "Sọng theo sếnh cô hồ Súi Nam", vn: "Hát một bài ca ngợi Việt Nam", t: 0 },
        { sd: "[越]南[南雅和唱鄉]", sdStatus: "suy-luan", pa: "Súi Nam nam ngữ hồ sọng hang", vn: "Việt Nam giàu đẹp rộng bao la", t: 11.1 },
        { sd: "打得[完]鬼美賊[走]", sdStatus: "suy-luan", pa: "Tá tách vàn cúi my sạch chói", vn: "Đánh cho Mỹ cút, ngụy chào thua", t: 19.3 },
        { sd: "[完]鬼美賊[和唱鄉]", sdStatus: "suy-luan", pa: "Vàn cúi my sạch, hồ sọng hang", vn: "Hòa bình thống nhất chung nước nhà", t: 25.95 }
      ] }
    ]
  },
  {
    id: "mung-nha-moi",
    title: "Hát mừng nhà mới (khách hát – chủ đáp)",
    theme: "que-huong",
    region: "Xã Nam Hòa, Thái Nguyên",
    isNamHoa: true,
    performer: "Bản ghi giọng hát ở Nam Hòa, nhóm dự án sưu tầm",
    context: "Lời khách hát chúc mừng gia chủ khi lên nhà mới và lời chủ nhà đáp lại — ví dụ tiêu biểu cho kết cấu đối đáp của Soọng cô.",
    source: "S5",
    status: "nguon-cong-bo",
    note: "Giọng hát trong bản ghi là của Nam Hòa. Phần chữ (phiên âm, dịch nghĩa) lấy từ bài nghiên cứu in lời này theo tư liệu chép tay của nghệ nhân Phan Văn Minh, Lục Ngạn. Giữ nguyên văn nguồn; chữ \"hpp\" ở câu 2 lời chủ nhà có thể là lỗi in ấn — cần nghệ nhân hiệu đính. Đã sửa lỗi gõ ở lời dịch: \"thảra\" → \"thả ra\".",
    media: { type: "audio", src: "media/mung-nha-moi.mp3", credit: "giọng hát Nam Hòa, nhóm dự án sưu tầm" },
    parts: [
      { label: "Khách hát mừng", lines: [
        { sd: "唱條[情]歌賀主家", sdStatus: "suy-luan", pa: "Sọng théo sềnh cô, hô chúy ca", vn: "Hát khúc tình ca mừng chủ nhà", t: 0 },
        { sd: "主家起屋似龍牙", sdStatus: "suy-luan", pa: "Chúy ca hí ốc, xỵ lồng ngà", vn: "Gia chủ dựng xây như rang rông", t: 7.65 },
        { sd: "一年起屋千年[住]", sdStatus: "suy-luan", pa: "Ít nèn hí ốc, sen nèn suy", vn: "Một năm làm nhà ngàn năm ở", t: 16.5 },
        { sd: "千年萬代保平家", sdStatus: "suy-luan", pa: "Sen nèn man dzọi báo phềnh ca", vn: "Ngàn năm vạn đời được bình an", t: 22.25 }
      ] },
      { label: "Chủ nhà đáp", lines: [
        { sd: "娘今賀喜郎賀喜", sdStatus: "suy-luan", pa: "Nhòng kim hô hí, lòng hô hí", vn: "Nàng vui chúc mừng, chàng chúc mừng", t: 29.5 },
        { sd: "齊家[賀]喜主人婆", sdStatus: "suy-luan", pa: "Xây ca hpp hí, chúy nhìn phồ", vn: "Cùng nhau chúc phúc bà chủ nhà", t: 34.7 },
        { sd: "賀喜主人大富貴", sdStatus: "suy-luan", pa: "Hô hí chúy nhìn, thai hu cụi", vn: "Phúc thọ an khang đại phú quý", t: 39.95 },
        { sd: "鵝鴨放出滿江[河]", sdStatus: "suy-luan", pa: "Ngô ắp vọng sút, mọn cong hồ", vn: "Gia cầm thả ra đầy ao nhà", t: 46.3 }
      ] }
    ]
  },
  {
    id: "tiep-khach",
    title: "Dâu hiền tiếp khách",
    theme: "que-huong",
    region: "Xã Nam Hòa, Thái Nguyên",
    isNamHoa: true,
    performer: "Bản ghi giọng hát ở Nam Hòa, nhóm dự án sưu tầm",
    context: "Hình ảnh người dâu hiền đun nước pha trà mời khách — nếp nhà hiếu khách, chân thật của người Sán Dìu.",
    source: "S5",
    status: "nguon-cong-bo",
    note: "Giọng hát trong bản ghi là của Nam Hòa. Phần chữ (phiên âm, dịch nghĩa) lấy từ tư liệu đã công bố, nguồn ghi sưu tầm ở Lục Ngạn, Bắc Giang.",
    media: { type: "audio", src: "media/tiep-khach.mp3", credit: "giọng hát Nam Hòa, nhóm dự án sưu tầm" },
    parts: [
      { label: "", lines: [
        { sd: "好婦待人客", sdStatus: "suy-luan", pa: "Háo hụ thoi nhìn hác", vn: "Dâu tốt tiếp khách đến", t: 0 },
        { sd: "煎茶勸六親", sdStatus: "suy-luan", pa: "Chen sà hoẹn lốc xin", vn: "Đun nước pha trà mời người thân", t: 7.1 },
        { sd: "客到廳前坐", sdStatus: "suy-luan", pa: "Hác tạo thềnh sèn sộ", vn: "Khách tới ngồi giữa nhà", t: 13.7 },
        { sd: "行[輕]不動塵", sdStatus: "suy-luan", pa: "Hàng hông bút thộng sìn", vn: "Đi nhẹ không tung bụi", t: 21.3 }
      ] }
    ]
  },
  {
    id: "mua-xuan",
    title: "Đến xuân hoa nở sớm",
    theme: "que-huong",
    region: "Xã Nam Hòa, Thái Nguyên",
    isNamHoa: true,
    performer: "Bản ghi giọng hát ở Nam Hòa, nhóm dự án sưu tầm",
    context: "Mùa xuân — mùa của tình yêu, lễ hội, chợ phiên — là nguồn cảm hứng bất tận của Soọng cô.",
    source: "S5",
    status: "nguon-cong-bo",
    note: "Giọng hát trong bản ghi là của Nam Hòa. Phần chữ (phiên âm, dịch nghĩa) lấy từ tư liệu đã công bố, nguồn ghi sưu tầm ở Lục Ngạn, Bắc Giang. Lời dịch giữ nguyên văn nguồn (bản dịch sát chữ, một số câu khó hiểu) — cần nghệ nhân hiệu đính.",
    media: { type: "audio", src: "media/mua-xuan.mp3", credit: "giọng hát Nam Hòa, nhóm dự án sưu tầm" },
    parts: [
      { label: "", lines: [
        { sd: "春來花早[揚]", sdStatus: "suy-luan", pa: "Xun lòi vã cháo dzọng", vn: "Đến xuân hoa nở sớm", t: 0 },
        { sd: "頭角退天飛", sdStatus: "suy-luan", pa: "Thòi cóc thoại then vi", vn: "Đầu sừng lùi trời bay", t: 7.9 },
        { sd: "前田今人作", sdStatus: "suy-luan", pa: "Sèn thèn kim nhìn chóc", vn: "Ruộng trước người nay làm", t: 14.3 },
        { sd: "[有]人[世後]頭", sdStatus: "suy-luan", pa: "Dziu nhìn sọi hoi thòi", vn: "Người thuở sau đầu", t: 21.6 }
      ] }
    ]
  },
  {
    id: "moi-nguoi-mot-viec",
    title: "Trai gái mỗi người một việc",
    theme: "lao-dong",
    region: "Xã Nam Hòa, Thái Nguyên",
    isNamHoa: true,
    performer: "Bản ghi giọng hát ở Nam Hòa, nhóm dự án sưu tầm",
    context: "Trai gái Sán Dìu hát với nhau cả khi cùng lao động sản xuất; lời ca xua đi mệt nhọc và nói về sự phân công việc nhà, hiếu thảo với ông bà cha mẹ.",
    source: "S5",
    status: "nguon-cong-bo",
    note: "Giọng hát trong bản ghi là của Nam Hòa. Phần chữ (phiên âm, dịch nghĩa) lấy từ tư liệu đã công bố, nguồn ghi sưu tầm ở Lục Ngạn, Bắc Giang.",
    media: { type: "audio", src: "media/moi-nguoi-mot-viec.mp3", credit: "giọng hát Nam Hòa, nhóm dự án sưu tầm" },
    parts: [
      { label: "", lines: [
        { sd: "春言同樣坐", sdStatus: "suy-luan", pa: "Xun dzen thòng dzọng sộ", vn: "Xuân nói cùng chung ngồi", t: 0 },
        { sd: "男女不同[然]", sdStatus: "suy-luan", pa: "Nàm nhúy bút thồng dèn", vn: "Trai gái mỗi người một việc", t: 7.3 },
        { sd: "好仔[頤]父母", sdStatus: "suy-luan", pa: "Háo chấy dzy hu mụ", vn: "Trai tốt chăm bố mẹ", t: 12.9 },
        { sd: "好女[頤]公姑", sdStatus: "suy-luan", pa: "Háo nhúy dzy công cu", vn: "Gái tốt chăm ông bà", t: 19 }
      ] }
    ]
  },
  {
    id: "kia-em-ao-tim",
    title: "Kìa em áo tím (nam hỏi – nữ đáp)",
    theme: "giao-duyen",
    region: "Xã Nam Hòa, Thái Nguyên",
    isNamHoa: true,
    performer: "Bản ghi giọng hát ở Nam Hòa, nhóm dự án sưu tầm",
    context: "Sau lời xin phép gia chủ, chàng trai hát làm quen, hỏi chuyện gửi trầu; cô gái đáp lời tinh nghịch — tiêu biểu cho sự nhanh trí, tài ứng khẩu trong hát đối đáp.",
    source: "S5",
    status: "nguon-cong-bo",
    note: "Giọng hát trong bản ghi là của Nam Hòa. Phần chữ (phiên âm, dịch nghĩa) lấy từ tư liệu đã công bố, nguồn ghi sưu tầm ở Lục Ngạn, Bắc Giang.",
    media: { type: "audio", src: "media/kia-em-ao-tim.mp3", credit: "giọng hát Nam Hòa, nhóm dự án sưu tầm" },
    parts: [
      { label: "Bên nam", lines: [
        { sd: "遠望[青]娘身[著烏]", sdStatus: "suy-luan", pa: "Dọn mong sếnh nhóng sin choác u", vn: "Kìa em áo tím đứng xa trông", t: 0 },
        { sd: "[上]日街頭係你冇", sdStatus: "suy-luan", pa: "Song nhít cai thói hay nhỉ mú", vn: "Có phải là em hôm chợ phiên", t: 8.6 },
        { sd: "[外]見人多[無]敢問", sdStatus: "suy-luan", pa: "Ngoi kẹn nhín tô mạo kảm mun", vn: "Bởi hội đông người không dám hỏi", t: 15.7 },
        { sd: "寄口檳榔到[處]冇", sdStatus: "suy-luan", pa: "Kỵ hói bi nóng tạo sụy mú", vn: "Anh gửi miếng trầu đến em chưa", t: 22.2 }
      ] },
      { label: "Bên nữ", lines: [
        { sd: "娘[哄]我", sdStatus: "suy-luan", pa: "Nhóng hổng ngơi", vn: "Anh nói gửi trầu có thấy đâu", t: 28.7 },
        { sd: "哪見檳榔到我家", sdStatus: "suy-luan", pa: "Ná kẹn bi nóng tạo ngơi ca", vn: "Anh nói gửi cau em chẳng thấy", t: 32.7 },
        { sd: "哪到檳榔到我屋", sdStatus: "suy-luan", pa: "Ná tạo bi nóng tạo ngơi ốc", vn: "Chẳng thấy trầu cau anh gửi đến", t: 38.4 },
        { sd: "檳榔到屋我來連", sdStatus: "suy-luan", pa: "Bi nóng tạo ốc ngơi lói lén", vn: "Trầu cau đến nhà hẹn hết duyên", t: 44.8 }
      ] }
    ]
  },
  {
    id: "dieu-thuoc-ngon",
    title: "Điếu thuốc ngon",
    theme: "giao-duyen",
    region: "Xã Nam Hòa, Thái Nguyên",
    isNamHoa: true,
    performer: "Bản ghi giọng hát ở Nam Hòa, nhóm dự án sưu tầm",
    context: "Ví dụ thể biến tấu: câu đầu chỉ 3 chữ nêu sự vật chính, ba câu sau 7 chữ. Cô gái khiêm tốn mời chàng trai hút điếu thuốc tự vê.",
    source: "S5",
    status: "nguon-cong-bo",
    note: "Giọng hát trong bản ghi là của Nam Hòa. Phần chữ (phiên âm, dịch nghĩa) lấy từ tư liệu đã công bố, nguồn ghi sưu tầm ở Lục Ngạn, Bắc Giang.",
    media: { type: "audio", src: "media/dieu-thuoc-ngon.mp3", credit: "giọng hát Nam Hòa, nhóm dự án sưu tầm" },
    parts: [
      { label: "", lines: [
        { sd: "好口煙", sdStatus: "suy-luan", pa: "Háo hói en", vn: "Điếu thuốc ngon", t: 0 },
        { sd: "娘今[手推尖無]圓", sdStatus: "suy-luan", pa: "Nhòng kim dzíu thùi tiêm mạo rèn", vn: "Em nay tay vụng, vê không tròn", t: 5.5 },
        { sd: "郎你有[心]食一口", sdStatus: "suy-luan", pa: "Lòng lý dịu dzim dzêch ít hói", vn: "Chàng nay vui lòng, hút một điếu", t: 13.5 },
        { sd: "孫仔[亦願]記萬年", sdStatus: "suy-luan", pa: "Sòn chấy dip dzon kỵ man nèn", vn: "Cho con cháu mãi nhớ thuốc ngon", t: 21.8 }
      ] }
    ]
  },
  {
    id: "nang-oi-dung-nghi",
    title: "Nàng ơi đừng nghĩ lo nhiều",
    theme: "giao-duyen",
    region: "Xã Nam Hòa, Thái Nguyên",
    isNamHoa: true,
    performer: "Bản ghi giọng hát ở Nam Hòa, nhóm dự án sưu tầm",
    context: "Lời hát ứng tác trong đời sống, mong ước được chung nhà, chung cổng. Nguồn in kèm bản \"tạm dịch\" theo thể lục bát.",
    source: "S6",
    status: "nguon-cong-bo",
    note: "Giọng hát trong bản ghi là của Nam Hòa. Phần chữ (phiên âm, dịch nghĩa) lấy từ tư liệu đã công bố, nguồn không ghi nơi sưu tầm.",
    media: { type: "audio", src: "media/nang-oi-dung-nghi.mp3", credit: "giọng hát Nam Hòa, nhóm dự án sưu tầm" },
    parts: [
      { label: "", lines: [
        { sd: "娘你安心[無索愁]", sdStatus: "suy-luan", pa: "Nhóng lý on xim mạo sóc xòi", vn: "Nàng ơi đừng nghĩ lo nhiều", t: 0 },
        { sd: "難得郎娘共一[村]", sdStatus: "suy-luan", pa: "Nón tách lống nhòng không ết son", vn: "Để chàng cùng liệu việc mình với ta", t: 8.3 },
        { sd: "難得郎娘共一屋", sdStatus: "suy-luan", pa: "Nón tách lống nhòng không ết ốc", vn: "Ước gì chung mẹ chung cha", t: 16.4 },
        { sd: "共爺共[乸]共大門", sdStatus: "suy-luan", pa: "Không già không nạ không thai mòn", vn: "Chung nhà, chung cổng cùng vào một sân", t: 23.4 }
      ] }
    ]
  },
  {
    id: "chao-don-hai-ho",
    title: "Hát chào đón hai họ",
    theme: "dam-cuoi",
    region: "Xã Nam Hòa, Thái Nguyên",
    isNamHoa: true,
    performer: "Bản ghi giọng hát ở Nam Hòa, nhóm dự án sưu tầm",
    context: "Phần đầu trong 4 phần hát đám cưới (chào đón – khai hoa tửu – cung kính & chúc – đố chuyện lễ nghi): họ nhà gái hát đón ngoài cửa, họ nhà trai đáp lời.",
    source: "S6",
    status: "nguon-cong-bo",
    note: "Giọng hát trong bản ghi là của Nam Hòa. Phần chữ (phiên âm, dịch nghĩa) lấy từ tư liệu đã công bố, nguồn ghi sưu tầm ở Thôn Muối, xã Giáp Sơn, Lục Ngạn, Bắc Giang. Đã sửa lỗi gõ ở lời dịch của nguồn: \"giưã\" → \"giữa\", \"qua viên\" → \"quan viên\".",
    media: { type: "audio", src: "media/chao-don-hai-ho.mp3", credit: "giọng hát Nam Hòa, nhóm dự án sưu tầm" },
    parts: [
      { label: "Họ nhà gái", lines: [
        { sd: "[花籃定仔]一條[巷]", sdStatus: "suy-luan", pa: "Pha lán tạnh chấy ít théo khổng", vn: "Lễ nghi họ gái bày trước cửa", t: 0 },
        { sd: "[共]郎[陪唱]一雙紅", sdStatus: "suy-luan", pa: "Khống lống bọi sọng ít sông hống", vn: "Thiếp hồng nghênh tiếp giữa đường môn", t: 8.6 },
        { sd: "有[緣]今晚成家酒", sdStatus: "suy-luan", pa: "Dịu dón kim mạn sênh ca chíu", vn: "Hôm nay ngày đẹp thành hôn lễ", t: 16.1 },
        { sd: "成家酒禮[外]男[方]", sdStatus: "suy-luan", pa: "Sênh ca chíu lạy ngỏi lán hống", vn: "Chào đón quan viên họ trai sang", t: 22.4 }
      ] },
      { label: "Họ nhà trai đáp", lines: [
        { sd: "紅雲來接[高山契]", sdStatus: "suy-luan", pa: "Hống vún lói chép cao san cạy", vn: "Sao sáng đến gặp mây tương ngộ" },
        { sd: "[黑]雲來接屋簷頭", sdStatus: "suy-luan", pa: "Hách vún lói chép ốc dém thói", vn: "Một lòng một dạ đến kết duyên" },
        { sd: "有[緣]今晚成家酒", sdStatus: "suy-luan", pa: "Dịu don kim mạn sênh ca chíu", vn: "Hôm nay ngày đẹp thành hôn lễ" },
        { sd: "領[官]出接擔[籠台]", sdStatus: "suy-luan", pa: "Leng con sút chép tam lóng thói", vn: "Lễ vật dẫn sang kính gia tiên" }
      ] }
    ]
  },
  {
    id: "dang-ruou-gia-tien",
    title: "Hát dâng rượu kính gia tiên",
    theme: "dam-cuoi",
    region: "Xã Nam Hòa, Thái Nguyên",
    isNamHoa: true,
    performer: "Bản ghi giọng hát ở Nam Hòa, nhóm dự án sưu tầm",
    context: "Phần hát cung kính và hát chúc: dâng chén rượu đào kính tổ tiên, chúc đôi trẻ hạnh phúc bền lâu — đậm nghĩa tình thông gia.",
    source: "S6",
    status: "nguon-cong-bo",
    note: "Giọng hát trong bản ghi là của Nam Hòa. Phần chữ (phiên âm, dịch nghĩa) lấy từ tư liệu đã công bố, nguồn ghi sưu tầm ở Thôn Muối, xã Giáp Sơn, Lục Ngạn, Bắc Giang.",
    media: { type: "audio", src: "media/dang-ruou-gia-tien.mp3", credit: "giọng hát Nam Hòa, nhóm dự án sưu tầm" },
    parts: [
      { label: "", lines: [
        { sd: "[開曉了]", sdStatus: "suy-luan", pa: "Hoi híu leo", vn: "Quan viên hai họ cùng dâng lên", t: 0 },
        { sd: "[三往定仔納往台]", sdStatus: "suy-luan", pa: "Tam váng tạnh chấy lép váng thói", vn: "Dâng chén rượu đào kính gia tiên", t: 4.6 },
        { sd: "[兩]個媒人來[乾]酒", sdStatus: "suy-luan", pa: "Na cọi mói nhín lói cón chíu", vn: "Hai nhà thông gia thành hôn lễ", t: 12.4 },
        { sd: "[兩]個擔[籠搬]出來", sdStatus: "suy-luan", pa: "Na cọi tạm lóng ben sút lói", vn: "Hạnh phúc đôi trẻ mãi vững bền", t: 19.3 }
      ] }
    ]
  }
];

/* Cặp đối đáp dùng cho trò chơi "Nối câu đối đáp" (REQ-05): phần 0 (lời xướng) ↔ phần 1 (lời đáp) */
SD.dialoguePairs = ["mung-nha-moi", "kia-em-ao-tim", "chao-don-hai-ho"];
