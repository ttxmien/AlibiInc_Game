export const PROLOGUE_STORY = {
  title: 'HỒ SƠ SÁNG LẬP: ALIBI INC.',
  subtitle: 'Khi sự thật đắt giá hơn một bản án — và bạn bán thời gian.',
  chapters: [
    {
      tag: 'CHƯƠNG 01 • NGÕ TỐI',
      text: 'Cảnh sát truy tìm bằng chứng vật lý. Tòa án tin vào dòng thời gian. Alibi Inc. can thiệp đúng vào khe hở giữa hai thứ đó.'
    },
    {
      tag: 'CHƯƠNG 02 • LUẬT CHƠI',
      text: 'Mỗi khách hàng đều giấu một phần sự thật. Dựng một kịch bản hoàn hảo không chỉ là xóa dấu vết — mà là khiến mọi mốc giờ không thể bẻ gãy.'
    },
    {
      tag: 'CHƯƠNG 03 • CÁI GIÁ',
      text: 'Càng nhiều phi vụ thành công, Độ Nhiệt (Heat) của văn phòng càng tăng. Hãy giữ cái đầu lạnh, kiểm soát ngân sách và bước vào không gian 3D.'
    }
  ]
};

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
    sceneLabel: '00:15 AM • PHÒNG 3D BẾN CẢNG ĐÔNG',
    client: {
      name: 'Marcus Vance',
      role: 'Giám đốc Tài chính Kestrel',
      mood: 'Hoảng loạn • Đổ mồ hôi lạnh',
      quote: '“Tôi đánh rơi thẻ từ lúc cạy két lấy ổ cứng... Camera cổng cảng quay trúng bóng lưng tôi rồi!”',
      avatarSeed: 'marcus'
    },
    storyBeats: [
      {
        speaker: 'CỐT TRUYỆN',
        line: '21:40 — Mưa xối xả trên mặt vịnh. Ổ cứng chứa sổ sách kế toán ngầm của Kestrel biến mất khỏi két sắt Cảng Số 4.'
      },
      {
        speaker: 'MARCUS VANCE',
        line: '“Nếu công tố viên ghép được vé E-Pass, sóng điện thoại và thẻ từ của tôi vào cùng khung giờ 22:15, tôi sẽ ngồi tù 15 năm.”'
      },
      {
        speaker: 'BẠN (KIẾN TRÚC SƯ NGOẠI PHẠM)',
        line: '“Muốn dựng cảnh Marcus ngồi ở Skybar Khu Tây lúc 22:15, ta phải xử lý cả dấu vết cầu đường lẫn tín hiệu điện thoại.”'
      }
    ],
    aftermathSuccess: 'Marcus nhấp ly cà phê nguội, mỉm cười nhạt khi bản tin sáng đọc nhầm biển số xe. Tiền chuyển đủ vào tài khoản Alibi Inc.',
    aftermathFail: 'Còi xe tuần tra rít lên ngoài cửa sổ. Nhật ký chưa khớp khiến thanh tra khóa chặt khung giờ 22:15 của Marcus.',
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
        severity: 40,
        pos3D: { x: -120, y: 20, z: 30 }
      },
      {
        id: 'c1_cam',
        code: 'EVIDENCE #A2',
        time: '22:15',
        place: 'Cổng Kho Cảng Số 4',
        title: 'Băng Hình Camera Cổng',
        shortHint: 'Bóng người 1m82 áo đen rời kho.',
        evidenceType: 'CCTV',
        severity: 45,
        pos3D: { x: 120, y: 15, z: 45 }
      },
      {
        id: 'c1_gps',
        code: 'EVIDENCE #A3',
        time: '22:15',
        place: 'Cột Sóng BTS Khu Đông',
        title: 'Định Vị Sóng Điện Thoại',
        shortHint: 'SIM Marcus bắt sóng cách cảng 300m.',
        evidenceType: 'SIGNAL',
        severity: 35,
        pos3D: { x: -95, y: 45, z: -20 }
      },
      {
        id: 'c1_card',
        code: 'EVIDENCE #A4',
        time: '22:18',
        place: 'Hành Lang Kho Cảng',
        title: 'Thẻ Từ #KV-09 Bị Rơi',
        shortHint: 'Bảo vệ nhặt được thẻ in tên Marcus.',
        evidenceType: 'ITEM',
        severity: 55,
        pos3D: { x: 95, y: 40, z: -25 }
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
    sceneLabel: '02:30 AM • KHÔNG GIAN 3D BẢO TÀNG ĐÊM',
    client: {
      name: 'Elena Rostova',
      role: 'Nhà Sưu Tầm Nghệ Thuật',
      mood: 'Bình tĩnh giả tạo • Che giấu tang vật',
      quote: '“Tôi đã tráo bức tranh thật rồi, nhưng lại lỡ hắt hơi lên tủ kính... Bức tranh vẫn đang giấu trong cốp xe.”',
      avatarSeed: 'elena'
    },
    storyBeats: [
      {
        speaker: 'CỐT TRUYỆN',
        line: 'Sau giờ đóng cửa bảo tàng, kiệt tác “Bình Minh Đỏ” biến mất không dấu vết báo động. Chỉ còn lại một vết mờ trên lớp kính cường lực.'
      },
      {
        speaker: 'ELENA ROSTOVA',
        line: '“Bệnh án truyền nước tại khách sạn là lá chắn của tôi — miễn là không ai chứng minh tôi đã tỉnh táo bắt taxi rời hiện trường.”'
      },
      {
        speaker: 'BẠN (KIẾN TRÚC SƯ NGOẠI PHẠM)',
        line: '“Nếu dùng y tá làm chứng nằm viện, mọi dấu vết rời khách sạn hoặc quẹt thẻ đi xa đều phải được hóa giải.”'
      }
    ],
    aftermathSuccess: 'Bức tranh thật nằm an toàn trong hầm lưu trữ Thụy Sĩ. Elena khẽ nâng ly rượu vang dưới ánh nến.',
    aftermathFail: 'Đội điều tra tài chính và pháp y đối chiếu thời gian truyền dịch với sao kê thẻ, khiến lớp vỏ bọc rạn nứt.',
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
        severity: 40,
        pos3D: { x: -120, y: 20, z: 30 }
      },
      {
        id: 'c2_dna',
        code: 'EVIDENCE #B2',
        time: '01:10',
        place: 'Phòng Trưng Bày B',
        title: 'Mẫu Dịch Sinh Học DNA',
        shortHint: 'Vết hắt hơi trên tủ kính bức tranh.',
        evidenceType: 'DNA',
        severity: 60,
        pos3D: { x: 120, y: 15, z: 45 }
      },
      {
        id: 'c2_taxi',
        code: 'EVIDENCE #B3',
        time: '01:25',
        place: 'Ngã Tư Lê Lợi (Cách 200m)',
        title: 'Sao Kê Thẻ Visa Taxi',
        shortHint: 'Quẹt thẻ trả tiền taxi rời bảo tàng.',
        evidenceType: 'FINANCE',
        severity: 45,
        pos3D: { x: -95, y: 45, z: -20 }
      },
      {
        id: 'c2_painting',
        code: 'EVIDENCE #B4',
        time: '02:00',
        place: 'Cốp Xe Riêng Của Elena',
        title: 'Tang Vật: Tranh “Bình Minh Đỏ”',
        shortHint: 'Chưa tẩu tán khỏi xe cá nhân.',
        evidenceType: 'ITEM',
        severity: 65,
        pos3D: { x: 95, y: 40, z: -25 }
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
    sceneLabel: '03:45 AM • TOA VIP 3D TÀU ĐÊM XUYÊN VIỆT',
    client: {
      name: 'Thượng Nghị Sĩ Victor',
      role: 'Chính Khách Cấp Cao',
      mood: 'Lạnh lùng • Áp lực chính trị cực lớn',
      quote: '“Tôi đã giao tài liệu mật trên tàu SE1. Một tay nhà báo chụp lén được bóng lưng tôi, còn đồng hồ thông minh thì báo nhịp tim 145!”',
      avatarSeed: 'victor'
    },
    storyBeats: [
      {
        speaker: 'CỐT TRUYỆN',
        line: 'Đoàn tàu đêm xé màn sương. Trong khoang ăn vắng người, một phong bì mật đổi chủ — đúng lúc ống kính tele của một phóng viên điều tra lóe lên.'
      },
      {
        speaker: 'THƯỢNG NGHỊ SĨ VICTOR',
        line: '“Cuộc bầu cử chỉ còn vài ngày. Nếu bức ảnh và dữ liệu đồng hồ lọt ra, sự nghiệp của tôi — lẫn khoản phí của các ông — sẽ tan thành mây khói.”'
      },
      {
        speaker: 'BẠN (KIẾN TRÚC SƯ NGOẠI PHẠM)',
        line: '“Vụ án cấp cao nhất. Mọi nhân chứng, thiết bị sinh trắc học và dòng tiền $500k đều phải ăn khớp tuyệt đối.”'
      }
    ],
    aftermathSuccess: 'Bản tin sáng lặng sóng. Victor bước lên bục diễn thuyết với nụ cười điềm tĩnh của kẻ bất khả xâm phạm.',
    aftermathFail: 'Trang nhất báo chí bùng nổ vào lúc 6 giờ sáng. Kịch bản ngoại phạm sụp đổ trước sức ép dư luận.',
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
        severity: 50,
        pos3D: { x: -120, y: 20, z: 30 }
      },
      {
        id: 'c3_photo',
        code: 'EVIDENCE #C2',
        time: '23:35',
        place: 'Toa Ăn Tàu Đêm SE1',
        title: 'Thẻ Nhớ Máy Ảnh Phóng Viên',
        shortHint: 'Ảnh chụp lén cuộc giao dịch trên tàu.',
        evidenceType: 'PHOTO',
        severity: 65,
        pos3D: { x: 120, y: 15, z: 45 }
      },
      {
        id: 'c3_watch',
        code: 'EVIDENCE #C3',
        time: '23:40',
        place: 'Cloud Đồng Hồ Thông Minh',
        title: 'Nhịp Tim 145 BPM & Bước Chân',
        shortHint: 'Dữ liệu báo di chuyển nhanh trên tàu.',
        evidenceType: 'SIGNAL',
        severity: 45,
        pos3D: { x: -95, y: 45, z: -20 }
      },
      {
        id: 'c3_briefcase',
        code: 'EVIDENCE #C4',
        time: '23:42',
        place: 'Két Sắt Văn Phòng Riêng',
        title: 'Vali Tiền Mặt $500,000',
        shortHint: 'Tiền giao dịch không rõ nguồn gốc.',
        evidenceType: 'FINANCE',
        severity: 60,
        pos3D: { x: 95, y: 40, z: -25 }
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
