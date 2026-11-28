# THE ALIBI INC.

Game chiến thuật kinh doanh thế giới ngầm kết hợp giải đố suy luận logic ngược (Reverse-Deduction Puzzle).

## Cơ chế nổi bật
- **Phân tích hiện trường & Manh mối:** Đọc ngược dòng thời gian (Timeline) thực tế của khách hàng và đánh giá mức độ nguy hiểm của từng bằng chứng cảnh sát đang nắm.
- **Tái thiết dòng thời gian (Timeline Reconstruction):** Lựa chọn các nghiệp vụ **Công nghệ (Tech)**, **Nhân sự (Human)** và **Vật lý (Physical)** để viết lại lịch sử.
- **Ràng buộc logic chéo:** Nếu bạn tạo bằng chứng ngoại phạm ở một nơi nhưng quên xóa dấu vết giao thông/định vị điện thoại ở nơi khác, thanh tra sẽ phát hiện mâu thuẫn ngay trên bàn thẩm vấn!
- **Quản lý tài chính & Độ nhiệt (Heat):** Tối ưu chi phí để sinh lời và dùng lợi nhuận nâng cấp công cụ cho công ty.

## Công nghệ: 
- React 18 + Vite + Tailwind CSS + Lucide Icons + hiệu ứng âm thanh tổng hợp trực tiếp bằng Web Audio API (không phụ thuộc file âm thanh ngoài, build cực nhẹ).

## 3 Vụ án hoàn chỉnh với độ khó tăng dần:
- CASE-01: Đêm Mưa Ở Cảng Biển (Cơ bản — Làm quen cơ chế camera, trạm thu phí E-Pass và cột sóng BTS).
- CASE-02: Bản Hợp Đồng Bốc Hơi (Trung bình — Xử lý dấu vết DNA, giao dịch ngân hàng và nhân chứng y tế).
- CASE-03: Chuyến Tàu Lúc Nửa Đêm (Chuyên gia — Cân đối ngân sách lớn, dữ liệu sinh trắc học đồng hồ thông minh và rửa tiền).

## Hệ thống kinh tế & Rủi ro tích lũy:
Tính toán doanh thu, chi phí, lợi nhuận ròng theo thời gian thực.
Bộ kiểm tra ràng buộc logic chéo (tự động bắt lỗi nếu mốc thời gian hoặc tọa độ địa lý giữa các bằng chứng mâu thuẫn nhau).
Cửa hàng nâng cấp công ty (Bộ Deepfake AI, Nội gián Sở Cảnh sát, Đội Dọn dẹp) và cơ chế quản lý Độ Nhiệt (Heat).

# ALIBI INC. (V1.1)
- **Không gian & bối cảnh động theo từng vụ án:** Đêm mưa bến cảng (CASE-01), Căn hộ ánh nến bảo tàng (CASE-02), Toa tàu đêm xuyên Việt (CASE-03).
- **Chân dung khách hàng & lời thoại ngắn gọn:** Giảm tối đa chữ dài dòng, tăng tính trực quan và không khí trinh thám.
- **Hồ sơ manh mối lật mở tương tác (3D Flip Dossiers):** Lật từng bìa hồ sơ mật để soi tang vật, ảnh chụp, vé trạm thu phí và dấu vết pháp y.

# ALIBI INC. (V1.2)
- **Cốt truyện mở đầu & từng vụ án + hậu truyện (Epilogue):** Tích hợp thẳng vào game với nút `Cốt Truyện` trên thanh điều hướng.
- **Không gian 3D & nhân vật di chuyển (`Scene3D.jsx`):** Kéo chuột xoay góc nhìn 3D, dùng `WASD` / phím mũi tên / bấm trực tiếp lên sàn lưới 3D hoặc bảng điều hướng để nhân vật bước đi và xoay hướng quanh các điểm manh mối 3D.


# ALIBI INC. (V1.3)
- **Sa bàn 3D WebGL thật với Three.js (`@react-three/fiber` + `@react-three/drei`):**
   - Bối cảnh 3D riêng cho từng vụ án: mưa rơi & container bến cảng (`CASE-01`), tủ kính & tia laser bảo tàng (`CASE-02`), toa tàu đêm SE1 (`CASE-03`).
   - Nhân vật đặc vụ cầm đèn soi hiện trường di chuyển bằng `WASD`, phím mũi tên, cụm điều hướng hoặc bấm trực tiếp lên mặt sàn 3D; xoay camera 360° và zoom bằng chuột.
- **Tự đi tìm manh mối ẩn (Fog-of-War Exploration):**
   - Sổ tay manh mối ban đầu bị khóa hoàn toàn (`MANH MỐI ẨN`). Người chơi phải điều khiển nhân vật đi rà quét quanh các góc hiện trường 3D để vòng quét phát hiện vật chứng.
- **Tự ghép nối logic thủ công (Manual Deduction Linking):**
   - Các phương án ngụy tạo không còn gắn sẵn nhãn manh mối mục tiêu. Người chơi phải tự chọn từng manh mối đã tìm thấy, ghép với đúng nghiệp vụ xử lý và kiểm soát các mâu thuẫn chéo về thời gian/địa điểm trước khi đưa ra đối chất.
