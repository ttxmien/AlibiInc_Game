export const UPGRADES = [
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
    desc: 'Thanh tra dễ dãi hơn: trần nghi ngờ tăng lên 115%.',
  },
  {
    id: 'elite_cleaners',
    name: 'Đội Dọn Hiện Trường',
    cost: 22000,
    tag: '-20% VẬT LÝ & -5 HEAT',
    desc: 'Giảm 20% phí Vật lý và hạ 5% Độ Nhiệt sau mỗi vụ.',
  }
];

export const CASES = [
  {
    id: 'CASE-01',
    codename: 'ĐÊM MƯA CẢNG SỐ 4',
    sceneType: 'RAINY_PORT',
    sceneLabel: '00:15 AM • PHÒNG KÍN BẾN CẢNG ĐÔNG',
    ambientColor: 'from-slate-950 via-cyan-950/40 to-slate-950',
    accentColor: 'cyan',
    client: {
      name: 'Marcus Vance',
      role: 'Giám đốc Tài chính Kestrel',
      mood: 'Hoảng loạn • Đổ mồ hôi lạnh',
      quote: '“Tôi đánh rơi thẻ từ lúc cạy két lấy ổ cứng... Camera cổng cảng quay trúng bóng lưng tôi rồi!”',
      avatarSeed: 'marcus'
    },
    difficulty: 'CƠ BẢN',
    payout: 28000,
    heatGain: 12,
    routeSummary: 'Khu Tây (Skybar 28km) ◄── Cầu Rồng (12km) ──► Kho Cảng (0km)',
    clues: [
      {
        id: 'c1_toll',
        code: 'EVIDENCE #A1',
        time: '21:50',
        place: 'Trạm Thu Phí Cầu Rồng',
        title: 'Vé Điện Tử E-Pass',
        shortHint: 'Xe 43A-998.12 chạy hướng ra Cảng.',
        evidenceType: 'TICKET',
        severity: 40
      },
      {
        id: 'c1_cam',
        code: 'EVIDENCE #A2',
        time: '22:15',
        place: 'Cổng Kho Cảng Số 4',
        title: 'Băng Hình Camera Cổng',
        shortHint: 'Bóng người 1m82 áo đen rời kho.',
        evidenceType: 'CCTV',
        severity: 45
      },
      {
        id: 'c1_gps',
        code: 'EVIDENCE #A3',
        time: '22:15',
        place: 'Cột Sóng BTS Khu Đông',
        title: 'Định Vị Sóng Điện Thoại',
        shortHint: 'SIM Marcus bắt sóng cách cảng 300m.',
        evidenceType: 'SIGNAL',
        severity: 35
      },
      {
        id: 'c1_card',
        code: 'EVIDENCE #A4',
        time: '22:18',
        place: 'Hành Lang Kho Cảng',
        title: 'Thẻ Từ #KV-09 Bị Rơi',
        shortHint: 'Bảo vệ nhặt được thẻ in tên Marcus.',
        evidenceType: 'ITEM',
        severity: 55
      }
    ],
    actions: [
      {
        id: 'a1_hack_cam',
        category: 'TECH',
        name: 'Chèn Nhiễu Camera Cảng',
        cost: 4500,
        risk: 10,
        targetsClue: 'c1_cam',
        forgedTag: 'Camera mất tín hiệu 22:10–22:25',
        shortDesc: 'Xóa đoạn băng tại cổng kho.'
      },
      {
        id: 'a1_actor_bar',
        category: 'HUMAN',
        name: 'Thế Thân Tại Skybar (28km)',
        cost: 9500,
        risk: 5,
        targetsClue: 'c1_cam',
        forgedTag: 'Ngồi uống rượu tại Khu Tây lúc 22:15',
        shortDesc: 'Thuê người đóng giả ở đầu kia thành phố.'
      },
      {
        id: 'a1_wipe_toll',
        category: 'TECH',
        name: 'Xóa Nhật Ký Trạm Cầu Rồng',
        cost: 4000,
        risk: 8,
        targetsClue: 'c1_toll',
        forgedTag: 'Không có dữ liệu xe qua cầu 21:50',
        shortDesc: 'Gỡ lịch sử xe hướng về cảng.'
      },
      {
        id: 'a1_spoof_gps',
        category: 'TECH',
        name: 'Bẻ Hướng Sóng BTS Sang Khu Tây',
        cost: 3500,
        risk: 12,
        targetsClue: 'c1_gps',
        forgedTag: 'Điện thoại định vị tại Skybar Velvet',
        shortDesc: 'Đổi nhật ký trạm phát sóng di động.'
      },
      {
        id: 'a1_report_lost',
        category: 'HUMAN',
        name: 'Khai Báo Mất Thẻ Từ 18:00',
        cost: 6000,
        risk: 5,
        targetsClue: 'c1_card',
        forgedTag: 'Lễ tân xác nhận mất thẻ từ chiều',
        shortDesc: 'Sửa sổ trực & mua chuộc lễ tân.'
      },
      {
        id: 'a1_bribe_guard',
        category: 'PHYSICAL',
        name: 'Hối Lộ Bảo Vệ Hủy Thẻ',
        cost: 8000,
        risk: 15,
        targetsClue: 'c1_card',
        forgedTag: 'Thẻ từ biến mất khỏi phòng trực',
        shortDesc: 'Trả tiền mặt để thủ tiêu tang vật.'
      }
    ],
    logicRules: [
      {
        id: 'r1_toll_conflict',
        check: (ids) => ids.includes('a1_actor_bar') && !ids.includes('a1_wipe_toll'),
        penalty: 50,
        interrogationLog: 'MÂU THUẪN: Nhân chứng thấy Marcus ở Skybar lúc 22:15, nhưng vé E-Pass vẫn ghi xe hắn chạy về Cảng lúc 21:50!'
      },
      {
        id: 'r1_gps_conflict',
        check: (ids) => ids.includes('a1_actor_bar') && !ids.includes('a1_spoof_gps'),
        penalty: 45,
        interrogationLog: 'MÂU THUẪN: Thế thân ngồi ở Skybar, nhưng điện thoại của Marcus vẫn phát sóng ở Kho Cảng lúc 22:15!'
      }
    ]
  },

  {
    id: 'CASE-02',
    codename: 'BÓNG MA BẢO TÀNG',
    sceneType: 'NOIR_GALLERY',
    sceneLabel: '02:30 AM • CĂN HỘ ÁNH NẾN QUẬN 3',
    ambientColor: 'from-slate-950 via-amber-950/35 to-slate-950',
    accentColor: 'amber',
    client: {
      name: 'Elena Rostova',
      role: 'Nhà Sưu Tầm Nghệ Thuật',
      mood: 'Bình tĩnh giả tạo • Che giấu tang vật',
      quote: '“Tôi đã tráo bức tranh thật rồi, nhưng lại lỡ hắt hơi lên tủ kính... Bức tranh vẫn đang giấu trong cốp xe.”',
      avatarSeed: 'elena'
    },
    difficulty: 'TRUNG BÌNH',
    payout: 45000,
    heatGain: 18,
    routeSummary: 'Khách Sạn Grand (Q.3) ◄── 8 km ──► Bảo Tàng (Q.1) ──► Biệt Thự',
    clues: [
      {
        id: 'c2_hotel_cam',
        code: 'EVIDENCE #B1',
        time: '00:45',
        place: 'Cửa Thoát Hiểm Khách Sạn',
        title: 'Camera Sảnh Grand Imperial',
        shortHint: 'Ghi hình Elena lén rời khách sạn.',
        evidenceType: 'CCTV',
        severity: 40
      },
      {
        id: 'c2_dna',
        code: 'EVIDENCE #B2',
        time: '01:10',
        place: 'Phòng Trưng Bày B',
        title: 'Mẫu Dịch Sinh Học DNA',
        shortHint: 'Vết hắt hơi trên tủ kính bức tranh.',
        evidenceType: 'DNA',
        severity: 60
      },
      {
        id: 'c2_taxi',
        code: 'EVIDENCE #B3',
        time: '01:25',
        place: 'Ngã Tư Lê Lợi (Cách 200m)',
        title: 'Sao Kê Thẻ Visa Taxi',
        shortHint: 'Quẹt thẻ trả tiền taxi rời bảo tàng.',
        evidenceType: 'FINANCE',
        severity: 45
      },
      {
        id: 'c2_painting',
        code: 'EVIDENCE #B4',
        time: '02:00',
        place: 'Cốp Xe Riêng Của Elena',
        title: 'Tang Vật: Tranh “Bình Minh Đỏ”',
        shortHint: 'Chưa tẩu tán khỏi xe cá nhân.',
        evidenceType: 'ITEM',
        severity: 65
      }
    ],
    actions: [
      {
        id: 'a2_hotel_loop',
        category: 'TECH',
        name: 'Lặp Băng Camera Cửa Thoát Hiểm',
        cost: 5500,
        risk: 8,
        targetsClue: 'c2_hotel_cam',
        forgedTag: 'Hành lang khách sạn trống suốt đêm',
        shortDesc: 'Xóa cảnh Elena rời phòng lúc 00:45.'
      },
      {
        id: 'a2_nurse_alibi',
        category: 'HUMAN',
        name: 'Y Tá Làm Chứng Truyền Nước',
        cost: 9000,
        risk: 5,
        targetsClue: 'c2_hotel_cam',
        forgedTag: 'Sốt cao, ngủ mê mệt tại phòng 00:30–02:30',
        shortDesc: 'Bác sĩ & y tá ký bệnh án ngoại phạm.'
      },
      {
        id: 'a2_swap_dna',
        category: 'PHYSICAL',
        name: 'Đánh Tráo Ống Nghiệm Phòng Lab',
        cost: 12000,
        risk: 12,
        targetsClue: 'c2_dna',
        forgedTag: 'DNA trùng khớp tên trộm đang trốn',
        shortDesc: 'Cài nội gián đổi mẫu xét nghiệm pháp y.'
      },
      {
        id: 'a2_clean_glass',
        category: 'TECH',
        name: 'Kích Hoạt Phun Khử Khuẩn Tự Động',
        cost: 6500,
        risk: 25,
        targetsClue: 'c2_dna',
        forgedTag: 'Hóa chất làm hỏng mẫu DNA trên kính',
        shortDesc: 'Phá hủy dấu vết (Dễ bị nghi cố ý).'
      },
      {
        id: 'a2_bank_hack',
        category: 'TECH',
        name: 'Đổi Mã Giao Dịch Thẻ Visa',
        cost: 7000,
        risk: 10,
        targetsClue: 'c2_taxi',
        forgedTag: 'Đổi thành phí gọi đồ ăn tại khách sạn',
        shortDesc: 'Sửa Merchant ID từ Taxi sang Room Service.'
      },
      {
        id: 'a2_smuggle_art',
        category: 'PHYSICAL',
        name: 'Chuyển Tranh Sang Kho Thụy Sĩ',
        cost: 10000,
        risk: 6,
        targetsClue: 'c2_painting',
        forgedTag: 'Niêm phong dưới dạng kiện ngoại giao',
        shortDesc: 'Tẩu tán bức tranh khỏi cốp xe ngay lập tức.'
      }
    ],
    logicRules: [
      {
        id: 'r2_hotel_taxi_conflict',
        check: (ids) => ids.includes('a2_nurse_alibi') && !ids.includes('a2_bank_hack'),
        penalty: 55,
        interrogationLog: 'MÂU THUẪN: Y tá khai Elena truyền nước bất tỉnh từ 00:30, vậy ai đã quẹt thẻ Visa đi taxi ngoài đường lúc 01:25?!'
      },
      {
        id: 'r2_cam_nurse_conflict',
        check: (ids) => ids.includes('a2_nurse_alibi') && !ids.includes('a2_hotel_loop'),
        penalty: 50,
        interrogationLog: 'MÂU THUẪN: Y tá khẳng định Elena không rời phòng, nhưng camera cửa thoát hiểm lại quay cảnh cô ta đi ra lúc 00:45!'
      }
    ]
  },

  {
    id: 'CASE-03',
    codename: 'CHUYẾN TÀU NỬA ĐÊM',
    sceneType: 'MIDNIGHT_TRAIN',
    sceneLabel: '03:45 AM • TOA VIP TÀU ĐÊM XUYÊN VIỆT',
    ambientColor: 'from-slate-950 via-rose-950/35 to-slate-950',
    accentColor: 'rose',
    client: {
      name: 'Thượng Nghị Sĩ Victor',
      role: 'Chính Khách Cấp Cao',
      mood: 'Lạnh lùng • Áp lực chính trị cực lớn',
      quote: '“Tôi đã giao tài liệu mật trên tàu SE1. Một tay nhà báo chụp lén được bóng lưng tôi, còn đồng hồ thông minh thì báo nhịp tim 145!”',
      avatarSeed: 'victor'
    },
    difficulty: 'CHUYÊN GIA',
    payout: 68000,
    heatGain: 24,
    routeSummary: 'Nhà Hát Lớn (Tiệc Từ Thiện) ◄── Đường Sắt ──► Toa VIP Tàu SE1',
    clues: [
      {
        id: 'c3_gala',
        code: 'EVIDENCE #C1',
        time: '23:30',
        place: 'Tiệc Từ Thiện Nhà Hát Lớn',
        title: 'Sổ Khách Mời Vắng Mặt',
        shortHint: 'Ghi nhận Victor rời tiệc sớm lúc 22:15.',
        evidenceType: 'DOCUMENT',
        severity: 50
      },
      {
        id: 'c3_photo',
        code: 'EVIDENCE #C2',
        time: '23:35',
        place: 'Toa Ăn Tàu Đêm SE1',
        title: 'Thẻ Nhớ Máy Ảnh Phóng Viên',
        shortHint: 'Ảnh chụp lén cuộc giao dịch trên tàu.',
        evidenceType: 'PHOTO',
        severity: 65
      },
      {
        id: 'c3_watch',
        code: 'EVIDENCE #C3',
        time: '23:40',
        place: 'Cloud Đồng Hồ Thông Minh',
        title: 'Nhịp Tim 145 BPM & Bước Chân',
        shortHint: 'Dữ liệu báo di chuyển nhanh trên tàu.',
        evidenceType: 'SIGNAL',
        severity: 45
      },
      {
        id: 'c3_briefcase',
        code: 'EVIDENCE #C4',
        time: '23:42',
        place: 'Két Sắt Văn Phòng Riêng',
        title: 'Vali Tiền Mặt $500,000',
        shortHint: 'Tiền giao dịch không rõ nguồn gốc.',
        evidenceType: 'FINANCE',
        severity: 60
      }
    ],
    actions: [
      {
        id: 'a3_gala_host',
        category: 'HUMAN',
        name: 'Mua Chuộc Trưởng Ban Tổ Chức Tiệc',
        cost: 14000,
        risk: 6,
        targetsClue: 'c3_gala',
        forgedTag: 'Phát biểu bế mạc tại Nhà Hát Lớn 23:30',
        shortDesc: 'Sửa sổ khách VIP & dựng ảnh nâng ly.'
      },
      {
        id: 'a3_buy_reporter',
        category: 'HUMAN',
        name: 'Mua Đứt Tòa Soạn & Thẻ Nhớ',
        cost: 18000,
        risk: 8,
        targetsClue: 'c3_photo',
        forgedTag: 'Thẻ nhớ bị format, phóng viên im lặng',
        shortDesc: 'Thu mua bản quyền ảnh trước khi lên báo.'
      },
      {
        id: 'a3_corrupt_sd',
        category: 'TECH',
        name: 'Bắn Xung EMP Hỏng Thẻ Nhớ',
        cost: 9000,
        risk: 22,
        targetsClue: 'c3_photo',
        forgedTag: 'Máy ảnh phóng viên lỗi dữ liệu tại ga',
        shortDesc: 'Phá thiết bị tầm ngắn (Rủi ro nghi vấn cao).'
      },
      {
        id: 'a3_fake_health',
        category: 'TECH',
        name: 'Ghi Đè Dữ Liệu Cloud Đồng Hồ',
        cost: 8500,
        risk: 10,
        targetsClue: 'c3_watch',
        forgedTag: 'Nhịp tim ổn định 72 BPM (Đang nghe nhạc)',
        shortDesc: 'Sửa chỉ số sinh trắc học khớp bữa tiệc.'
      },
      {
        id: 'a3_launder_cash',
        category: 'PHYSICAL',
        name: 'Rửa Tiền Qua Sòng Bạc Ngầm',
        cost: 13000,
        risk: 10,
        targetsClue: 'c3_briefcase',
        forgedTag: 'Biên lai thắng cược hợp pháp $500k',
        shortDesc: 'Hợp thức hóa vali tiền mặt có đóng thuế.'
      }
    ],
    logicRules: [
      {
        id: 'r3_gala_watch_conflict',
        check: (ids) => ids.includes('a3_gala_host') && !ids.includes('a3_fake_health'),
        penalty: 60,
        interrogationLog: 'MÂU THUẪN: Ban tổ chức khai Victor ngồi nghe hòa nhạc ở Nhà Hát Lớn lúc 23:40, nhưng đồng hồ lại báo nhịp tim chạy bộ 145 BPM!'
      },
      {
        id: 'r3_gala_photo_conflict',
        check: (ids) =>
          ids.includes('a3_gala_host') &&
          !ids.includes('a3_buy_reporter') &&
          !ids.includes('a3_corrupt_sd'),
        penalty: 75,
        interrogationLog: 'BẰNG CHỨNG THÉP: Dàn dựng Victor ở Nhà Hát Lớn nhưng bức ảnh chụp lén trên tàu SE1 đã bị tung ra!'
      }
    ]
  }
];
