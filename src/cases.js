export const UPGRADES = [
  {
    id: 'deepfake_suite',
    name: 'Bộ Công Cụ Deepfake AI v4',
    cost: 18000,
    desc: 'Giảm 25% chi phí toàn bộ dịch vụ nhóm Công Nghệ (Tech).',
    effect: 'tech_discount'
  },
  {
    id: 'dirty_cop',
    name: 'Nội Gián Sở Cảnh Sát',
    cost: 25000,
    desc: 'Tăng ngưỡng chịu đựng nghi ngờ của thanh tra thêm +15% mỗi vụ.',
    effect: 'suspicion_buffer'
  },
  {
    id: 'elite_cleaners',
    name: 'Đội Dọn Dẹp Chuyên Nghiệp',
    cost: 22000,
    desc: 'Giảm 20% chi phí dịch vụ Vật Lý (Physical) & giảm 5 điểm Heat sau mỗi vụ.',
    effect: 'physical_discount'
  }
];

export const CASES = [
  {
    id: 'CASE-01',
    codename: 'ĐÊM MƯA Ở CẢNG BIỂN',
    client: 'Marcus Vance — Giám đốc Tài chính Tập đoàn Kestrel',
    difficulty: 'CƠ BẢN',
    payout: 28000,
    maxSuspicion: 100,
    heatGain: 12,
    briefing:
      'Lúc 22:15 tối qua, Marcus đã đột nhập Kho Cảng Số 4 để đánh cắp ổ cứng chứa dữ liệu gian lận thuế. Khi bỏ chạy, hắn làm rơi thẻ từ nhân viên và bị camera cổng cảng ghi hình mờ. Cảnh sát đang khoanh vùng điều tra.',
    mapLocations: [
      { id: 'port', name: 'Kho Cảng Số 4 (Hiện trường)', coords: 'Khu Đông - 0 km' },
      { id: 'toll', name: 'Trạm Thu Phí Cầu Rồng', coords: 'Trung tâm - 12 km' },
      { id: 'lounge', name: 'Skybar Velvet (Ngoại phạm)', coords: 'Khu Tây - 28 km' }
    ],
    clues: [
      {
        id: 'c1_cam',
        time: '22:15',
        location: 'Kho Cảng Số 4',
        title: 'Camera An Ninh Cổng Cảng',
        detail: 'Ghi lại dáng người cao 1m82 mặc áo khoác đen rời khỏi kho lúc 22:15.',
        severity: 45,
        status: 'EXPOSED'
      },
      {
        id: 'c1_toll',
        time: '21:50',
        location: 'Trạm Thu Phí Cầu Rồng',
        title: 'Dữ Liệu Vé Điện Tử E-Pass',
        detail: 'Xe biển số 43A-998.12 của Marcus đi qua trạm hướng về phía Kho Cảng lúc 21:50.',
        severity: 40,
        status: 'EXPOSED'
      },
      {
        id: 'c1_gps',
        time: '22:15',
        location: 'Trạm Phát Sóng Di Động Đông',
        title: 'Định Vị Cột Sóng Điện Thoại',
        detail: 'SIM cá nhân của Marcus kết nối trạm BTS cách Kho Cảng 300m.',
        severity: 35,
        status: 'EXPOSED'
      },
      {
        id: 'c1_card',
        time: '22:18',
        location: 'Hành Lang Kho Cảng',
        title: 'Thẻ Từ Ra Vào Bị Rơi',
        detail: 'Bảo vệ nhặt được thẻ từ mã số #KV-09 mang tên Marcus Vance.',
        severity: 55,
        status: 'EXPOSED'
      }
    ],
    actions: [
      {
        id: 'a1_hack_cam',
        category: 'TECH',
        name: 'Ghi Đè Dữ Liệu Camera Cảng',
        cost: 4500,
        risk: 10,
        targetsClue: 'c1_cam',
        createsTimeline: { time: '22:15', place: 'Kho Cảng', event: 'Camera nhiễu sóng do bảo trì' },
        desc: 'Chèn đoạn băng trống vào khung giờ 22:10 - 22:25 tại cổng cảng.'
      },
      {
        id: 'a1_actor_bar',
        category: 'HUMAN',
        name: 'Thuê Diễn Viên Đóng Thế Tại Skybar',
        cost: 9500,
        risk: 5,
        targetsClue: 'c1_cam',
        createsTimeline: { time: '22:15', place: 'Skybar Velvet', event: 'Marcus (giả) gọi rượu & ký hóa đơn' },
        desc: 'Thuê người có vóc dáng giống hệt Marcus ngồi uống rượu ở Skybar Velvet (cách cảng 28km) từ 21:30 đến 23:00.'
      },
      {
        id: 'a1_wipe_toll',
        category: 'TECH',
        name: 'Xóa Nhật Ký Trạm Thu Phí E-Pass',
        cost: 4000,
        risk: 8,
        targetsClue: 'c1_toll',
        createsTimeline: { time: '21:50', place: 'Hệ thống Giao thông', event: 'Không có dữ liệu xe qua cầu' },
        desc: 'Xâm nhập máy chủ trạm thu phí để xóa lịch sử di chuyển hướng về cảng.'
      },
      {
        id: 'a1_spoof_gps',
        category: 'TECH',
        name: 'Giả Mạo Tín Hiệu Cột Sóng BTS',
        cost: 3500,
        risk: 12,
        targetsClue: 'c1_gps',
        createsTimeline: { time: '22:15', place: 'Skybar Velvet', event: 'Điện thoại bắt sóng tại Khu Tây' },
        desc: 'Điều hướng nhật ký nhà mạng sang trạm phát sóng gần Skybar Velvet.'
      },
      {
        id: 'a1_report_lost',
        category: 'HUMAN',
        name: 'Mua Chuộc Lễ Tân Khai Báo Mất Thẻ',
        cost: 6000,
        risk: 5,
        targetsClue: 'c1_card',
        createsTimeline: { time: '18:00', place: 'Trụ sở Kestrel', event: 'Biên bản báo mất thẻ #KV-09 lúc 18h' },
        desc: 'Sửa sổ trực lễ tân và nhờ nhân viên làm chứng Marcus đã làm rơi thẻ từ chiều.'
      },
      {
        id: 'a1_bribe_guard',
        category: 'PHYSICAL',
        name: 'Thủ Tiêu Thẻ Từ & Hối Lộ Bảo Vệ',
        cost: 8000,
        risk: 15,
        targetsClue: 'c1_card',
        createsTimeline: { time: '22:20', place: 'Kho Cảng', event: 'Thẻ từ biến mất khỏi phòng bảo vệ' },
        desc: 'Trả tiền mặt để bảo vệ tiêu hủy chiếc thẻ trước khi bàn giao cho cảnh sát.'
      }
    ],
    // Logic constraints checked during simulation!
    logicRules: [
      {
        id: 'r1_toll_conflict',
        check: (selectedIds) =>
          selectedIds.includes('a1_actor_bar') && !selectedIds.includes('a1_wipe_toll'),
        penalty: 50,
        interrogationLog:
          'MÂU THUẪN THỜI GIAN: Nhân chứng thấy Marcus ở Skybar lúc 22:15, nhưng dữ liệu E-Pass vẫn ghi nhận xe của hắn chạy qua cầu hướng về Kho Cảng lúc 21:50!'
      },
      {
        id: 'r1_gps_conflict',
        check: (selectedIds) =>
          selectedIds.includes('a1_actor_bar') && !selectedIds.includes('a1_spoof_gps'),
        penalty: 45,
        interrogationLog:
          'MÂU THUẪN VỊ TRÍ: Diễn viên đóng thế ngồi ở Skybar, nhưng điện thoại của Marcus vẫn phát tín hiệu ở Kho Cảng lúc 22:15!'
      }
    ]
  },

  {
    id: 'CASE-02',
    codename: 'BẢN HỢP ĐỒNG BỐC HƠI',
    client: 'Elena Rostova — Nhà sưu tầm Nghệ thuật',
    difficulty: 'TRUNG BÌNH',
    payout: 45000,
    maxSuspicion: 100,
    heatGain: 18,
    briefing:
      'Elena đã tráo bức tranh thật "Bình Minh Đỏ" bằng tranh giả tại Bảo tàng Thành phố lúc 01:10 sáng. Cô ta bị dị ứng phấn hoa nên đã hắt hơi để lại mẫu DNA trên tủ kính, đồng thời thanh toán tiền taxi bằng thẻ tín dụng gần bảo tàng.',
    mapLocations: [
      { id: 'museum', name: 'Bảo Tàng Nghệ Thuật', coords: 'Quận 1 - 0 km' },
      { id: 'hotel', name: 'Khách Sạn Grand Imperial', coords: 'Quận 3 - 8 km' },
      { id: 'clinic', name: 'Phòng Khám Tư Nhân Aura', coords: 'Quận 2 - 15 km' }
    ],
    clues: [
      {
        id: 'c2_dna',
        time: '01:10',
        location: 'Phòng Trưng Bày B',
        title: 'Mẫu Dịch Sinh Học Trên Tủ Kính',
        detail: 'Pháp y thu được mẫu DNA trên bề mặt tủ kính bức tranh bị tráo.',
        severity: 60,
        status: 'EXPOSED'
      },
      {
        id: 'c2_taxi',
        time: '01:25',
        location: 'Ngã Tư Lê Lợi (Cách bảo tàng 200m)',
        title: 'Giao Dịch Thẻ Tín Dụng Taxi',
        detail: 'Thẻ Visa của Elena thanh toán cuốc xe rời khỏi khu vực bảo tàng lúc 01:25.',
        severity: 45,
        status: 'EXPOSED'
      },
      {
        id: 'c2_hotel_cam',
        time: '00:45',
        location: 'Sảnh Khách Sạn Grand Imperial',
        title: 'Camera Sảnh Khách Sạn',
        detail: 'Ghi hình Elena lén lút rời khách sạn qua cửa thoát hiểm lúc 00:45.',
        severity: 40,
        status: 'EXPOSED'
      },
      {
        id: 'c2_painting',
        time: '02:00',
        location: 'Biệt Thự Riêng Của Elena',
        title: 'Bức Tranh Thật Đang Giấu Trong Cốp Xe',
        detail: 'Nếu cảnh sát khám xét xe của Elena, vụ án sẽ kết thúc ngay lập tức.',
        severity: 65,
        status: 'EXPOSED'
      }
    ],
    actions: [
      {
        id: 'a2_swap_dna',
        category: 'PHYSICAL',
        name: 'Đánh Tráo Mẫu Xét Nghiệm Tại Phòng Lab',
        cost: 12000,
        risk: 12,
        targetsClue: 'c2_dna',
        createsTimeline: { time: '09:00', place: 'Phòng Pháp Y', event: 'Mẫu DNA trùng khớp với một tên trộm vặt đã bỏ trốn' },
        desc: 'Cài người tráo ống nghiệm mẫu DNA thành hồ sơ của một tội phạm truy nã.'
      },
      {
        id: 'a2_clean_glass',
        category: 'TECH',
        name: 'Làm Nhiễu Hệ Thống Điều Hòa & Phun Sương',
        cost: 6500,
        risk: 25,
        targetsClue: 'c2_dna',
        createsTimeline: { time: '01:12', place: 'Bảo Tàng', event: 'Hệ thống khử trùng tự động làm hỏng mẫu DNA' },
        desc: 'Kích hoạt hệ thống phun khử khuẩn tự động để phá hủy dấu vết sinh học (Rủi ro bị nghi ngờ cố ý).'
      },
      {
        id: 'a2_bank_hack',
        category: 'TECH',
        name: 'Sửa Dữ Liệu Giao Dịch Ngân Hàng',
        cost: 7000,
        risk: 10,
        targetsClue: 'c2_taxi',
        createsTimeline: { time: '01:25', place: 'Dịch vụ Room Service', event: 'Giao dịch thẻ chuyển thành đặt đồ ăn tại khách sạn' },
        desc: 'Đổi mã điểm chấp nhận thẻ (Merchant ID) từ hãng Taxi sang dịch vụ phòng khách sạn.'
      },
      {
        id: 'a2_hotel_loop',
        category: 'TECH',
        name: 'Lặp Băng Camera Cửa Thoát Hiểm',
        cost: 5500,
        risk: 8,
        targetsClue: 'c2_hotel_cam',
        createsTimeline: { time: '00:45', place: 'Khách sạn Grand', event: 'Hành lang trống không suốt đêm' },
        desc: 'Xóa cảnh Elena rời khỏi khách sạn lúc 00:45.'
      },
      {
        id: 'a2_nurse_alibi',
        category: 'HUMAN',
        name: 'Thuê Y Tá Riêng Làm Chứng Truyền Nước',
        cost: 9000,
        risk: 5,
        targetsClue: 'c2_hotel_cam',
        createsTimeline: { time: '00:30 - 02:30', place: 'Phòng VIP 802', event: 'Y tá xác nhận Elena sốt cao và ngủ mê mệt' },
        desc: 'Bác sĩ và y tá tư nhân ký hồ sơ bệnh án xác nhận Elena đang truyền dịch tại phòng suốt đêm.'
      },
      {
        id: 'a2_smuggle_art',
        category: 'PHYSICAL',
        name: 'Chuyển Bức Tranh Sang Kho Bảo Mật Thụy Sĩ',
        cost: 10000,
        risk: 6,
        targetsClue: 'c2_painting',
        createsTimeline: { time: '02:15', place: 'Cảng Hàng Không', event: 'Bức tranh được niêm phong dưới dạng hàng ngoại giao' },
        desc: 'Tẩu tán tang vật khỏi biệt thự và xe riêng của Elena trước khi có lệnh khám xét.'
      }
    ],
    logicRules: [
      {
        id: 'r2_hotel_taxi_conflict',
        check: (selectedIds) =>
          selectedIds.includes('a2_nurse_alibi') && !selectedIds.includes('a2_bank_hack'),
        penalty: 55,
        interrogationLog:
          'MÂU THUẪN LỜI KHAI: Y tá khai Elena nằm truyền nước bất tỉnh ở khách sạn từ 00:30, vậy ai đã quẹt thẻ Visa của cô ta đi taxi ngoài đường lúc 01:25?!'
      },
      {
        id: 'r2_cam_nurse_conflict',
        check: (selectedIds) =>
          selectedIds.includes('a2_nurse_alibi') && !selectedIds.includes('a2_hotel_loop'),
        penalty: 50,
        interrogationLog:
          'MÂU THUẪN CAMERA: Y tá khẳng định Elena không rời phòng, nhưng camera cửa thoát hiểm lại quay được cảnh cô ta đi ra ngoài lúc 00:45!'
      }
    ]
  },

  {
    id: 'CASE-03',
    codename: 'CHUYẾN TÀU LÚC NỬA ĐÊM',
    client: 'Thượng Nghị Sĩ Victor Sterling',
    difficulty: 'CHUYÊN GIA',
    payout: 68000,
    maxSuspicion: 100,
    heatGain: 24,
    briefing:
      'Vụ án cấp độ tối mật: Victor đã gặp gián điệp nước ngoài trên chuyến tàu đêm tuyến Bắc - Nam để bán tài liệu quốc phòng. Một phóng viên điều tra đã chụp lén được ảnh bóng lưng, đồng thời đồng hồ thông minh của Victor ghi lại nhịp tim tăng vọt lúc 23:40.',
    mapLocations: [
      { id: 'train', name: 'Toa VIP Tàu Đêm SE1', coords: 'Đang di chuyển' },
      { id: 'gala', name: 'Tiệc Từ Thiện Nhà Hát Lớn', coords: 'Thủ đô' },
      { id: 'server', name: 'Trung Tâm Dữ Liệu Đám Mây', coords: 'Mạng lưới' }
    ],
    clues: [
      {
        id: 'c3_photo',
        time: '23:35',
        location: 'Toa Ăn Tàu SE1',
        title: 'Ảnh Chụp Lén Của Phóng Viên',
        detail: 'Bức ảnh chưa công bố nằm trong máy ảnh của phóng viên điều tra tại ga đến.',
        severity: 65,
        status: 'EXPOSED'
      },
      {
        id: 'c3_watch',
        time: '23:40',
        location: 'Dữ Liệu Cloud Đồng Hồ Thông Minh',
        title: 'Nhịp Tim 145 BPM & Số Bước Chân',
        detail: 'Dữ liệu sức khỏe đồng bộ lên mây cho thấy Victor đi bộ nhanh trên tàu lúc 23:40.',
        severity: 45,
        status: 'EXPOSED'
      },
      {
        id: 'c3_gala',
        time: '23:30',
        location: 'Tiệc Từ Thiện Nhà Hát Lớn',
        title: 'Danh Sách Khách Mời Vắng Mặt',
        detail: 'Ban tổ chức ghi nhận Victor đã rời bữa tiệc từ thiện sớm từ lúc 22:15.',
        severity: 50,
        status: 'EXPOSED'
      },
      {
        id: 'c3_briefcase',
        time: '23:42',
        location: 'Sân Ga Số 2',
        title: 'Vali Tiền Mặt 500.000 USD',
        detail: 'Chiếc vali không rõ nguồn gốc đang nằm trong két sắt văn phòng Victor.',
        severity: 60,
        status: 'EXPOSED'
      }
    ],
    actions: [
      {
        id: 'a3_buy_reporter',
        category: 'HUMAN',
        name: 'Mua Đứt Tòa Soạn & Thẻ Nhớ Phóng Viên',
        cost: 18000,
        risk: 8,
        targetsClue: 'c3_photo',
        createsTimeline: { time: '06:00', place: 'Tòa soạn Báo Đêm', event: 'Thẻ nhớ bị format, phóng viên nhận học bổng du học' },
        desc: 'Thương lượng ngầm mua lại toàn bộ bản quyền ảnh và buộc phóng viên im lặng.'
      },
      {
        id: 'a3_corrupt_sd',
        category: 'TECH',
        name: 'Phát Xung Từ Trường Hỏng Thẻ Nhớ',
        cost: 9000,
        risk: 22,
        targetsClue: 'c3_photo',
        createsTimeline: { time: '05:30', place: 'Sân Ga', event: 'Thiết bị của phóng viên bị lỗi dữ liệu đột ngột' },
        desc: 'Dùng thiết bị EMP tầm ngắn phá hỏng thẻ nhớ khi phóng viên rời ga (Dễ gây nghi ngờ phá hoại).'
      },
      {
        id: 'a3_fake_health',
        category: 'TECH',
        name: 'Chỉnh Sửa Nhật Ký Cloud Đồng Hồ',
        cost: 8500,
        risk: 10,
        targetsClue: 'c3_watch',
        createsTimeline: { time: '23:40', place: 'Nhà Hát Lớn', event: 'Nhịp tim ổn định 72 BPM (Đang ngồi nghe nhạc)' },
        desc: 'Ghi đè gói dữ liệu sinh trắc học để khớp với trạng thái ngồi yên tại bữa tiệc.'
      },
      {
        id: 'a3_gala_host',
        category: 'HUMAN',
        name: 'Mua Chuộc Trưởng Ban Tổ Chức Tiệc',
        cost: 14000,
        risk: 6,
        targetsClue: 'c3_gala',
        createsTimeline: { time: '23:30', place: 'Nhà Hát Lớn', event: 'Victor phát biểu bế mạc buổi tiệc từ thiện' },
        desc: 'Chỉnh sửa danh sách khách VIP và dàn dựng ảnh chụp Victor nâng ly lúc 23:30.'
      },
      {
        id: 'a3_launder_cash',
        category: 'PHYSICAL',
        name: 'Hợp Thức Hóa Vali Tiền Qua Sòng Bạc Ngầm',
        cost: 13000,
        risk: 10,
        targetsClue: 'c3_briefcase',
        createsTimeline: { time: '01:00', place: 'Casino Royale', event: 'Biên lai thắng cược hợp pháp trị giá 500.000 USD' },
        desc: 'Rửa sạch số tiền mặt thành tiền thắng cược có đóng thuế đầy đủ.'
      }
    ],
    logicRules: [
      {
        id: 'r3_gala_watch_conflict',
        check: (selectedIds) =>
          selectedIds.includes('a3_gala_host') && !selectedIds.includes('a3_fake_health'),
        penalty: 60,
        interrogationLog:
          'MÂU THUẪN SINH TRẮC HỌC: Ban tổ chức khai Victor ngồi nghe hòa nhạc ở Nhà Hát Lớn lúc 23:40, nhưng đồng hồ thông minh lại báo ông ta đang chạy bộ trên tuyến đường sắt!'
      },
      {
        id: 'r3_gala_photo_conflict',
        check: (selectedIds) =>
          selectedIds.includes('a3_gala_host') &&
          !selectedIds.includes('a3_buy_reporter') &&
          !selectedIds.includes('a3_corrupt_sd'),
        penalty: 75,
        interrogationLog:
          'BẰNG CHỨNG THÉP: Bạn dàn dựng Victor ở Nhà Hát Lớn, nhưng bức ảnh của phóng viên trên tàu SE1 đã bị tung lên mặt báo!'
      }
    ]
  }
];
