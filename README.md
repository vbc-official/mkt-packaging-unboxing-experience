# Tối ưu bao bì, thiệp cảm ơn và trải nghiệm mở hộp (Unboxing)

> **Nhóm chuyên môn:** SEO, Nội dung, Social & Thương hiệu | **Kho độc lập:** `vbc-official/mkt-packaging-unboxing-experience` | **Giấy phép:** MIT

Thiết kế trải nghiệm mở hộp (Unboxing Experience), nội dung trên bao bì, thiệp cảm ơn (Thank-you Card) và ấn phẩm đính kèm (Package Insert) nhằm tăng thiện cảm thương hiệu, giảm tỷ lệ hoàn hàng, kích thích khách chụp ảnh chia sẻ và mua lại.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Tối ưu bao bì, thiệp cảm ơn và trải nghiệm mở hộp (Unboxing)** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Thương hiệu bán lẻ/TMĐT đang giao hàng trong thùng carton trơn đơn điệu, thiếu điểm nhấn cảm xúc và thông tin hướng dẫn.
- Tỷ lệ khách hàng đánh giá 5 sao có ảnh/video thấp hoặc tỷ lệ khách quay lại mua lần 2 chưa cao.
- Chuẩn bị nâng cấp bao bì cho dòng sản phẩm quà tặng hoặc sản phẩm mới.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `mkt-packaging-unboxing-experience` để thực hiện: Tối ưu bao bì, thiệp cảm ơn và trải nghiệm mở hộp (Unboxing)."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Tối ưu bao bì, thiệp cảm ơn và trải nghiệm mở hộp (Unboxing)."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Tối ưu bao bì, thiệp cảm ơn và trải nghiệm mở hộp (Unboxing)."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Nghị định 43/2017/NĐ-CP và Nghị định 111/2021/NĐ-CP về ghi nhãn hàng hóa (tên hàng hóa, tổ chức chịu trách nhiệm, xuất xứ, thành phần, hướng dẫn sử dụng, cảnh báo an toàn, NSX/HSD).
- Quy định của sàn TMĐT (Shopee, TikTok Shop, Lazada) về việc không chèn thông tin điều hướng khách thanh toán ngoài sàn trong gói hàng.
- Luật Bảo vệ quyền lợi người tiêu dùng 2023 về cung cấp thông tin hướng dẫn sử dụng an toàn và chính sách bảo hành, đổi trả.

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Loại sản phẩm & Giá trị đơn** | Sản phẩm dễ vỡ hay bền, kích thước đóng gói, mức giá (phổ thông hay cao cấp/quà tặng). |
| **Mục tiêu điểm chạm mở hộp** | Xin đánh giá 5 sao, hướng dẫn sử dụng đúng cách để giảm khiếu nại, mời vào cộng đồng hay tặng mã mua lần sau. |
| **Ngân sách bao bì/in ấn thêm** | Chi phí tối đa cho phép trên mỗi đơn hàng (ví dụ: 2.000đ - 15.000đ/đơn). |
| **Kênh bán hàng chủ lực** | Website/Social tự giao hay qua sàn TMĐT (Shopee, TikTok Shop, Lazada) để tuân thủ quy định chèn thông tin. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Loại sản phẩm & Giá trị đơn": "<Sản phẩm dễ vỡ hay bền, kích thước đóng gói, mức>",
  "Mục tiêu điểm chạm mở hộp": "<Xin đánh giá 5 sao, hướng dẫn sử dụng đúng cách >",
  "Ngân sách bao bì/in ấn thêm": "<Chi phí tối đa cho phép trên mỗi đơn hàng (ví dụ>",
  "Kênh bán hàng chủ lực": "<Website/Social tự giao hay qua sàn TMĐT (Shopee,>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Kiểm tra Tuân thủ Nhãn mác và An toàn đóng gói
  - Rà soát các thông tin bắt buộc trên nhãn sản phẩm theo NĐ 43/2017/NĐ-CP (đặc biệt là tem phụ tiếng Việt nếu là hàng nhập khẩu).
  - Đảm bảo lớp chống sốc, niêm phong gọn gàng, sạch sẽ để trải nghiệm thị giác ngay khi rạch băng keo đạt ấn tượng tốt.

### Bước 2: Thiết kế Điểm chạm Cảm xúc lớp ngoài và lớp trong (Layering)
  - Tối ưu chi phí thông minh: thay vì in toàn bộ thùng carton đắt đỏ, có thể dùng băng keo in logo, tem niêm phong thông điệp hoặc giấy nến gói sản phẩm.
  - Đặt thông điệp ngắn gọn ở mặt trong nắp hộp để chào đón khách ngay giây đầu tiên mở nắp.

### Bước 3: Soạn nội dung Thiệp cảm ơn / Hướng dẫn sử dụng (Package Insert)
  - Thiết kế Thiệp 2 mặt: Mặt trước là lời cảm ơn chân thành đúng Brand Voice + Câu chuyện ngắn/Cam kết chất lượng; Mặt sau là Hướng dẫn sử dụng/bảo quản nhanh (3 bước) + Thông tin CSKH khi cần hỗ trợ.
  - Tích hợp 1 mã QR rõ ràng dẫn tới: Video hướng dẫn chi tiết, Nhóm cộng đồng hoặc Kênh bảo hành điện tử (lưu ý tuân thủ quy định sàn TMĐT nếu bán qua sàn).

### Bước 4: Thiết kế Lời mời chia sẻ UGC (User-Generated Content)
  - Khuyến khích khách chụp ảnh/quay video mở hộp gắn hashtag thương hiệu để nhận quà hoặc tham gia bốc thăm hàng tháng (không ép buộc hoặc mua chuộc đánh giá 5 sao sai quy định sàn).
  - Thiết kế góc mở hộp ăn ảnh (màu sắc tương phản, câu quote ngắn in rõ) giúp khách hàng cảm thấy tự hào khi chụp ảnh khoe lên mạng xã hội.

### Bước 5: Kiểm thử Chi phí và Độ bền vận chuyển thực tế
  - Tự đóng gói và gửi thử 1-2 đơn qua đơn vị vận chuyển đường dài để kiểm tra tình trạng móp méo, ướt rách trước khi đặt in hàng loạt.
  - Tính toán lại tổng chi phí bao bì + thiệp + nhân công đóng gói trên mỗi đơn hàng để đảm bảo nằm trong ngưỡng ngân sách cho phép.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Quy tắc 1 Mục tiêu chính trên Thiệp: Đừng nhồi nhét 5 mã QR và 10 dòng chữ nhỏ xíu lên tấm thiệp A6; hãy chọn 1 hành động ưu tiên nhất (ví dụ: Kích hoạt bảo hành hoặc Xem hướng dẫn dùng).
- Quy tắc Giảm khiếu nại từ trong hộp: Mọi lỗi khách hay hiểu nhầm khi nhận hàng (ví dụ: cần bóc lớp seal mỏng, cần sạc 2 tiếng trước khi bật) phải được in to, rõ ngay trên tờ nhắc đầu hộp.
- Quy tắc An toàn Sàn TMĐT: Không in số Zalo cá nhân hay lời kêu gọi 'lần sau mua ngoài sàn cho rẻ' vào đơn hàng sàn để tránh bị khóa gian hàng.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] In bao bì quá đắt đỏ làm đội giá vốn khiến biên lợi nhuận âm dù đơn hàng nhỏ.
- [!] Tặng kèm thiệp cảm ơn nhưng chữ quá nhỏ, nội dung sáo rỗng 'Cảm ơn quý khách đã ủng hộ' không có điểm nhấn thương hiệu.
- [!] Ghi nội dung 'Tặng 50k nếu đánh giá 5 sao' vi phạm chính sách chống thao túng đánh giá của các sàn TMĐT.

### Checklist đầu ra bắt buộc
- [ ] Sơ đồ các lớp trải nghiệm mở hộp (Ngoài hộp - Nắp trong - Lớp lót - Thiệp/Tem).
- [ ] Nội dung hoàn chỉnh cho Thiệp cảm ơn 2 mặt (Lời chào, Hướng dẫn nhanh, Hỗ trợ, CTA mã QR).
- [ ] Gợi ý phương án tối ưu chi phí in ấn theo 2 mức ngân sách (Tiết kiệm vs. Cao cấp).
- [ ] Checklist kiểm tra nhãn hàng hóa NĐ 43/2017 và quy định sàn TMĐT.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/mkt-packaging-unboxing-experience.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\mkt-packaging-unboxing-experience` (Windows) hoặc `~/.gemini/config/plugins/mkt-packaging-unboxing-experience` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/mkt-packaging-unboxing-experience/` vào `.agents/skills/mkt-packaging-unboxing-experience` hoặc `.claude/skills/mkt-packaging-unboxing-experience`.

### Cấu trúc tệp trong Repository
```text
mkt-packaging-unboxing-experience/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/mkt-packaging-unboxing-experience/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
