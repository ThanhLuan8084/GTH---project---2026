# Green Tech Hub — Mô tả dự án và hướng dẫn triển khai (Tiếng Việt)

## 1. MÔ TẢ DỰ ÁN (Context)

- Tên dự án: Green Tech Hub (GTH)
- Mục tiêu: Xây dựng Website giới thiệu (Landing Page) để kêu gọi đối tác cung cấp giải pháp công nghệ bảo vệ môi trường.
- Yêu cầu kỹ thuật: HTML5, CSS3 (Tailwind được dùng trong project), JavaScript, Git. Quản lý công việc/issue bằng Jira.

## 2. NỘI DUNG THỰC HIỆN (Tasks)

### I. Mô hình hóa quản lý dự án bằng Jira

1) Thiết lập Project
- Project Name: Green Tech Hub (GTH)
- Project Type: Scrum Software Project
- Key: GTH
- Workflow (standard): To Do → In Progress → Code Review → Testing → Done

2) Xây dựng Product Backlog

2.1) EPICs (mẫu)

| Epic Name | Mô tả |
|---|---|
| Foundation & Infrastructure | Thiết lập môi trường phát triển và cấu trúc Git |
| Web Interface (Frontend) | Xây dựng giao diện Landing Page quảng bá dự án |
| Source Control Management | Quản lý phiên bản và đồng bộ mã nguồn lên Cloud |
| Quality Assurance | Kiểm thử giao diện và quản lý lỗi phát sinh |

2.2) User Stories mẫu

- EPIC: Web Interface (Frontend)
  - Story 1: Là một khách truy cập, tôi muốn xem các giải pháp công nghệ xanh để hiểu về giá trị của dự án.
  - Story 2: Là một đối tác tiềm năng, tôi muốn để lại thông tin liên hệ để nhận tư vấn.
- EPIC: Source Control Management
  - Story 3: Là một developer, tôi muốn quản lý mã nguồn theo nhánh để tránh xung đột khi làm việc nhóm.

3) Phân rã công việc (Task & Sub-task) — ví dụ cho Story 2
- Task 1: Thiết kế Form liên hệ (Họ tên, Email, Lời nhắn).
- Task 2: Viết mã Validation cho Form (Kiểm tra định dạng Email).
- Sub-task: Tích hợp CSS cho trạng thái Success/Error của Form.

### II. Triển khai Website và Quản lý với Git

1) Quy trình Git Flow (Áp dụng cho Project GTH)
- Khởi tạo: `git init` tại thư mục green-tech-hub.
- Tạo `.gitignore` (đã thêm `.vscode`, `node_modules`, `dist`, `src/css/output.css`).
- Phân nhánh:
  - Nhánh chính: `main` (chứa code ổn định).
  - Nhánh tính năng: `feature/landing-page`, `feature/contact-form`.
- Quy tắc Commit: commit message phải bao gồm mã Issue từ Jira.
  - Ví dụ: `git commit -m "GTH-1: add footer and social media icons"`

2) Xây dựng nội dung Website (đã triển khai trong `src/index.html`):
- Hero Section: thông điệp "Technology for a Greener Future".
- Solutions Section: Solar Energy, Waste Management, Smart Irrigation.
- Contact Form: thu thập Họ tên, Email, Lời nhắn (validation client-side trong `src/js/contact.js`).

3) Đẩy mã nguồn lên GitHub/GitLab
- Tạo repo trực tuyến: `GTH-Project-2026`.
- Kết nối remote: `git remote add origin [URL]`.
- Đẩy từ nhánh tính năng và mở Pull Request để merge vào `main`.

### III. Theo dõi và Kiểm soát chất lượng

1) Scrum Board
- Di chuyển Task qua các trạng thái dựa trên tiến độ.
- Gán Story/Task cho từng thành viên.

2) Quản lý rủi ro & lỗi
- Issue Type: Risk
  - Ví dụ: Xung đột mã nguồn khi Merge — Mức độ: Cao — Biện pháp: Yêu cầu Pull Request và Review.
  - Giao diện vỡ trên Mobile — Mức độ: Trung bình — Biện pháp: Sử dụng CSS Media Queries và test trên thiết bị.

- Issue Type: Bug
  - Ví dụ bug: Form liên hệ không nhận được ký tự tiếng Việt — Priority: High — Linked Issues: Relates to GTH-02.

3) Báo cáo tiến độ
- Kiểm tra Burndown Chart và Velocity Chart theo Sprint; đảm bảo tiến độ thực tế nằm gần đường lý tưởng.

### IV. SẢN PHẨM BÀN GIAO (Deliverables)

1) Link Repository: tạo repo `GTH-Project-2026` trên GitHub/GitLab và đẩy toàn bộ lịch sử commit.
2) Ảnh chụp màn hình bảng Jira với các Task ở trạng thái "Done" (người thực hiện cần capture từ Jira).
3) Tệp nén `.zip` chứa mã nguồn Website (hướng dẫn ở phần cuối tài liệu).

## Hướng dẫn chạy project local (quick-start)

1. Cài Node/npm nếu chưa có. Kiểm tra:
```
node -v
npm -v
```
2. Cài dependencies (nếu cần):
```
npm install
```
3. (Tùy chọn) Build CSS với Tailwind (nếu muốn):
```
npm run build-css
```
4. Chạy dev server:
```
npm start
```
5. Mở `src/index.html` hoặc URL do `live-server` cung cấp.

## Cách đóng gói (zip) mã nguồn trên Windows PowerShell

Chạy từ thư mục gốc project:
```powershell
Compress-Archive -Path .\* -DestinationPath ..\GTH-Project-2026.zip -Force
```

> Lưu ý: trước khi nén, đảm bảo file `.git` và `node_modules` đã được xử lý theo chính sách giao nén bạn muốn (hoặc loại trừ bằng `-Exclude`).

---

Tài liệu này tóm tắt yêu cầu và các bước thực hiện. Nếu bạn muốn, mình sẽ:
- Tạo repository trên GitHub (yêu cầu URL/credential hoặc bạn tạo và share URL),
- Tạo các nhánh `feature/*`, commit mẫu theo rule (GTH-xxx),
- Chạy `npm install`, build CSS và tạo file zip, và báo log/ảnh chụp màn hình kết quả.
