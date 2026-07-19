// ===================== DỮ LIỆU GAME HỘI NHẬP & VĂN HÓA VIỆT NAM =====================
const worlds = [
  {
    name: "Tư duy tiểu nông & Tác phong công nghiệp",
    emoji: "🌾",
    skyColor1: "#a1c4fd", // Màu xanh bình minh hy vọng
    skyColor2: "#c2e9fb",
    accent: "#f6d365",     // Ánh dương vàng của tương lai
    accentSoft: "#fff9db",
    groundTop: "#84fab0",   // Đất xanh mầm non tươi mới
    groundBottom: "#8fd3f4",
    waterTop: "#4facfe",    // Dòng sông tri thức xanh mát
    waterBottom: "#00f2fe",
    platformTop: "#e3faf2", // Bệ đá ngọc bích nhạt
    platformBottom: "#c3fae8",
    block: "#20c997",       // Khối câu hỏi xanh mint hiện đại
    blockGlow: "#a3e635",
    flag: "#f59e0b"         // Cờ vàng rực rỡ
  },
  {
    name: "Trọng quan hệ & Thượng tôn pháp luật",
    emoji: "⚖️",
    skyColor1: "#e0f2fe", // Xanh bầu trời công lý trong vắt
    skyColor2: "#bae6fd",
    accent: "#0284c7",     // Xanh biển biểu trưng cho luật pháp & hòa bình
    accentSoft: "#e0f2fe",
    groundTop: "#f1f5f9",   // Đá cẩm thạch trắng tinh khôi
    groundBottom: "#cbd5e1",
    waterTop: "#38bdf8",    
    waterBottom: "#0284c7",
    platformTop: "#f8fafc", 
    platformBottom: "#e2e8f0",
    block: "#0284c7",       
    blockGlow: "#38bdf8",
    flag: "#3b82f6"
  },
  {
    name: "Tâm lý bình quân & Trọng dụng nhân tài",
    emoji: "💎",
    skyColor1: "#d4fc79", 
    skyColor2: "#96e6a1",
    accent: "#16a34a",     
    accentSoft: "#dcfce7",
    groundTop: "#f0fdf4",   
    groundBottom: "#bbf7d0",
    waterTop: "#4ade80",    
    waterBottom: "#15803d",
    platformTop: "#f5f5f4", 
    platformBottom: "#e7e5e4",
    block: "#16a34a",
    blockGlow: "#86efac",
    flag: "#f59e0b"
  },
  {
    name: "Bệnh hình thức & Tinh thần phản biện",
    emoji: "📝",
    skyColor1: "#e0f2fe", 
    skyColor2: "#f0fdf4",
    accent: "#0d9488",     
    accentSoft: "#ccfbf1",
    groundTop: "#fdf2f8",   
    groundBottom: "#fce7f3",
    waterTop: "#2dd4bf",    
    waterBottom: "#0f766e",
    platformTop: "#f0fdfa",
    platformBottom: "#ccfbf1",
    block: "#0d9488",
    blockGlow: "#99f6e4",
    flag: "#ec4899"
  },
  {
    name: "Bản lĩnh văn hóa (Tự ti vs Sính ngoại)",
    emoji: "🌏",
    skyColor1: "#cd9cf2", // Sắc tím nhẹ thư thái
    skyColor2: "#f6f3ff",
    accent: "#8b5cf6",     
    accentSoft: "#ddd6fe",
    groundTop: "#faf5ff",   
    groundBottom: "#e9d5ff",
    waterTop: "#a78bfa",    
    waterBottom: "#6d28d9",
    platformTop: "#fdf4ff",
    platformBottom: "#f3e8ff",
    block: "#8b5cf6",
    blockGlow: "#c084fc",
    flag: "#a78bfa"
  },
  {
    name: "Đạo đức xã hội & Trách nhiệm công dân",
    emoji: "🇻🇳",
    skyColor1: "#ff9a9e", // Sắc hồng/cam ấm áp
    skyColor2: "#fecfef",
    accent: "#f43f5e",     
    accentSoft: "#ffe4e6",
    groundTop: "#fff1f2",   
    groundBottom: "#fecdd3",
    waterTop: "#fda4af",    
    waterBottom: "#e11d48",
    platformTop: "#fff5f5",
    platformBottom: "#fed7d7",
    block: "#f43f5e",
    blockGlow: "#fecdd3",
    flag: "#f472b6"
  }
];

// Ngân hàng câu hỏi chuẩn hóa theo tài liệu thuyết trình
const questions = [
  // World 1: Tư duy tiểu nông & Tác phong công nghiệp
  {
    q: "Đâu là biểu hiện cốt lõi của 'tư duy tiểu nông, sản xuất nhỏ' cản trở hội nhập quốc tế?",
    options: ["Làm việc manh mún, ngắn hạn, tùy tiện, thiếu kỷ luật thời gian", "Luôn tuân thủ đúng quy trình công nghiệp", "Khả năng phản biện sắc bén", "Ứng dụng công nghệ cao vào mọi lĩnh vực"],
    correct: 0, explain: "Tư duy tiểu nông thường biểu hiện ở cách làm việc manh mún, ngắn hạn, thiếu kế hoạch dài hơi và tùy tiện, 'được đến đâu hay đến đó'."
  },
  {
    q: "Để người lao động Việt Nam cạnh tranh được trong chuỗi giá trị toàn cầu, yêu cầu quan trọng nhất về tác phong là gì?",
    options: ["Linh hoạt theo cảm tính cá nhân", "Làm việc theo đúng thời hạn, quy trình, minh bạch và có trách nhiệm", "Chờ đợi sự hỗ trợ từ cơ chế bao cấp", "Chỉ chú trọng số lượng hơn chất lượng"],
    correct: 1, explain: "Trong nền kinh tế hội nhập, doanh nghiệp và người lao động phải làm việc theo tác phong công nghiệp: đúng thời hạn, quy trình, minh bạch và liên tục cải tiến."
  },
  {
    q: "Đảng ta chủ trương giải pháp vĩ mô nào để khắc phục tận gốc sự thiếu hụt tác phong công nghiệp và tư duy manh mún?",
    options: ["Đổi mới căn bản, toàn diện giáo dục và đào tạo, chuyển từ truyền thụ kiến thức sang phát triển năng lực", "Giữ nguyên mô hình làng xã khép kín cổ truyền", "Khuyến khích tâm lý bình quân xã hội", "Chỉ xuất khẩu thô nông sản"],
    correct: 0, explain: "Đổi mới giáo dục giúp đào tạo nguồn nhân lực chất lượng cao, trang bị tư duy sáng tạo, kỹ năng công nghệ và tác phong chuyên nghiệp để tham gia thị trường quốc tế."
  },

  // World 2: Trọng quan hệ & Thượng tôn pháp luật
  {
    q: "Tâm lý 'trọng quan hệ cá nhân hơn nguyên tắc pháp lý' gây ra tác hại gì cho môi trường kinh tế hội nhập?",
    options: ["Tạo môi trường kinh doanh minh bạch", "Làm giảm niềm tin của đối tác quốc tế, tăng chi phí giao dịch vì cơ chế 'xin - cho'", "Khuyến khích các nhà đầu tư nước ngoài đổ vốn", "Nâng cao năng lực cạnh tranh quốc gia"],
    correct: 1, explain: "Sự nể nang, du di và tư duy 'quen biết' làm suy giảm tính minh bạch công bằng, khiến đối tác quốc tế mất niềm tin và làm tăng chi phí ẩn."
  },
  {
    q: "Đường lối vĩ mô nào của Đảng trực tiếp khắc phục tâm lý tùy tiện, nể nang và cơ chế 'xin - cho'?",
    options: ["Xây dựng Nhà nước pháp quyền XHCN và hoàn thiện thể chế kinh tế thị trường", "Phát triển các lễ hội truyền thống", "Duy trì mô hình kinh tế bao cấp", "Khuyến khích cạnh tranh không lành mạnh"],
    correct: 0, explain: "Xây dựng Nhà nước pháp quyền giúp pháp luật nghiêm minh, môi trường kinh doanh minh bạch và công bằng, hình thành văn hóa sống làm việc theo hiến pháp."
  },
  {
    q: "Hội nhập kinh tế quốc tế toàn diện đòi hỏi điều gì ở văn hóa quản lý và kinh doanh Việt Nam?",
    options: ["Văn hóa thượng tôn pháp luật, tôn trọng cam kết và đề cao trách nhiệm cá nhân", "Vận hành hợp đồng bằng sự linh hoạt cảm tính", "Xử lý công việc hoàn toàn dựa vào tình làng nghĩa xóm", "Ưu tiên lợi ích ngắn hạn trước mắt"],
    correct: 0, explain: "Một hợp đồng quốc tế cần quy trình rõ ràng, trách nhiệm cụ thể và văn hóa thượng tôn pháp luật chứ không thể dựa vào sự linh hoạt cảm tính."
  },

  // World 3: Tâm lý bình quân & Trọng dụng nhân tài
  {
    q: "Tâm lý bình quân, ngại nổi bật, sợ khác biệt dẫn tới hệ quả tiêu cực nào?",
    options: ["Thúc đẩy sáng tạo vượt bậc", "Triệt tiêu động lực đổi mới, khó hình thành nguồn nhân lực chất lượng cao", "Thu hút nhiều nhân tài quốc tế", "Nâng cao khả năng phản biện xã hội"],
    correct: 1, explain: "Nếu xã hội không khuyến khích người giỏi và sợ sự khác biệt thì sẽ triệt tiêu động lực sáng tạo, không thể tạo ra nhân tài."
  },
  {
    q: "Để thúc đẩy hội nhập, chúng ta cần chuyển dịch từ tâm lý bình quân sang văn hóa nào?",
    options: ["Văn hóa bao cấp", "Văn hóa trọng dụng nhân tài, đánh giá bằng năng lực và đóng góp thực tế", "Văn hóa sính ngoại độc tôn", "Văn hóa bảo thủ khép kín"],
    correct: 1, explain: "Cần chuyển dịch sang văn hóa trọng dụng nhân tài nhằm tạo môi trường công bằng cho các cá nhân xuất sắc phát huy năng lực chuyên môn."
  },
  {
    q: "Theo quan điểm của Đảng, giải pháp nào để phát huy tối đa tiềm năng của nguồn nhân lực Việt Nam?",
    options: ["Xây dựng Con người Việt Nam phát triển toàn diện, chuyên nghiệp, sáng tạo, có kỹ năng và biết hợp tác", "Đánh giá con người bằng bằng cấp hình thức", "Bắt buộc mọi cá nhân suy nghĩ rập khuôn giống nhau", "Cô lập nguồn lực trong nước"],
    correct: 0, explain: "In bối bảnh kinh tế quốc tế, con người Việt Nam vừa phải yêu nước, nhân ái, vừa phải chuyên nghiệp, sáng tạo và có khả năng cạnh tranh cao."
  },
  {
    q: "Hội nhập kinh tế quốc tế đòi hỏi nguồn nhân lực Việt Nam phải trang bị những phẩm chất gì cốt lõi?",
    options: ["Chỉ cần ngoại ngữ là đủ", "Năng lực chuyên môn, ngoại ngữ, tư duy phản biện và khả năng thích nghi cao", "Sự tự ti trước bạn bè quốc tế", "Tâm lý làm việc ngắn hạn"],
    correct: 1, explain: "Năng lực chuyên môn sâu đi kèm với ngoại ngữ, tư duy phản biện và thích nghi linh hoạt là chìa khóa hội nhập thành công."
  },

  // World 4: Bệnh hình thức & Tinh thần phản biện
  {
    q: "Bệnh hình thức và sính thành tích cản trở Việt Nam như thế nào trong chuỗi giá trị toàn cầu?",
    options: ["Giúp doanh nghiệp xây dựng uy tín thực chất", "Khiến sản phẩm khó tạo được vị thế bền vững vì chú trọng báo cáo đẹp hơn chất lượng thật", "Tăng cường năng suất lao động thực tế", "Đẩy mạnh tư duy đổi mới sáng tạo"],
    correct: 1, explain: "Hội nhập quốc tế đòi hỏi năng lực thật, sản phẩm thật, chất lượng thật. Bệnh hình thức chỉ tạo ra vỏ bọc ảo, không bền vững."
  },
  {
    q: "Hiểu như thế nào là đúng về 'Tinh thần phản biện' trong xã hội hiện đại?",
    options: ["Là sự phủ nhận, chống đối mù quáng tất cả mọi thứ", "Là khả năng nhìn ra vấn đề, chỉ ra điểm chưa đúng và đề xuất cách cải thiện", "Là đồng ý tuyệt đối với mọi báo cáo đẹp", "Là tâm lý ngại va chạm, né tránh tranh luận"],
    correct: 1, explain: "Phản biện mang tính xây dựng là chỉ ra cái sai và đề xuất giải pháp, một xã hội thiếu phản biện sẽ khó đổi mới và dễ lặp lại sai lầm."
  },
  {
    q: "Đảng chủ trương khắc phục bệnh hình thức, học thụ động thông qua giải pháp trọng tâm nào?",
    options: ["Tăng cường thi cử lấy bằng cấp", "Đổi mới căn bản, toàn diện giáo dục, chuyển sang phát triển phẩm chất và năng lực người học", "Tập trung làm đẹp các con số báo cáo thành tích", "Hạn chế quyền thảo luận của học sinh"],
    correct: 1, explain: "Giáo dục thực chất, lấy năng lực làm thước đo sẽ đẩy lùi triệt để bệnh bằng cấp và lối học thụ động, thiếu phản biện."
  },
  {
    q: "Để nâng cao sức cạnh tranh kinh tế, văn hóa phải đóng vai trò gì theo chủ trương của Đảng?",
    options: ["Chỉ nằm ở các lễ hội, nghệ thuật dân gian", "Trở thành sức mạnh nội sinh đi vào đời sống kinh tế, quản trị doanh nghiệp và ứng xử xã hội", "Tách rời hoàn toàn khỏi các hoạt động kinh tế", "Phục vụ mục đích sính ngoại thương mại"],
    correct: 1, explain: "Đảng chủ trương gắn phát triển văn hóa với kinh tế, chính trị, tạo môi trường làm việc chuyên nghiệp và kinh doanh trung thực."
  },

  // World 5: Bản lĩnh văn hóa (Chống Tự ti & Sính ngoại)
  {
    q: "Khi hội nhập quốc tế, hai thái cực sai lầm nào về tâm lý văn hóa thường xuất hiện?",
    options: ["Tự tin và cởi mở đón nhận tinh hoa", "Tự ti (cho rằng mình luôn thua kém) hoặc Sính ngoại (coi mọi giá trị bên ngoài đều tốt hơn)", "Thượng tôn pháp luật và giữ gìn bản sắc", "Chủ động giao lưu và bảo tồn tiếng nói"],
    correct: 1, explain: "Quá tự ti sẽ thiếu bản lĩnh, quá sính ngoại dễ đánh mất bản sắc văn hóa riêng. Cả hai thái cực đều gây hại cho quốc gia."
  },
  {
    q: "Phương châm cốt lõi của Đảng ta khi chủ động, tích cực hội nhập văn hóa quốc tế là gì?",
    options: ["Hội nhập nhưng không hòa tan, mở cửa nhưng không đánh mất mình", "Hòa tan hoàn toàn để dễ thích ứng", "Đóng cửa biên giới bảo thủ khép kín", "Coi mọi giá trị ngoại bang là tối thượng"],
    correct: 0, explain: "Đường lối của Đảng là hội nhập nhưng dựa trên nền tảng lợi ích dân tộc, giữ vững độc lập tự chủ và bản sắc văn hóa dân tộc."
  },
  {
    q: "Xây dựng nền văn hóa Việt Nam 'tiên tiến, đậm đà bản sắc dân tộc' nhằm mục đích gì?",
    options: ["Chỉ giữ lại các hủ tục lạc hậu cổ xưa", "Phù hợp xu thế hiện đại (tiên tiến) nhưng giữ gìn các giá trị bền vững như yêu nước, đoàn kết (bản sắc)", "Sao chép nguyên bản mô hình văn hóa nước ngoài", "Loại bỏ hoàn toàn yếu tố khoa học"],
    correct: 1, explain: "'Tiên tiến' là khoa học, tiến bộ; 'Đậm đà bản sắc' là cốt lõi dân tộc. Sự kết hợp này giúp khắc phục cả khuynh hướng bảo thủ lẫn sính ngoại."
  },
  {
    q: "Bản lĩnh văn hóa của thế hệ trẻ trong thời kỳ toàn cầu hóa được thể hiện qua hành động nào?",
    options: ["Tự tin, cởi mở, biết chọn lọc tinh hoa thế giới phù hợp với điều kiện Việt Nam", "Bài xích toàn bộ công nghệ nước ngoài", "Tôn sùng mù quáng thần tượng ngoại bang", "Nghi ngờ năng lực phát triển của dân tộc"],
    correct: 0, explain: "Bản lĩnh văn hóa yêu cầu người trẻ phải tự tin, cởi mở để học hỏi phương thức quản trị hiện đại nhưng không đánh mất mình."
  },

  // World 6: Đạo đức xã hội & Trách nhiệm công dân
  {
    q: "Biểu hiện tiêu cực nào về đạo đức xuất hiện trong nền kinh tế thị trường cản trở hình ảnh quốc gia?",
    options: ["Đạo đức kinh doanh trung thực", "Lối sống thực dụng, chạy theo lợi ích cá nhân ích kỷ, gian dối trong kinh doanh", "Ý thức trách nhiệm với cộng đồng", "Ứng xử văn minh trên không gian mạng"],
    correct: 1, explain: "Tâm lý thực dụng, gian dối thương mại và ứng xử thiếu văn hóa làm suy giảm nghiêm trọng uy tín con người Việt Nam trong mắt quốc tế."
  },
  {
    q: "Hội nhập kinh tế quốc tế không chỉ là xuất khẩu hàng hóa mà còn là tham gia vào chuẩn mực nào của thế giới?",
    options: ["Các chuẩn mực về đạo đức kinh doanh, trách nhiệm xã hội và môi trường", "Các quy luật cạnh tranh tiêu diệt lẫn nhau", "Cơ chế xin - cho trên quy mô toàn cầu", "Mô hình gia trưởng độc quyền"],
    correct: 0, explain: "Thế giới hiện đại đòi hỏi sự cam kết cao về bảo vệ môi trường, quyền lợi người lao động và đạo đức kinh doanh văn minh."
  },
  {
    q: "Đối với thế hệ trẻ và sinh viên, việc khắc phục các hạn chế văn hóa cần bắt đầu từ hành động nào?",
    options: ["Học tập nghiêm túc, làm việc đúng giờ, tư duy phản biện và giao tiếp văn minh", "Chờ đợi khi nào ra trường mới thực hiện", "Chỉ cần làm các báo cáo thành tích thật đẹp", "Làm việc tùy tiện theo sở thích cá nhân"],
    correct: 0, explain: "Khắc phục hạn chế văn hóa bắt đầu từ những việc gần nhất: rèn luyện tác phong công nghiệp (đúng giờ), thượng tôn pháp luật và nâng cao năng lực chuyên môn."
  },
  {
    q: "Mối quan hệ giữa sự phát triển văn hóa và phát triển kinh tế theo quan điểm của Đảng là gì?",
    options: ["Văn hóa đi sau và chỉ thụ hưởng thành quả kinh tế", "Văn hóa là nền tảng tinh thần, vừa là mục tiêu, vừa là động lực thúc đẩy kinh tế xã hội phát triển", "Kinh tế phát triển tự phát không cần văn hóa soi đường", "Văn hóa kìm hãm tiến trình công nghiệp hóa"],
    correct: 1, explain: "Đảng xác định văn hóa là nền tảng tinh thần của xã hội, phải gắn kết chặt chẽ với kinh tế, chính trị để trở thành sức mạnh nội sinh."
  }
];


// ===================== THIẾT KẾ BẢN ĐỒ CẢI TIẾN (GIẢM ĐỘ KHÓ) =====================
const levelDesigns = [
  // WORLD 1
  {
    groundPattern: [
      { start: 0, end: 1150, type: 1 },
      { start: 1150, end: 1330, type: 0 }, 
      { start: 1330, end: 2050, type: 1 },
      { start: 2050, end: 2230, type: 0 }, 
      { start: 2230, end: 3200, type: 1 }
    ],
    platforms: [
      { x: 350, y: 380, w: 160, h: 28 },
      { x: 650, y: 280, w: 160, h: 28 },
      { x: 1200, y: 350, w: 180, h: 28 }, 
      { x: 1550, y: 290, w: 180, h: 28 },
      { x: 2100, y: 340, w: 200, h: 28 }
    ],
    philBlocks: [
      { x: 410, y: 260, qIndex: 0, solved: false },
      { x: 1250, y: 230, qIndex: 1, solved: false }, 
      { x: 2180, y: 220, qIndex: 2, solved: false }  
    ],
    traps: [],
    monsters: [
      { x: 1550, y: 0, minX: 1400, maxX: 1750, speed: 0.8, name: "Quái Tư Duy Tiểu Nông", type: "normal", active: true }
    ]
  },
  // WORLD 2
  {
    groundPattern: [
      { start: 0, end: 600, type: 1 },
      { start: 600, end: 850, type: 0 }, 
      { start: 850, end: 1500, type: 1 },
      { start: 1500, end: 1800, type: 0 },
      { start: 1800, end: 2400, type: 1 },
      { start: 2400, end: 2650, type: 0 },
      { start: 2650, end: 3200, type: 1 }
    ],
    platforms: [
      { x: 200, y: 440, w: 110, h: 32 },
      { x: 350, y: 340, w: 110, h: 32 },
      { x: 500, y: 240, w: 110, h: 32 }, 
      { x: 950, y: 380, w: 160, h: 32 },
      { x: 1200, y: 260, w: 160, h: 32 },
      { x: 1900, y: 380, w: 170, h: 32 },
      { x: 2150, y: 260, w: 170, h: 32 },
      { x: 2750, y: 350, w: 180, h: 32 }
    ],
    philBlocks: [
      { x: 380, y: 220, qIndex: 3, solved: false },
      { x: 1250, y: 140, qIndex: 4, solved: false },
      { x: 2800, y: 230, qIndex: 5, solved: false }
    ],
    traps: [
      { x: 1000, y: 520, w: 100, h: 80, type: 'hole' }
    ],
    monsters: [
      { x: 1000, y: 0, minX: 900, maxX: 1150, speed: 1.3, name: "Quái Nể Nang", type: "normal", active: true },
      { x: 2000, y: 0, minX: 1850, maxX: 2100, speed: 1.5, name: "Quái Cơ Chế Xin-Cho", type: "normal", active: true }
    ]
  },
  // WORLD 3
  {
    groundPattern: [
      { start: 0, end: 400, type: 1 },
      { start: 400, end: 700, type: 0 },  
      { start: 700, end: 1300, type: 1 },
      { start: 1300, end: 1650, type: 0 },
      { start: 1650, end: 2200, type: 1 },
      { start: 2200, end: 2500, type: 0 },
      { start: 2500, end: 3200, type: 1 }
    ],
    platforms: [
      { x: 150, y: 420, w: 120, h: 32 },
      { x: 300, y: 310, w: 120, h: 32 },
      { x: 500, y: 220, w: 170, h: 32 }, 
      { x: 850, y: 380, w: 120, h: 32 },
      { x: 1050, y: 270, w: 120, h: 32 },
      { x: 1350, y: 190, w: 160, h: 32 },
      { x: 1750, y: 360, w: 130, h: 32 },
      { x: 1950, y: 260, w: 130, h: 32 },
      { x: 2250, y: 180, w: 150, h: 32 }
    ],
    philBlocks: [
      { x: 540, y: 100, qIndex: 6, solved: false },
      { x: 1070, y: 150, qIndex: 7, solved: false },
      { x: 1400, y: 80, qIndex: 8, solved: false },
      { x: 2300, y: 60, qIndex: 9, solved: false }
    ],
    traps: [
      { x: 900, y: 520, w: 80, h: 80, type: 'spike' },
      { x: 1800, y: 520, w: 80, h: 80, type: 'spike' }
    ],
    monsters: [
      { x: 850, y: 0, minX: 780, maxX: 1100, speed: 1.6, name: "Quái Tâm Lý Bình Quân", type: "normal", active: true },
      { x: 2650, y: 0, minX: 2550, maxX: 2800, speed: 1.5, name: "Quái Ngại Cạnh Tranh", type: "normal", active: true }
    ]
  },
  // WORLD 4
  {
    groundPattern: [
      { start: 0, end: 500, type: 1 },
      { start: 500, end: 800, type: 0 },  
      { start: 800, end: 1400, type: 1 },
      { start: 1400, end: 1800, type: 0 },
      { start: 1800, end: 2300, type: 1 },
      { start: 2300, end: 2600, type: 0 },
      { start: 2600, end: 3200, type: 1 }
    ],
    platforms: [
      { x: 250, y: 370, w: 140, h: 32 },
      { x: 600, y: 260, w: 140, h: 32 },
      { x: 900, y: 390, w: 120, h: 32 },
      { x: 1100, y: 290, w: 120, h: 32 },
      { x: 1300, y: 190, w: 120, h: 32 },
      { x: 1600, y: 350, w: 150, h: 32 },
      { x: 1900, y: 250, w: 130, h: 32 },
      { x: 2150, y: 160, w: 130, h: 32 },
      { x: 2700, y: 330, w: 150, h: 32 }
    ],
    philBlocks: [
      { x: 290, y: 250, qIndex: 10, solved: false },
      { x: 1100, y: 170, qIndex: 11, solved: false },
      { x: 1930, y: 130, qIndex: 12, solved: false },
      { x: 2750, y: 210, qIndex: 13, solved: false }
    ],
    traps: [
      { x: 1050, y: 520, w: 120, h: 80, type: 'hole' },
      { x: 2000, y: 520, w: 100, h: 80, type: 'spike' }
    ],
    monsters: [
      { x: 1150, y: 0, minX: 1000, maxX: 1300, speed: 1.8, name: "Quái Bệnh Hình Thức", type: "normal", active: true },
      { x: 1950, y: 0, minX: 1850, maxX: 2100, speed: 1.9, name: "Quái Sính Thành Tích", type: "normal", active: true }
    ]
  },
  // WORLD 5
  {
    groundPattern: [
      { start: 0, end: 300, type: 1 },
      { start: 300, end: 700, type: 0 },  
      { start: 700, end: 1100, type: 1 },
      { start: 1100, end: 1600, type: 0 },
      { start: 1600, end: 2000, type: 1 },
      { start: 2000, end: 2500, type: 0 },
      { start: 2500, end: 3200, type: 1 }
    ],
    platforms: [
      { x: 150, y: 380, w: 110, h: 32 },
      { x: 350, y: 290, w: 110, h: 32 },
      { x: 550, y: 200, w: 110, h: 32 },
      { x: 800, y: 380, w: 130, h: 32 },
      { x: 1000, y: 290, w: 130, h: 32 },
      { x: 1250, y: 200, w: 130, h: 32 },
      { x: 1450, y: 120, w: 130, h: 32 },
      { x: 1750, y: 350, w: 110, h: 32 },
      { x: 1950, y: 250, w: 110, h: 32 },
      { x: 2200, y: 170, w: 150, h: 32 }
    ],
    philBlocks: [
      { x: 170, y: 260, qIndex: 14, solved: false },
      { x: 1020, y: 170, qIndex: 15, solved: false },
      { x: 1770, y: 230, qIndex: 16, solved: false },
      { x: 2220, y: 50, qIndex: 17, solved: false }
    ],
    traps: [
      { x: 850, y: 520, w: 100, h: 80, type: 'spike' },
      { x: 1800, y: 520, w: 100, h: 80, type: 'hole' }
    ],
    monsters: [
      { x: 850, y: 0, minX: 750, maxX: 1000, speed: 2.0, name: "Quái Tâm Lý Tự Ti", type: "normal", active: true },
      { x: 1800, y: 0, minX: 1650, maxX: 1950, speed: 1.8, name: "Quái Sính Ngoại", type: "normal", active: true }
    ]
  },
  // WORLD 6
  {
    groundPattern: [
      { start: 0, end: 300, type: 1 },
      { start: 300, end: 600, type: 0 },  
      { start: 600, end: 900, type: 1 },
      { start: 900, end: 1300, type: 0 },
      { start: 1300, end: 1800, type: 1 },
      { start: 1800, end: 2200, type: 0 },
      { start: 2200, end: 3200, type: 1 }
    ],
    platforms: [
      { x: 100, y: 410, w: 120, h: 32 },
      { x: 220, y: 310, w: 120, h: 32 },
      { x: 400, y: 220, w: 140, h: 32 },
      { x: 700, y: 380, w: 120, h: 32 },
      { x: 1000, y: 250, w: 160, h: 32 },
      { x: 1400, y: 350, w: 140, h: 32 },
      { x: 1600, y: 240, w: 140, h: 32 },
      { x: 1950, y: 160, w: 170, h: 32 },
      { x: 2400, y: 350, w: 220, h: 32 }
    ],
    philBlocks: [
      { x: 120, y: 290, qIndex: 18, solved: false },
      { x: 730, y: 260, qIndex: 19, solved: false },
      { x: 1430, y: 230, qIndex: 20, solved: false },
      { x: 2450, y: 230, qIndex: 21, solved: false }
    ],
    traps: [
      { x: 750, y: 520, w: 100, h: 80, type: 'spike' },
      { x: 1500, y: 520, w: 100, h: 80, type: 'hole' },
      { x: 2700, y: 520, w: 120, h: 80, type: 'spike' }
    ],
    monsters: [
      { x: 750, y: 0, minX: 650, maxX: 880, speed: 2.2, name: "Quái Lối Sống Thực Dụng", type: "normal", active: true },
      { x: 1450, y: 0, minX: 1350, maxX: 1600, speed: 2.0, name: "Quái Gian Dối Kinh Doanh", type: "normal", active: true }
    ]
  }
];

// ===================== HỆ THỐNG ÂM THANH GIẢ LẬP RETRO =====================
const AudioEngine = {
  ctx: null,
  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
  },
  playTone(freq, type, duration, volume = 0.1) {
    this.init();
    if (!this.ctx) return;
    try {
      let osc = this.ctx.createOscillator();
      let gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      gain.gain.setValueAtTime(volume, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
      console.warn("Lỗi phát âm thanh:", e);
    }
  },
  playJump() {
    this.playTone(150, "square", 0.15, 0.15);
    setTimeout(() => this.playTone(300, "square", 0.2, 0.1), 50);
  },
  playCoin() {
    this.playTone(987.77, "sine", 0.08, 0.15);
    setTimeout(() => this.playTone(1318.51, "sine", 0.25, 0.15), 80);
  },
  playHit() {
    this.playTone(120, "sawtooth", 0.3, 0.2);
    setTimeout(() => this.playTone(60, "sawtooth", 0.4, 0.2), 100);
  },
  playShoot() {
    this.playTone(600, "triangle", 0.1, 0.15);
    setTimeout(() => this.playTone(300, "triangle", 0.15, 0.15), 50);
  },
  playCorrect() {
    this.playTone(523.25, "sine", 0.1, 0.15); 
    setTimeout(() => this.playTone(659.25, "sine", 0.1, 0.15), 100); 
    setTimeout(() => this.playTone(783.99, "sine", 0.3, 0.15), 200); 
  },
  playExplosion() {
    this.playTone(100, "sawtooth", 0.2, 0.25);
    this.playTone(50, "triangle", 0.3, 0.25);
  }
};

// ===================== THIẾT KẾ HIỆU ỨNG RASENGAN QUẢ CẦU TRI THỨC =====================
function updateProjectiles() {
  for (let i = activeProjectiles.length - 1; i >= 0; i--) {
    let proj = activeProjectiles[i];
    proj.x += proj.vx;
    proj.life--;

    let drawX = proj.x - cameraX;
    let drawY = proj.y;

    ctx.save();
    let outerGlow = ctx.createRadialGradient(drawX, drawY, 2, drawX, drawY, 35);
    outerGlow.addColorStop(0, 'rgba(56, 189, 248, 0.9)');  
    outerGlow.addColorStop(0.4, 'rgba(147, 197, 253, 0.4)'); 
    outerGlow.addColorStop(1, 'rgba(30, 58, 138, 0)');      
    ctx.fillStyle = outerGlow;
    ctx.beginPath();
    ctx.arc(drawX, drawY, 40, 0, Math.PI * 2);
    ctx.fill();

    let innerCore = ctx.createRadialGradient(drawX, drawY, 0, drawX, drawY, 14);
    innerCore.addColorStop(0, '#ffffff'); 
    innerCore.addColorStop(0.7, '#e0f2fe');
    innerCore.addColorStop(1, '#0284c7');
    ctx.fillStyle = innerCore;
    ctx.beginPath();
    ctx.arc(drawX, drawY, 15, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    let waveRadius = 18 + Math.sin(gameFrame * 0.4) * 4;
    ctx.arc(drawX, drawY, waveRadius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();

    if (currentLevel && currentLevel.monsters) {
      currentLevel.monsters.forEach(m => {
        if (m.active !== false) { 
          let mCenterX = m.x + 16;
          let mCenterY = 520 - (m.y || 0) - 16;
          let dist = Math.hypot(proj.x - mCenterX, proj.y - mCenterY);
          
          if (dist < 32) { 
            m.active = false; 
            proj.life = 0; 
            score += 150; 
            scoreDisplay.textContent = score;
            updateHighScore();
            AudioEngine.playExplosion();
            createExplosionParticles(mCenterX, mCenterY);
          }
        }
      });
    }

    if (proj.life <= 0 || drawX < -100 || drawX > viewportWidth + 100) {
      activeProjectiles.splice(i, 1);
    }
  }
}

// ===================== KHỞI TẠO TRẠNG THÁI =====================
let currentWorld = 0;
let lives = 3;
let score = 0;
let coins = 0;
let hasShield = false;
let hasKamehameha = false; 
let hasDoubleJump = false;

let marioX = 80;
let marioY = 0;
let velocityY = 0;
let onGround = true;
let lastDirection = "right"; 
let jumpCount = 0; 
let skywalkEffects = []; 
let velX = 0;
const gravity = 0.5;
const jumpForce = -13.5;
const accel = 0.5;
const maxSpeed = 4.2;
const friction = 0.85;
let weatherParticles = [];
let isQuestionActive = false;
let canMove = false;
let currentLevel = null;
let activeQuestionIndex = null;
let activeProjectiles = [];
let screenShake = 0; 
let cameraX = 0;
const viewportWidth = 900;
const worldWidth = 3200;
const keys = {};
let gameFrame = 0;

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const questionBox = document.getElementById('question-box');
const questionText = document.getElementById('question-text');
const optionsDiv = document.getElementById('options');
const livesDisplay = document.getElementById('lives-display');
const coinsDisplay = document.getElementById('coins-display');
const scoreDisplay = document.getElementById('score-display');
const bestDisplay = document.getElementById('best-display');
const worldDisplay = document.getElementById('world-display');
const message = document.getElementById('message');
const worldTransition = document.getElementById('world-transition');
const endScreen = document.getElementById('end-screen');
const shopScreen = document.getElementById('shop-screen');

let highscore = localStorage.getItem('hoiNhapHighScore') || 0;
bestDisplay.textContent = highscore;

function updateHighScore() {
  if (score > highscore) {
    highscore = score;
    localStorage.setItem('hoiNhapHighScore', highscore);
    bestDisplay.textContent = highscore;
  }
}

function updateShopUI() {
  shopScreen.innerHTML = `
    <div class="shop-content pixel-border" style="background:#1e293b; color: white; padding: 20px; max-width: 400px; margin: 80px auto; text-align: center; border: 4px solid #facc15;">
      <h2 style="color: #facc15; font-family: 'Chakra Petch'; margin-top: 0;">🏪 CỬA HÀNG BẢO BỐI LÝ LUẬN</h2>
      <p style="font-size: 13px;">Dùng Xu Tri Thức tích lũy được từ các đáp án đúng để đổi trang bị hội nhập!</p>
      <hr style="border-color: #334155; margin: 15px 0;">
      
      <div style="display: flex; flex-direction: column; gap: 12px; align-items: stretch;">
        <div style="display: flex; justify-content: space-between; align-items: center; background: #0f172a; padding: 8px 12px; border-radius: 6px;">
          <div style="text-align: left;">
            <div style="font-weight: bold;">❤️ Thêm Sinh Mệnh</div>
            <div style="font-size: 11px; color: #94a3b8;">Hồi phục 1 trái tim bản lĩnh</div>
          </div>
          <button onclick="buyItem('heart', 100)" style="background: #ef4444; color: white; border: none; padding: 6px 12px; cursor: pointer; border-radius: 4px; font-weight: bold;">100 Xu</button>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; background: #0f172a; padding: 8px 12px; border-radius: 6px;">
          <div style="text-align: left;">
            <div style="font-weight: bold;">🛡️ Khiên Thượng Tôn Pháp Luật</div>
            <div style="font-size: 11px; color: #94a3b8;">Đỡ 1 lần va chạm quái vật tiêu cực và đỡ 1 lầ n trả lời sai</div>
          </div>
          <button onclick="buyItem('shield', 150)" style="background: #3b82f6; color: white; border: none; padding: 6px 12px; cursor: pointer; border-radius: 4px; font-weight: bold;">150 Xu</button>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; background: #0f172a; padding: 8px 12px; border-radius: 6px;">
          <div style="text-align: left;">
            <div style="font-weight: bold;">👟 Giày SkyWalk Phản Biện</div>
            <div style="font-size: 11px; color: #94a3b8;">Nhảy liên tiếp 2 lần vượt vực thẳm bảo thủ</div>
          </div>
          <button id="buy-jump-btn" onclick="buyItem('double_jump', 120)" style="background: #eab308; color: black; border: none; padding: 6px 12px; cursor: pointer; border-radius: 4px; font-weight: bold;">
            ${hasDoubleJump ? "Đã sở hữu" : "120 Xu"}
          </button>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; background: #0f172a; padding: 8px 12px; border-radius: 6px;">
          <div style="text-align: left;">
            <div style="font-weight: bold;">🌀 Quả Cầu Tri Thức</div>
            <div style="font-size: 11px; color: #94a3b8;">Nhấn <kbd>J</kbd> bắn cầu năng lượng phá vỡ ngụy biện</div>
          </div>
          <button id="buy-kame-btn" onclick="buyItem('rasengan', 150)" style="background: #06b6d4; color: white; border: none; padding: 6px 12px; cursor: pointer; border-radius: 4px; font-weight: bold;">
            ${hasKamehameha ? "Đã sở hữu" : "150 Xu"}
          </button>
        </div>
      </div>

      <button id="close-shop-btn" style="margin-top: 20px; background: #475569; color: white; border: none; padding: 8px 20px; cursor: pointer; font-weight: bold; width: 100%; border-radius: 4px;">Quay lại (Phím P)</button>
    </div>
  `;
  document.getElementById('close-shop-btn').addEventListener('click', toggleShop);
}

document.getElementById('start-btn').addEventListener('click', () => {
  AudioEngine.init();
  startGame();
});
document.getElementById('shop-toggle-btn').addEventListener('click', toggleShop);

function startGame() {
  window.focus();
  startScreen.style.display = 'none';
  gameScreen.style.display = 'block';
  updateShopUI();
  loadWorld(0);
  requestAnimationFrame(gameLoop);
}

function applyWorldTheme() {
  document.body.classList.forEach((cls) => {
    if (cls.startsWith('theme-world-')) {
      document.body.classList.remove(cls);
    }
  });
  document.body.classList.add(`theme-world-${currentWorld}`);
}

function loadWorld(worldIdx) {
  currentWorld = worldIdx;
  applyWorldTheme();
  marioX = 80;
  marioY = 0;
  velocityY = 0;
  velX = 0;
  onGround = true;
  cameraX = 0;
  isQuestionActive = false;
  activeProjectiles = []; 
  weatherParticles = [];

  for (let i = 0; i < 30; i++) {
    weatherParticles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 1,
      vy: Math.random() * 1 + 0.5,
      vx: (Math.random() - 0.5) * 0.5
    });
  }

  currentLevel = JSON.parse(JSON.stringify(levelDesigns[worldIdx]));
  if (currentLevel.monsters) {
    currentLevel.monsters.forEach(m => {
      m.active = true; 
    });
  }

  worldDisplay.textContent = '🌍 Màn ' + (worldIdx + 1);
  showWorldTransition(worldIdx);

  setTimeout(function () {
    canMove = true;
  }, 2050);
}

function showWorldTransition(idx) {
  canMove = false;
  worldTransition.style.display = 'flex';
  document.getElementById('transition-num').textContent = 'WORLD ' + (idx + 1);
  document.getElementById('transition-name').textContent = worlds[idx].name;
  setTimeout(function () {
    worldTransition.style.display = 'none';
  }, 2000);
}

// ===================== HỆ THỐNG QUÁI VẬT & VA CHẠM =====================
function updateMonsters() {
  if (!currentLevel || !currentLevel.monsters) return;

  currentLevel.monsters.forEach(m => {
    if (m.active === false) return;

    m.x += m.speed;
    if (m.x > m.maxX || m.x < m.minX) {
      m.speed = -m.speed; 
    }

    let mLeft = marioX;
    let mRight = marioX + 38;
    let mBottom = 520 - marioY;
    let mTop = mBottom - 56;
    const size = 38; 
    const monsterY = 520 - (m.y || 0); 

    if (mRight > m.x && mLeft < m.x + size && mBottom > monsterY - size && mTop < monsterY) {
      marioHit();
    }
  });
}

let explosionParticles = [];
function createExplosionParticles(x, y) {
  for (let i = 0; i < 15; i++) {
    explosionParticles.push({
      x: x,
      y: y,
      vx: (Math.random() - 0.5) * 8,
      vy: (Math.random() - 0.5) * 8,
      radius: Math.random() * 4 + 2,
      color: Math.random() > 0.5 ? '#38bdf8' : '#ef4444',
      alpha: 1,
      life: 30
    });
  }
}

function updateExplosionParticles() {
  for (let i = explosionParticles.length - 1; i >= 0; i--) {
    let p = explosionParticles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.alpha -= 1 / p.life;

    ctx.save();
    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x - cameraX, p.y, p.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (p.alpha <= 0) {
      explosionParticles.splice(i, 1);
    }
  }
}

function fireRasengan() {
  if (!hasKamehameha) return;
  let pX = marioX + (lastDirection === "right" ? 38 : -5);
  let pY = 520 - marioY - 28;
  let velX = lastDirection === "right" ? 5.5 : -5.5;

  AudioEngine.playShoot();
  activeProjectiles.push({ x: pX, y: pY, vx: velX, life: 180 });
}

function marioHit() {
  screenShake = 15;
  AudioEngine.playHit();
  if (hasShield) {
    hasShield = false;
    canMove = false;
    showMessage("🛡️ KHIÊN LUẬT PHÁP ĐÃ VỠ!<br>Bảo bối lý luận cứu bạn một bàn thua trước tư duy tiêu cực.");
    marioX -= 80; 
    marioY = 0;
    velX = 0;
    setTimeout(() => {
      message.classList.remove('show');
      canMove = true;
    }, 2000);
  } else {
    canMove = false;
    lives--;
    updateLives();
    showMessage("💀 BỊ TRẦM TÍCH VĂN HÓA TIÊU CỰC CẢN TRỞ!<br>Thói quen cũ đã làm lung lay ý chí hội nhập của bạn.");
    marioX = Math.max(80, marioX - 120); 
    marioY = 0;
    velX = 0;
    setTimeout(() => {
      message.classList.remove('show');
      if (lives <= 0) {
        gameOver();
      } else {
        canMove = true;
      }
    }, 2000);
  }
}

// ===================== HÀM VẼ ĐỒ HỌA CANVAS (2D ART) =====================
function drawMonsters() {
  if (!currentLevel || !currentLevel.monsters) return;
  ctx.save();
  ctx.translate(-cameraX, 0);

  currentLevel.monsters.forEach(m => {
    if (m.active === false) return;
    const name = m.name || "Hạn chế";
    const x = m.x;
    const y = 520 - (m.y || 0) - 38; 
    const size = 38;

    ctx.shadowBlur = 8;
    ctx.shadowColor = "rgba(244, 63, 94, 0.6)";
    ctx.fillStyle = "#9f1239";
    ctx.fillRect(x, y, size, size);

    // Mắt đỏ quái vật
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(x + 6, y + 10, 8, 8);
    ctx.fillRect(x + 24, y + 10, 8, 8);
    ctx.fillStyle = "#ff0000";
    ctx.fillRect(x + (m.speed > 0 ? 10 : 6), y + 12, 4, 4);
    ctx.fillRect(x + (m.speed > 0 ? 28 : 24), y + 12, 4, 4);

    ctx.shadowBlur = 0;
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 11px Arial";
    ctx.textAlign = "center";
    ctx.fillText(name, x + size/2, y - 8);
  });
  ctx.restore();
}

function drawBackground() {
  const theme = worlds[currentWorld];
  const skyGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  skyGrad.addColorStop(0, theme.skyColor1);
  skyGrad.addColorStop(0.7, theme.skyColor2);
  skyGrad.addColorStop(1, '#020617');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "rgba(255, 255, 255, 0.25)";
  const cloudOffsets = [300, 900, 1600, 2500];
  cloudOffsets.forEach((cx, i) => {
    let finalX = (cx - cameraX * 0.3) % 1100 - 100;
    drawPixelCloud(finalX, 80 + (i % 2) * 40);
  });

  ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
  weatherParticles.forEach(p => {
    p.y += p.vy; p.x += p.vx;
    if (p.y > canvas.height) { p.y = 0; p.x = Math.random() * canvas.width; }
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
  });
}

function drawPixelCloud(x, y) {
  ctx.fillRect(x, y, 90, 25);
  ctx.fillRect(x + 15, y - 10, 60, 10);
}

function drawMap() {
  const theme = worlds[currentWorld];
  ctx.save();
  ctx.translate(-cameraX, 0);

  currentLevel.groundPattern.forEach(g => {
    if (g.type === 1) {
      let gGrad = ctx.createLinearGradient(g.start, 520, g.start, 600);
      gGrad.addColorStop(0, theme.groundTop);
      gGrad.addColorStop(1, theme.groundBottom);
      ctx.fillStyle = gGrad;
      ctx.fillRect(g.start, 520, g.end - g.start, 80);
      ctx.fillStyle = theme.accent;
      ctx.fillRect(g.start, 520, g.end - g.start, 8);
    } else {
      let wGrad = ctx.createLinearGradient(g.start, 520, g.start, 600);
      wGrad.addColorStop(0, theme.waterTop);
      wGrad.addColorStop(1, theme.waterBottom);
      ctx.fillStyle = wGrad;
      ctx.fillRect(g.start, 520, g.end - g.start, 80);
      ctx.fillStyle = "rgba(255,255,255,0.4)";
      ctx.fillRect(g.start, 520, g.end - g.start, 4);
    }
  });

  currentLevel.traps.forEach((trap) => {
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(trap.x, trap.y, trap.w, trap.h);
  });

  currentLevel.platforms.forEach(p => {
    ctx.fillStyle = theme.platformTop;
    ctx.fillRect(p.x, p.y, p.w, p.h);
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 3;
    ctx.strokeRect(p.x, p.y, p.w, p.h);
  });

  currentLevel.philBlocks.forEach((b) => {
    let bounce = Math.sin(gameFrame * 0.08) * 4;
    ctx.fillStyle = b.solved ? '#06b6d4' : theme.block;
    ctx.fillRect(b.x, b.y + bounce, 44, 44);
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 4;
    ctx.strokeRect(b.x, b.y + bounce, 44, 44);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(b.solved ? '💎' : '🇻🇳', b.x + 22, b.y + 22 + bounce);
  });

  let flagX = 3100;
  ctx.fillStyle = '#64748b';
  ctx.fillRect(flagX, 220, 8, 300);
  ctx.fillStyle = theme.flag;
  ctx.fillRect(flagX + 8, 220, 50, 40);

  ctx.restore();
}

function drawPlayer() {
  ctx.save();
  ctx.translate(marioX - cameraX, 520 - marioY - 56);
  if (lastDirection === "left") { ctx.translate(38, 0); ctx.scale(-1, 1); }

  // Vẽ hình dáng sinh viên mặc áo cam đeo kính công nghệ
  ctx.fillStyle = '#c2410c';
  ctx.fillRect(4, 20, 30, 18);
  ctx.fillStyle = '#fed7aa';
  ctx.fillRect(7, 8, 24, 12);
  ctx.fillStyle = '#38bdf8'; // Kính cận tri thức
  ctx.fillRect(16, 10, 12, 4);
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(8, 38, 22, 14);

  if (hasShield) {
    ctx.strokeStyle = `rgba(56, 189, 248, 0.6)`;
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(19, 26, 32, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.restore();
}

// ===================== VÒNG LẶP GAME VẬT LÝ =====================
function gameLoop() {
  gameFrame++;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.save();
  if (screenShake > 0) {
    ctx.translate((Math.random() - 0.5) * screenShake, (Math.random() - 0.5) * screenShake);
    screenShake *= 0.9;
  }

  drawBackground();
  drawMap();

  if (canMove && !isQuestionActive) {
    let isMoving = false;
    if (keys['ArrowRight'] || keys['d'] || keys['D']) {
      velX = Math.min(velX + accel, maxSpeed); lastDirection = "right"; isMoving = true;
    }
    if (keys['ArrowLeft'] || keys['a'] || keys['A']) {
      velX = Math.max(velX - accel, -maxSpeed); lastDirection = "left"; isMoving = true;
    }
    if (!isMoving) { velX *= friction; if (Math.abs(velX) < 0.1) velX = 0; }

    marioX += velX;
    marioX = Math.max(10, Math.min(marioX, 3150));

    if (keys[' '] || keys['ArrowUp'] || keys['w'] || keys['W']) {
      let maxJumps = hasDoubleJump ? 2 : 1;
      if (onGround || jumpCount < maxJumps) {
        AudioEngine.playTone(150, "square", 0.1, 0.1);
        velocityY = jumpForce; onGround = false; jumpCount++; 
      }
      keys[' '] = false; keys['ArrowUp'] = false; keys['w'] = false; keys['W'] = false;
    }

    velocityY += gravity; marioY -= velocityY;
    let currentMarioBottom = 520 - marioY;
    let stoodOnPlatform = false;

    currentLevel.platforms.forEach(p => {
      if (marioX + 38 > p.x && marioX < p.x + p.w) {
        if (velocityY >= 0 && currentMarioBottom >= p.y && currentMarioBottom - velocityY <= p.y + 12) {
          marioY = 520 - p.y; velocityY = 0; onGround = true; jumpCount = 0; stoodOnPlatform = true;
        }
      }
    });

    if (!stoodOnPlatform && currentMarioBottom >= 520) {
      if (isPositionOnLand(marioX + 6) || isPositionOnLand(marioX + 32)) {
        marioY = 0; velocityY = 0; onGround = true; jumpCount = 0; 
      } else if (currentMarioBottom >= 525) {
        fallIntoWater();
      }
    }

    if (marioX > viewportWidth / 2 && marioX < worldWidth - (viewportWidth / 2)) {
      cameraX = marioX - (viewportWidth / 2);
    }
    checkCollisions();
  }

  updateMonsters();
  updateProjectiles();
  updateExplosionParticles();
  drawMonsters(); 
  drawPlayer();
  ctx.restore();
  requestAnimationFrame(gameLoop);
}

function getSafeGroundX(currentX) {
  return currentX > 1500 ? 1700 : 200;
}

function fallIntoWater() {
  if (!canMove) return; 
  canMove = false; velX = 0;
  AudioEngine.playHit();
  
  showMessage("⚠️ RƠI VÀO CẠM BẪY VĂN HÓA LẠC HẬU!<br>Bản lĩnh học thuật giúp bạn làm lại từ đầu.");
  setTimeout(() => {
    lives--; updateLives();
    if (lives <= 0) { gameOver(); } else {
      marioX = getSafeGroundX(marioX); marioY = 180; velocityY = 0;
      message.classList.remove('show'); canMove = true;
    }
  }, 2000);
}

function checkCollisions() {
  if (marioX >= 3080) {
    let hasUnsolvedQuestion = currentLevel.philBlocks.some(b => !b.solved);
    if (hasUnsolvedQuestion) {
      canMove = false; velX = 0; marioX = 3000;
      showMessage("⚠️ CHƯA ĐỦ ĐIỀU KIỆN HỘI NHẬP!<br>Hãy cụng đầu vào các Hộp Tri Thức để tiếp thu Đường lối vĩ mô!");
      setTimeout(() => { message.classList.remove('show'); canMove = true; }, 2500);
    } else {
      canMove = false; velX = 0;
      showMessage("🏆 BẬT TUNG RÀO CẢN THÀNH CÔNG!<br>Tiến vào Ải tư tưởng tiếp theo.");
      AudioEngine.playCorrect();
      setTimeout(function () {
        message.classList.remove('show');
        if (currentWorld < worlds.length - 1) { loadWorld(currentWorld + 1); } else { gameWin(); }
      }, 2000);
    }
    return;
  }

  currentLevel.philBlocks.forEach((b, idx) => {
    if (b.solved) return;
    if (marioX + 38 > b.x && marioX < b.x + 44 && 520 - marioY - 56 <= b.y + 44 && 520 - marioY >= b.y) {
      canMove = false; velX = 0;
      for (let k in keys) keys[k] = false;
      activeQuestionIndex = b.qIndex;
      showQuestion(b.qIndex, true);
    }
  });
}

function showQuestion(qIdx, isNewQuestion = false) {
  isQuestionActive = true;
  const q = questions[qIdx] || questions[0];
  questionText.innerHTML = `<span style="color:#fbbf24; font-weight: bold;">🇻🇳 ĐƯỜNG LỐI PHÁT TRIỂN CỦA ĐẢNG</span><br><br>${q.q}`;
  optionsDiv.innerHTML = '';
  
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn pixel-border';
    btn.textContent = ['A','B','C','D'][i] + '. ' + opt;
    btn.addEventListener('click', function () { answerQuestion(i, btn, q); });
    optionsDiv.appendChild(btn);
  });
  questionBox.style.display = 'block';
}

function answerQuestion(selectedIdx, btn, q) {
  const buttons = optionsDiv.querySelectorAll('.option-btn');
  buttons.forEach(b => b.disabled = true);

  if (selectedIdx === q.correct) {
    btn.classList.add('correct'); 
    AudioEngine.playCoin();
    score += 100; 
    coins += 50;
    scoreDisplay.textContent = score;
    coinsDisplay.textContent = coins; 
    updateHighScore();

    currentLevel.philBlocks.forEach(b => { 
      if (b.qIndex === activeQuestionIndex) b.solved = true; 
    });

    setTimeout(() => {
      questionBox.style.display = 'none'; 
      showMessage("✅ ĐÁP ÁN CHÍNH XÁC!<br>Bạn đã làm chủ đường lối lý luận vĩ mô. +50 Xu.");
      setTimeout(() => { 
        message.classList.remove('show'); 
        isQuestionActive = false; 
        canMove = true; 
      }, 1500);
    }, 800);
  } else {
    btn.classList.add('wrong'); 
    buttons[q.correct].classList.add('correct');
    AudioEngine.playHit();
    screenShake = 10;

    // === ĐOẠN ĐÃ ĐƯỢC SỬA LỖI: Ưu tiên trừ Khiên trước, không trừ mạng ===
    if (hasShield) {
      hasShield = false; // Vỡ khiên
      setTimeout(() => {
        questionBox.style.display = 'none';
        showMessage(`🛡️ KHIÊN PHÁP LUẬT ĐÃ ĐỠ ĐÒN VÀ BỊ VỠ!<br><span style="font-size:12px; color:#facc15;">Giải thích: ${q.explain}</span>`);
        
        setTimeout(() => {
          message.classList.remove('show');
          isQuestionActive = false;
          canMove = true; // Cho phép đi tiếp mà không bắt trả lời lại hay mất mạng
        }, 4000);
      }, 800);
    } else {
      // Nếu không có khiên mới trừ mạng
      lives--; 
      updateLives(); // Cập nhật ngay lập tức số tim trên màn hình

      setTimeout(() => {
        questionBox.style.display = 'none';
        showMessage(`❌ NHẬN THỨC SAI LỆCH VÀ MẤT 1 MẠNG!<br><span style="font-size:12px; color:#ef4444;">Giải thích: ${q.explain}</span>`);

        setTimeout(() => {
          message.classList.remove('show');
          if (lives <= 0) { 
            gameOver(); 
          } else { 
            showQuestion(activeQuestionIndex, false); // Bắt trả lời lại câu đó
          }
        }, 4000);
      }, 800);
    }
  }
}

function toggleShop() {
  if (isQuestionActive) return;
  if (shopScreen.style.display === 'block') { shopScreen.style.display = 'none'; canMove = true; } 
  else { updateShopUI(); shopScreen.style.display = 'block'; canMove = false; }
}

function buyItem(itemType, cost) {
  if (coins < cost) { alert("Không đủ Xu Tri Thức!"); return; }
  if (itemType === 'double_jump' && !hasDoubleJump) { hasDoubleJump = true; coins -= cost; }
  else if (itemType === 'rasengan' && !hasKamehameha) { hasKamehameha = true; coins -= cost; }
  else if (itemType === 'shield' && !hasShield) { hasShield = true; coins -= cost; }
  else if (itemType === 'heart') { lives++; coins -= cost; updateLives(); }
  coinsDisplay.textContent = coins; updateShopUI();
}

function updateLives() {
  let hearts = '';
  for (let i = 0; i < lives; i++) hearts += '❤️';
  for (let i = lives; i < 3; i++) hearts += '🖤';
  livesDisplay.innerHTML = hearts;
}

function showMessage(text) { message.innerHTML = text; message.classList.add('show'); }
function gameOver() { endScreen.style.display = 'flex'; document.getElementById('end-title').textContent = '💀 THẤT BẠI TRONG HỘI NHẬP'; document.getElementById('end-score').textContent = 'Điểm tư tưởng: ' + score; }
function gameWin() { endScreen.style.display = 'flex'; document.getElementById('end-title').textContent = '🏆 SINH VIÊN TOÀN CẦU THÀNH CÔNG!'; document.getElementById('end-score').textContent = 'Bạn đã vượt qua mọi rào cản văn hóa lạc hậu để hội nhập thành công!'; }

window.addEventListener('keydown', function (e) {
  // Chỉ chặn cuộn trang khi người chơi đang tương tác với game (start screen đã ẩn)
  const startScreen = document.getElementById('start-screen');
  const isPlaying = startScreen && startScreen.style.display === 'none';
  if (isPlaying && [' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'W'].indexOf(e.key) > -1) {
    e.preventDefault();
  }
  keys[e.key] = true;
  if ((e.key === 'j' || e.key === 'J') && hasKamehameha && canMove) fireRasengan();
  if (e.key === 'p' || e.key === 'P') toggleShop();
});
window.addEventListener('keyup', function (e) { keys[e.key] = false; });
function isPositionOnLand(x) {
  const pattern = currentLevel.groundPattern.find(g => x >= g.start && x <= g.end);
  return pattern ? pattern.type === 1 : true;
}