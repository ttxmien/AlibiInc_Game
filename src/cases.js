export const PROLOGUE_STORY = {
  title: 'HỒ SƠ SÁNG LẬP: ALIBI INC.',
  subtitle: 'Không ai đưa sẵn danh sách manh mối — bạn phải tự bước vào hiện trường và ghép từng mảnh sự thật.',
  chapters: [
    {
      tag: 'CHƯƠNG 01 • HIỆN TRƯỜNG MÙ',
      text: 'Khi nhận hợp đồng, hồ sơ ban đầu gần như trống trơn. Bạn phải điều khiển đặc vụ cầm đèn soi 3D đi lục soát từng ngóc ngách hiện trường để phát hiện manh mối ẩn.'
    },
    {
      tag: 'CHƯƠNG 02 • MẠNG LƯỚI LOGIC',
      text: 'Tìm được manh mối mới chỉ là bước một. Trên Bảng Ghép Logic, bạn phải tự nối từng mảnh bằng chứng với đúng phương án ngụy tạo và giải quyết các ràng buộc chéo.'
    },
    {
      tag: 'CHƯƠNG 03 • CÁI GIÁ CỦA SỰ HOÀN HẢO',
      text: 'Bỏ sót một vật chứng trong góc khuất hoặc ghép sai mối liên kết thời gian – không gian, toàn bộ kịch bản sẽ sụp đổ trước mặt thanh tra.'
    }
  ]
};

export const UPGRADES = [
  {
    id: 'scanner_lens',
    name: 'Kính Quét Pháp Y UV',
    cost: 15000,
    tag: '+55% TẦM QUÉT 3D',
    desc: 'Mở rộng bán kính đèn soi hiện trường giúp phát hiện vật chứng từ xa dễ dàng hơn.',
  },
  {
    id: 'deepfake_suite',
    name: 'Deepfake AI v4',
    cost: 18000,
    tag: '-25% CHI PHÍ TECH',
    desc: 'Giảm 25% phí toàn bộ nghiệp vụ Công nghệ.',
  },
  {
    id: 'dirty_cop',
    name: 'Nội Gián Sở Cảnh Sát',
    cost: 25000,
    tag: '+15% NGƯỠNG AN TOÀN',
    desc: 'Trần nghi ngờ tăng lên 115% khi đối chất.',
  }
];

export const CASES = [
  {
    id: 'CASE-01',
    codename: 'ĐÊM MƯA CẢNG SỐ 4',
    sceneType: 'RAINY_PORT',
    sceneLabel: '00:15 AM • SA BÀN 3D BẾN CẢNG ĐÔNG',
    investigationBrief: 'Hiện trường Cảng Số 4 có 4 dấu vết bị bỏ lại trong đêm mưa. Hãy di chuyển đặc vụ quanh các container, trạm thu phí mô phỏng và cột phát sóng để thu thập đủ bằng chứng.',
    client: {
      name: 'Marcus Vance',
      role: 'Giám đốc Tài chính Kestrel',
      quote: '“Tôi chỉ nhớ mình cạy két lấy ổ cứng rồi chạy thục mạng dưới mưa... Hãy lục soát hiện trường xem tôi đã để lại những gì!”',
      avatarSeed: 'marcus'
    },
    storyBeats: [
      {
        speaker: 'CỐT TRUYỆN',
        line: '21:40 — Mưa xối xả trên mặt vịnh. Ổ cứng chứa sổ sách kế toán ngầm của Kestrel biến mất khỏi két sắt Cảng Số 4.'
      },
      {
        speaker: 'MARCUS VANCE',
        line: '“Tôi hoảng quá nên không nhớ hết mình đã làm rơi hay lướt qua những thiết bị nào. Đừng để sót bất kỳ dấu vết nào ngoài kia!”'
      },
      {
        speaker: 'NHIỆM VỤ CỦA BẠN',
        line: '1) Di chuyển nhân vật trong không gian 3D để tìm và thu thập 4 manh mối ẩn. 2) Tự ghép nối từng manh mối với phương án ngụy tạo tương ứng.'
      }
    ],
    aftermathSuccess: 'Marcus nhấp ly cà phê nguội, mỉm cười nhạt khi bản tin sáng đọc nhầm biển số xe. Mọi mắt xích thời gian khớp không kẽ hở.',
    aftermathFail: 'Còi xe tuần tra rít lên ngoài cửa sổ. Một manh mối chưa được xử lý hoặc ghép sai logic đã bán đứng Marcus.',
    difficulty: 'CƠ BẢN',
    payout: 30000,
    heatGain: 12,
    routeSummary: 'Khu Tây (Skybar 28km) ◄── Cầu Rồng (12km) ──► Kho Cảng (0km)',
    clues: [
      {
        id: 'c1_toll',
        code: 'MANH MỐI #A1',
        time: '21:50',
        place: 'Trạm Thu Phí Cầu Rồng (Góc Tây Bắc)',
        title: 'Vé Điện Tử E-Pass',
        shortHint: 'Xe 43A-998.12 chạy hướng ra Cảng lúc 21:50.',
        propType: 'BARRIER',
        severity: 40,
        pos3D: [-4.2, 0, -3.5]
      },
      {
        id: 'c1_cam',
        code: 'MANH MỐI #A2',
        time: '22:15',
        place: 'Cổng Kho Container (Góc Đông Bắc)',
        title: 'Băng Hình Camera Cổng',
        shortHint: 'Bóng người 1m82 áo đen rời kho lúc 22:15.',
        propType: 'CCTV',
        severity: 45,
        pos3D: [4.3, 0, -3.2]
      },
      {
        id: 'c1_gps',
        code: 'MANH MỐI #A3',
        time: '22:15',
        place: 'Trạm Phát Sóng BTS (Góc Tây Nam)',
        title: 'Định Vị Sóng Điện Thoại',
        shortHint: 'SIM Marcus bắt sóng cách cảng 300m.',
        propType: 'ANTENNA',
        severity: 35,
        pos3D: [-3.8, 0, 3.6]
      },
      {
        id: 'c1_card',
        code: 'MANH MỐI #A4',
        time: '22:18',
        place: 'Gầm Két Sắt Bến Tàu (Góc Đông Nam)',
        title: 'Thẻ Từ #KV-09 Bị Rơi',
        shortHint: 'Thẻ từ in tên Marcus rơi cạnh thùng hàng.',
        propType: 'KEYCARD',
        severity: 55,
        pos3D: [3.9, 0, 3.4]
      }
    ],
    actions: [
      {
        id: 'a1_hack_cam',
        category: 'TECH',
        name: 'Chèn Nhiễu Camera Cảng',
        cost: 4500,
        risk: 10,
        validForClue: 'c1_cam',
        forgedTag: 'Camera mất tín hiệu 22:10–22:25',
        shortDesc: 'Xóa đoạn băng tại cổng kho.'
      },
      {
        id: 'a1_actor_bar',
        category: 'HUMAN',
        name: 'Thế Thân Tại Skybar (28km)',
        cost: 9500,
        risk: 5,
        validForClue: 'c1_cam',
        forgedTag: 'Ngồi uống rượu tại Khu Tây lúc 22:15',
        shortDesc: 'Thuê người đóng giả ở đầu kia thành phố.'
      },
      {
        id: 'a1_wipe_toll',
        category: 'TECH',
        name: 'Xóa Nhật Ký Trạm Cầu Rồng',
        cost: 4000,
        risk: 8,
        validForClue: 'c1_toll',
        forgedTag: 'Không có dữ liệu xe qua cầu 21:50',
        shortDesc: 'Gỡ lịch sử xe hướng về cảng.'
      },
      {
        id: 'a1_spoof_gps',
        category: 'TECH',
        name: 'Bẻ Hướng Sóng BTS Sang Khu Tây',
        cost: 3500,
        risk: 12,
        validForClue: 'c1_gps',
        forgedTag: 'Điện thoại định vị tại Skybar Velvet',
        shortDesc: 'Đổi nhật ký trạm phát sóng di động.'
      },
      {
        id: 'a1_report_lost',
        category: 'HUMAN',
        name: 'Khai Báo Mất Thẻ Từ 18:00',
        cost: 6000,
        risk: 5,
        validForClue: 'c1_card',
        forgedTag: 'Lễ tân xác nhận mất thẻ từ chiều',
        shortDesc: 'Sửa sổ trực & mua chuộc lễ tân.'
      },
      {
        id: 'a1_bribe_guard',
        category: 'PHYSICAL',
        name: 'Hối Lộ Bảo Vệ Hủy Thẻ',
        cost: 8000,
        risk: 15,
        validForClue: 'c1_card',
        forgedTag: 'Thẻ từ biến mất khỏi phòng trực',
        shortDesc: 'Trả tiền mặt để thủ tiêu tang vật.'
      }
    ],
    logicRules: [
      {
        id: 'r1_toll_conflict',
        check: (links) => {
          const vals = Object.values(links);
          return vals.includes('a1_actor_bar') && !vals.includes('a1_wipe_toll');
        },
        penalty: 55,
        interrogationLog: 'MÂU THUẪN: Nhân chứng thấy Marcus ở Skybar lúc 22:15, nhưng vé E-Pass vẫn ghi xe hắn chạy về Cảng lúc 21:50!'
      },
      {
        id: 'r1_gps_conflict',
        check: (links) => {
          const vals = Object.values(links);
          return vals.includes('a1_actor_bar') && !vals.includes('a1_spoof_gps');
        },
        penalty: 50,
        interrogationLog: 'MÂU THUẪN: Thế thân ngồi ở Skybar, nhưng điện thoại của Marcus vẫn phát sóng ở Kho Cảng lúc 22:15!'
      }
    ]
  },

  {
    id: 'CASE-02',
    codename: 'BÓNG MA BẢO TÀNG',
    sceneType: 'NOIR_GALLERY',
    sceneLabel: '02:30 AM • SA BÀN 3D BẢO TÀNG ĐÊM',
    investigationBrief: 'Rà soát sảnh trưng bày, cửa thoát hiểm, trạm đón taxi và xe riêng của Elena trong không gian 3D để tìm đủ 4 dấu vết.',
    client: {
      name: 'Elena Rostova',
      role: 'Nhà Sưu Tầm Nghệ Thuật',
      quote: '“Tôi đã tráo bức tranh thật rồi, nhưng lại lỡ hắt hơi lên tủ kính... Hãy kiểm tra toàn bộ khu vực xem tôi còn sơ hở chỗ nào!”',
      avatarSeed: 'elena'
    },
    storyBeats: [
      {
        speaker: 'CỐT TRUYỆN',
        line: 'Sau giờ đóng cửa bảo tàng, kiệt tác “Bình Minh Đỏ” biến mất không dấu vết báo động. Chỉ còn lại một vết mờ trên lớp kính cường lực.'
      },
      {
        speaker: 'ELENA ROSTOVA',
        line: '“Bệnh án truyền nước tại khách sạn là lá chắn của tôi — miễn là mọi dấu vết rời khách sạn và di chuyển đều bị xóa sạch.”'
      },
      {
        speaker: 'NHIỆM VỤ CỦA BẠN',
        line: 'Tự điều khiển nhân vật đi rà quét 4 góc phòng trưng bày 3D, thu thập đủ vật chứng và nối đúng phương án ngụy tạo.'
      }
    ],
    aftermathSuccess: 'Bức tranh thật nằm an toàn trong hầm lưu trữ Thụy Sĩ. Elena khẽ nâng ly rượu vang dưới ánh nến.',
    aftermathFail: 'Đội điều tra tài chính và pháp y đối chiếu thời gian truyền dịch với sao kê thẻ, khiến lớp vỏ bọc rạn nứt.',
    difficulty: 'TRUNG BÌNH',
    payout: 48000,
    heatGain: 18,
    routeSummary: 'Khách Sạn Grand (Q.3) ◄── 8 km ──► Bảo Tàng (Q.1) ──► Biệt Thự',
    clues: [
      {
        id: 'c2_hotel_cam',
        code: 'MANH MỐI #B1',
        time: '00:45',
        place: 'Cửa Thoát Hiểm (Phía Tây)',
        title: 'Camera Sảnh Grand Imperial',
        shortHint: 'Ghi hình Elena lén rời khách sạn lúc 00:45.',
        propType: 'CCTV',
        severity: 40,
        pos3D: [-4.4, 0, -2.8]
      },
      {
        id: 'c2_dna',
        code: 'MANH MỐI #B2',
        time: '01:10',
        place: 'Bục Trưng Bày Trung Tâm',
        title: 'Mẫu Dịch Sinh Học DNA',
        shortHint: 'Vết hắt hơi trên tủ kính bức tranh.',
        propType: 'GLASS_CASE',
        severity: 60,
        pos3D: [0.2, 0, -1.5]
      },
      {
        id: 'c2_taxi',
        code: 'MANH MỐI #B3',
        time: '01:25',
        place: 'Điểm Đón Taxi (Góc Tây Nam)',
        title: 'Sao Kê Thẻ Visa Taxi',
        shortHint: 'Quẹt thẻ trả tiền taxi rời bảo tàng.',
        propType: 'TERMINAL',
        severity: 45,
        pos3D: [-3.5, 0, 3.8]
      },
      {
        id: 'c2_painting',
        code: 'MANH MỐI #B4',
        time: '02:00',
        place: 'Hầm Xe Riêng (Góc Đông Nam)',
        title: 'Tang Vật: Tranh “Bình Minh Đỏ”',
        shortHint: 'Bức tranh thật đang giấu trong cốp xe.',
        propType: 'BRIEFCASE',
        severity: 65,
        pos3D: [4.2, 0, 3.2]
      }
    ],
    actions: [
      {
        id: 'a2_hotel_loop',
        category: 'TECH',
        name: 'Lặp Băng Camera Cửa Thoát Hiểm',
        cost: 5500,
        risk: 8,
        validForClue: 'c2_hotel_cam',
        forgedTag: 'Hành lang khách sạn trống suốt đêm',
        shortDesc: 'Xóa cảnh Elena rời phòng lúc 00:45.'
      },
      {
        id: 'a2_nurse_alibi',
        category: 'HUMAN',
        name: 'Y Tá Làm Chứng Truyền Nước',
        cost: 9000,
        risk: 5,
        validForClue: 'c2_hotel_cam',
        forgedTag: 'Sốt cao, ngủ mê mệt tại phòng 00:30–02:30',
        shortDesc: 'Bác sĩ & y tá ký bệnh án ngoại phạm.'
      },
      {
        id: 'a2_swap_dna',
        category: 'PHYSICAL',
        name: 'Đánh Tráo Ống Nghiệm Phòng Lab',
        cost: 12000,
        risk: 12,
        validForClue: 'c2_dna',
        forgedTag: 'DNA trùng khớp tên trộm đang trốn',
        shortDesc: 'Cài nội gián đổi mẫu xét nghiệm pháp y.'
      },
      {
        id: 'a2_clean_glass',
        category: 'TECH',
        name: 'Kích Hoạt Phun Khử Khuẩn Tự Động',
        cost: 6500,
        risk: 25,
        validForClue: 'c2_dna',
        forgedTag: 'Hóa chất làm hỏng mẫu DNA trên kính',
        shortDesc: 'Phá hủy dấu vết (Dễ bị nghi cố ý).'
      },
      {
        id: 'a2_bank_hack',
        category: 'TECH',
        name: 'Đổi Mã Giao Dịch Thẻ Visa',
        cost: 7000,
        risk: 10,
        validForClue: 'c2_taxi',
        forgedTag: 'Đổi thành phí gọi đồ ăn tại khách sạn',
        shortDesc: 'Sửa Merchant ID từ Taxi sang Room Service.'
      },
      {
        id: 'a2_smuggle_art',
        category: 'PHYSICAL',
        name: 'Chuyển Tranh Sang Kho Thụy Sĩ',
        cost: 10000,
        risk: 6,
        validForClue: 'c2_painting',
        forgedTag: 'Niêm phong dưới dạng kiện ngoại giao',
        shortDesc: 'Tẩu tán bức tranh khỏi cốp xe ngay lập tức.'
      }
    ],
    logicRules: [
      {
        id: 'r2_hotel_taxi_conflict',
        check: (links) => {
          const vals = Object.values(links);
          return vals.includes('a2_nurse_alibi') && !vals.includes('a2_bank_hack');
        },
        penalty: 55,
        interrogationLog: 'MÂU THUẪN: Y tá khai Elena truyền nước bất tỉnh từ 00:30, vậy ai đã quẹt thẻ Visa đi taxi ngoài đường lúc 01:25?!'
      }
    ]
  },

  {
    id: 'CASE-03',
    codename: 'CHUYẾN TÀU NỬA ĐÊM',
    sceneType: 'MIDNIGHT_TRAIN',
    sceneLabel: '03:45 AM • SA BÀN 3D TOA TÀU ĐÊM SE1',
    investigationBrief: 'Rà soát khoang ăn VIP, hành lang toa tàu và trạm đồng bộ dữ liệu trên sa bàn 3D để thu thập đủ 4 bằng chứng trước giờ báo sáng phát hành.',
    client: {
      name: 'Thượng Nghị Sĩ Victor',
      role: 'Chính Khách Cấp Cao',
      quote: '“Cuộc giao dịch mật trên tàu SE1 đã bị lộ! Hãy tìm hết dấu vết trên toa tàu này trước khi phóng viên tung lên trang nhất!”',
      avatarSeed: 'victor'
    },
    storyBeats: [
      {
        speaker: 'CỐT TRUYỆN',
        line: 'Đoàn tàu đêm xé màn sương. Trong khoang ăn vắng người, một phong bì mật đổi chủ — đúng lúc ống kính tele của phóng viên điều tra lóe lên.'
      },
      {
        speaker: 'THƯỢNG NGHỊ SĨ VICTOR',
        line: '“Nếu bức ảnh, dữ liệu đồng hồ nhịp tim 145 BPM và vali tiền mặt bị ghép lại, sự nghiệp của tôi sẽ chấm hết.”'
      },
      {
        speaker: 'NHIỆM VỤ CỦA BẠN',
        line: 'Lục soát toàn bộ sa bàn 3D toa tàu để mở khóa 4 manh mối, sau đó tự tay ghép logic từng mắt xích.'
      }
    ],
    aftermathSuccess: 'Bản tin sáng lặng sóng. Victor bước lên bục diễn thuyết với nụ cười điềm tĩnh của kẻ bất khả xâm phạm.',
    aftermathFail: 'Trang nhất báo chí bùng nổ vào lúc 6 giờ sáng. Kịch bản ngoại phạm sụp đổ trước sức ép dư luận.',
    difficulty: 'CHUYÊN GIA',
    payout: 72000,
    heatGain: 24,
    routeSummary: 'Nhà Hát Lớn (Tiệc Từ Thiện) ◄── Đường Sắt ──► Toa VIP Tàu SE1',
    clues: [
      {
        id: 'c3_gala',
        code: 'MANH MỐI #C1',
        time: '23:30',
        place: 'Sổ Khách VIP (Đầu Toa Tây)',
        title: 'Sổ Khách Mời Vắng Mặt',
        shortHint: 'Ghi nhận Victor rời tiệc sớm lúc 22:15.',
        propType: 'TERMINAL',
        severity: 50,
        pos3D: [-4.5, 0, -2.5]
      },
      {
        id: 'c3_photo',
        code: 'MANH MỐI #C2',
        time: '23:35',
        place: 'Cửa Sổ Toa Ăn (Giữa Toa)',
        title: 'Thẻ Nhớ Máy Ảnh Phóng Viên',
        shortHint: 'Ảnh chụp lén cuộc giao dịch trên tàu.',
        propType: 'CCTV',
        severity: 65,
        pos3D: [0.5, 0, -3.2]
      },
      {
        id: 'c3_watch',
        code: 'MANH MỐI #C3',
        time: '23:40',
        place: 'Trạm Wi-Fi Toa Tàu (Cuối Toa Tây)',
        title: 'Nhịp Tim 145 BPM & Bước Chân',
        shortHint: 'Đồng hồ thông minh đồng bộ dữ liệu chạy nhanh.',
        propType: 'ANTENNA',
        severity: 45,
        pos3D: [-3.2, 0, 3.5]
      },
      {
        id: 'c3_briefcase',
        code: 'MANH MỐI #C4',
        time: '23:42',
        place: 'Khoang Hành Lý (Cuối Toa Đông)',
        title: 'Vali Tiền Mặt $500,000',
        shortHint: 'Tiền giao dịch không rõ nguồn gốc.',
        propType: 'BRIEFCASE',
        severity: 60,
        pos3D: [4.3, 0, 3.0]
      }
    ],
    actions: [
      {
        id: 'a3_gala_host',
        category: 'HUMAN',
        name: 'Mua Chuộc Trưởng Ban Tổ Chức Tiệc',
        cost: 14000,
        risk: 6,
        validForClue: 'c3_gala',
        forgedTag: 'Phát biểu bế mạc tại Nhà Hát Lớn 23:30',
        shortDesc: 'Sửa sổ khách VIP & dựng ảnh nâng ly.'
      },
      {
        id: 'a3_buy_reporter',
        category: 'HUMAN',
        name: 'Mua Đứt Tòa Soạn & Thẻ Nhớ',
        cost: 18000,
        risk: 8,
        validForClue: 'c3_photo',
        forgedTag: 'Thẻ nhớ bị format, phóng viên im lặng',
        shortDesc: 'Thu mua bản quyền ảnh trước khi lên báo.'
      },
      {
        id: 'a3_corrupt_sd',
        category: 'TECH',
        name: 'Bắn Xung EMP Hỏng Thẻ Nhớ',
        cost: 9000,
        risk: 22,
        validForClue: 'c3_photo',
        forgedTag: 'Máy ảnh phóng viên lỗi dữ liệu tại ga',
        shortDesc: 'Phá thiết bị tầm ngắn (Rủi ro nghi vấn cao).'
      },
      {
        id: 'a3_fake_health',
        category: 'TECH',
        name: 'Ghi Đè Dữ Liệu Cloud Đồng Hồ',
        cost: 8500,
        risk: 10,
        validForClue: 'c3_watch',
        forgedTag: 'Nhịp tim ổn định 72 BPM (Đang nghe nhạc)',
        shortDesc: 'Sửa chỉ số sinh trắc học khớp bữa tiệc.'
      },
      {
        id: 'a3_launder_cash',
        category: 'PHYSICAL',
        name: 'Rửa Tiền Qua Sòng Bạc Ngầm',
        cost: 13000,
        risk: 10,
        validForClue: 'c3_briefcase',
        forgedTag: 'Biên lai thắng cược hợp pháp $500k',
        shortDesc: 'Hợp thức hóa vali tiền mặt có đóng thuế.'
      }
    ],
    logicRules: [
      {
        id: 'r3_gala_watch_conflict',
        check: (links) => {
          const vals = Object.values(links);
          return vals.includes('a3_gala_host') && !vals.includes('a3_fake_health');
        },
        penalty: 60,
        interrogationLog: 'MÂU THUẪN: Ban tổ chức khai Victor ngồi nghe hòa nhạc ở Nhà Hát Lớn lúc 23:40, nhưng đồng hồ lại báo nhịp tim chạy bộ 145 BPM!'
      },
      {
        id: 'r3_gala_photo_conflict',
        check: (links) => {
          const vals = Object.values(links);
          return (
            vals.includes('a3_gala_host') &&
            !vals.includes('a3_buy_reporter') &&
            !vals.includes('a3_corrupt_sd')
          );
        },
        penalty: 75,
        interrogationLog: 'BẰNG CHỨNG THÉP: Dàn dựng Victor ở Nhà Hát Lớn nhưng bức ảnh chụp lén trên tàu SE1 đã bị tung ra!'
      }
    ]
  }
];
