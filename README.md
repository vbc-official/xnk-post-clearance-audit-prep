# Chuẩn bị hồ sơ và giải trình khi kiểm tra sau thông quan hải quan

> **Nhóm chuyên môn:** Xuất Nhập Khẩu, Hải quan & Logistics | **Kho độc lập:** `vbc-official/xnk-post-clearance-audit-prep` | **Giấy phép:** MIT

Hướng dẫn rà soát rủi ro toàn diện trước kỳ Kiểm tra sau thông quan (KTSTQ) tại trụ sở cơ quan hải quan hoặc tại trụ sở doanh nghiệp, chuẩn bị bộ hồ sơ 5 năm và chiến lược giải trình các sai sót thường gặp.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Chuẩn bị hồ sơ và giải trình khi kiểm tra sau thông quan hải quan** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Khi doanh nghiệp nhận được Quyết định Kiểm tra sau thông quan (tại trụ sở hải quan hoặc tại doanh nghiệp) trong vòng 5 năm kể từ ngày đăng ký tờ khai.
- Khi doanh nghiệp tự kiểm toán nội bộ (Internal Customs Audit) hàng năm để phát hiện sớm sai sót về mã HS, C/O, trị giá hoặc báo cáo quyết toán.
- Khi phát hiện sai sót đã thông quan cần chủ động khai bổ sung (AMA) trước khi có quyết định thanh tra/KTSTQ để được giảm nhẹ chế tài.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `xnk-post-clearance-audit-prep` để thực hiện: Chuẩn bị hồ sơ và giải trình khi kiểm tra sau thông quan hải quan."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Chuẩn bị hồ sơ và giải trình khi kiểm tra sau thông quan hải quan."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Chuẩn bị hồ sơ và giải trình khi kiểm tra sau thông quan hải quan."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Luật Hải quan 2014 (Mục 7 - Kiểm tra sau thông quan, thời hiệu 5 năm kể từ ngày đăng ký tờ khai).
- Nghị định 08/2015/NĐ-CP và Thông tư 38/2015/TT-BTC (sửa đổi bởi Thông tư 39/2018/TT-BTC) về trình tự KTSTQ.
- Nghị định 128/2020/NĐ-CP quy định xử phạt vi phạm hành chính trong lĩnh vực hải quan.

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Quyết định KTSTQ (nếu đã có)** | Phạm vi kiểm tra (theo chuyên đề mã HS, trị giá, C/O, hay toàn bộ hoạt động gia công/SXXK) và thời kỳ kiểm tra. |
| **Danh sách tờ khai trong kỳ kiểm tra** | Dữ liệu export từ phần mềm VNACCS và sổ sách kế toán tương ứng. |
| **Hồ sơ chứng từ lưu trữ** | Hợp đồng, Invoice, P/L, B/L, C/O, chứng từ thanh toán ngân hàng, báo cáo quyết toán, định mức. |
| **Báo cáo tài chính & Sổ kho kế toán** | Số liệu tài khoản 152, 154, 155, 131, 331 để đối chiếu chéo với số liệu khai báo hải quan. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Quyết định KTSTQ (nếu đã có)": "<Phạm vi kiểm tra (theo chuyên đề mã HS, trị giá,>",
  "Danh sách tờ khai trong kỳ kiểm tra": "<Dữ liệu export từ phần mềm VNACCS và sổ sách kế >",
  "Hồ sơ chứng từ lưu trữ": "<Hợp đồng, Invoice, P/L, B/L, C/O, chứng từ thanh>",
  "Báo cáo tài chính & Sổ kho kế toán": "<Số liệu tài khoản 152, 154, 155, 131, 331 để đối>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Phân tích phạm vi Quyết định KTSTQ và thành lập tổ ứng phó
  - Đọc kỹ Quyết định KTSTQ: xác định rõ thời kỳ kiểm tra (1-5 năm), đối tượng kiểm tra (mã HS, C/O, trị giá hay tồn kho NPL) và thời hạn kiểm tra.
  - Phân công đầu mối phối hợp giữa 3 bộ phận: Xuất nhập khẩu - Kế toán - Kho/Sản xuất.

### Bước 2: Tự rà soát 4 nhóm rủi ro trọng yếu trước khi tiếp đoàn
  - Nhóm 1 (Mã HS & Thuế): Kiểm tra các mã hàng có thuế suất 0% hoặc có sự thay đổi mã HS giữa các lần nhập.
  - Nhóm 2 (Xuất xứ C/O): Kiểm tra các C/O có dấu hiệu bất thường, hóa đơn bên thứ 3, hoặc hàng quá cảnh thiếu chứng từ vận tải thẳng.
  - Nhóm 3 (Trị giá & Thanh toán): Đối chiếu công nợ và chứng từ thanh toán ngân hàng khớp với giá khai báo.
  - Nhóm 4 (Gia công/SXXK): Kiểm tra chênh lệch tồn kho NPL giữa Hải quan và Sổ kế toán (TK 152, 155).

### Bước 3: Sắp xếp hồ sơ chứng từ khoa học theo từng tờ khai
  - Đóng tập đầy đủ hồ sơ giấy/file mềm theo thứ tự ngày tờ khai, kẹp sẵn chứng từ thanh toán ngân hàng và tài liệu kỹ thuật (Catalogue).
  - Chuẩn bị sẵn bảng giải trình cho các trường hợp đặc biệt (hủy hàng, hao hụt cao, đổi mã hàng nội bộ).

### Bước 4: Làm việc với đoàn kiểm tra và xử lý Biên bản kiểm tra
  - Cung cấp tài liệu đúng trọng tâm yêu cầu, ghi chép đầy đủ các vấn đề đoàn kiểm tra đặt ra.
  - Rà soát kỹ dự thảo Biên bản kiểm tra trước khi ký; nếu có điểm chưa đồng tình về căn cứ pháp lý hoặc số liệu, thực hiện quyền giải trình bổ sung trong thời hạn quy định (thường 5 ngày làm việc) trước khi ban hành Kết luận KTSTQ.

### Bước 5: Thực hiện Kết luận KTSTQ và khắc phục hệ thống nội bộ
  - Nộp đủ số thuế ấn định/tiền phạt theo Kết luận KTSTQ đúng hạn (hoặc thực hiện quyền khiếu nại hành chính nếu có căn cứ pháp lý rõ ràng).
  - Cập nhật lại quy trình chuẩn hóa mã HS, C/O và đối soát kế toán - XNK hàng quý để phòng ngừa lặp lại sai sót.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Thời hiệu KTSTQ là 05 năm kể từ ngày đăng ký tờ khai hải quan (doanh nghiệp bắt buộc lưu giữ hồ sơ ít nhất 5 năm).
- Mức phạt khai sai dẫn đến thiếu số tiền thuế phải nộp thường là 20% số tiền thuế thiếu + tiền chậm nộp 0.03%/ngày.
- Chủ động phát hiện và khai bổ sung TRƯỚC khi có quyết định KTSTQ giúp doanh nghiệp tránh bị phạt hành chính nặng (hoặc chỉ nộp thuế thiếu + chậm nộp).

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Không lưu giữ đủ chứng từ gốc (đặc biệt là C/O, B/L, Catalogue và chứng từ thanh toán) sau 2-3 năm do thay đổi nhân sự XNK.
- [!] Số liệu tồn kho trên Báo cáo quyết toán của XNK không khớp với Báo cáo tài chính của Kế toán.
- [!] Ký Biên bản KTSTQ vội vàng mà không đọc kỹ phần số liệu ấn định thuế hoặc không gửi văn bản giải trình bảo lưu ý kiến đúng hạn.

### Checklist đầu ra bắt buộc
- [ ] Checklist tự kiểm toán hải quan nội bộ theo 4 nhóm rủi ro (HS, C/O, Trị giá, Quyết toán).
- [ ] Danh mục sắp xếp hồ sơ 5 năm chuẩn bị đón đoàn KTSTQ.
- [ ] Mẫu văn bản giải trình chênh lệch số liệu hoặc bảo vệ quan điểm phân loại mã HS.
- [ ] Quy trình phối hợp liên phòng ban (XNK - Kế toán - Kho) trong kỳ kiểm tra.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/xnk-post-clearance-audit-prep.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\xnk-post-clearance-audit-prep` (Windows) hoặc `~/.gemini/config/plugins/xnk-post-clearance-audit-prep` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/xnk-post-clearance-audit-prep/` vào `.agents/skills/xnk-post-clearance-audit-prep` hoặc `.claude/skills/xnk-post-clearance-audit-prep`.

### Cấu trúc tệp trong Repository
```text
xnk-post-clearance-audit-prep/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/xnk-post-clearance-audit-prep/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
├── templates/mau-van-ban-a4-nd30.html  # Mẫu in A4 chuẩn NĐ 30/2020/NĐ-CP
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
