# Hướng dẫn thiết lập Project Jira cho Green Tech Hub (GTH)

Tài liệu này mô tả các bước cấu hình Project Jira (Scrum) phù hợp với yêu cầu dự án Green Tech Hub và cách chụp màn hình (screenshot) để làm deliverable.

## 1. Tạo Project

1. Đăng nhập Jira (Cloud hoặc Server).
2. Chọn Create project → Scrum software development.
3. Đặt tên:
   - Project name: Green Tech Hub (GTH)
   - Key: GTH

## 2. Cấu hình Workflow

- Sử dụng workflow đơn giản: To Do → In Progress → Code Review → Testing → Done
- Trên Project settings → Workflows, chỉnh sửa transition nếu cần.

## 3. Tạo EPICs

Vào Backlog → Create epic, thêm các EPIC sau (ví dụ):

| Epic Name | Mô tả |
|---|---|
| Foundation & Infrastructure | Thiết lập môi trường phát triển và cấu trúc Git |
| Web Interface (Frontend) | Xây dựng giao diện Landing Page |
| Source Control Management | Quản lý phiên bản và đồng bộ mã nguồn |
| Quality Assurance | Kiểm thử giao diện và quản lý lỗi |

## 4. Tạo User Stories & Tasks (mẫu)

Ví dụ tạo Story thuộc EPIC `Web Interface (Frontend)`:
- Story: "Là một đối tác tiềm năng, tôi muốn để lại thông tin liên hệ để nhận tư vấn." → tạo 1 Story.
  - Trong Story tạo các Task/Sub-task:
    - Task: Thiết kế Form liên hệ
    - Task: Viết mã Validation cho Form
    - Sub-task: Tích hợp CSS cho trạng thái Success/Error

Các trường cần điền cho mỗi Issue (gợi ý):
- Summary: tiêu đề ngắn
- Description: mô tả chi tiết
- Issue Type: Epic / Story / Task / Sub-task / Bug / Risk
- Priority: Low / Medium / High
- Epic Link: (với Story/Task liên quan tới Epic)
- Labels: ví dụ `frontend`, `contact-form`

## 5. Quản lý rủi ro & bug

Tạo Issue Type `Risk` hoặc `Bug` và điền các thông tin:
- Example Risk: "Xung đột mã nguồn khi Merge" — Priority: High — Mitigation: Yêu cầu PR + code review
- Example Bug: "Form liên hệ không nhận được ký tự tiếng Việt" — Priority: High — Linked Issues: GTH-02

## 6. Sử dụng Scrum Board và báo cáo

- Sử dụng Board để kéo task qua các trạng thái.
- Kiểm tra Burndown chart và Velocity (Reports → chọn Sprint reports / Burndown chart).

## 7. Cách chụp màn hình bảng Jira (Deliverable yêu cầu)

1. Mở Board (Board view) trong Jira, điều chỉnh lọc hiển thị để tất cả Task bạn muốn show đều hiển thị (ví dụ Sprint hoặc Backlog view).
2. Mở rộng cột để nhìn thấy trạng thái Task.
3. Chụp màn hình toàn bộ board (Windows: `Win+Shift+S` chọn vùng hoặc `Print Screen`), lưu file PNG/JPG.
4. Kiểm tra ảnh chụp: đảm bảo tiêu đề Project, cột trạng thái và các issue (tên, key, status) hiện rõ. Nếu ảnh dài, có thể chụp nhiều ảnh theo từng phần.

## 8. Xuất danh sách Issues (tuỳ chọn)

- Từ Issues → Search for issues → Sử dụng JQL để lọc (ví dụ `project = GTH ORDER BY rank`), sau đó chọn Export → CSV (Current fields) để lưu file CSV; gửi file CSV kèm ảnh chụp màn hình như deliverable.

## 9. Gợi ý nội dung ảnh chụp để nộp deliverable

- Ảnh 1: Jira Board (Scrum Board) hiển thị các Task đã ở trạng thái Done.
- Ảnh 2: Backlog/Issues list (có Filter hiển thị Epic và liên kết Story/Task).
- Ảnh 3: Chi tiết một Issue mẫu (ví dụ Bug hoặc Story) với các trường Priority, Linked Issues, Description đầy đủ.

## 10. Gợi ý commit message & liên kết Jira

- Mỗi commit phải chứa mã Issue (ví dụ `GTH-2: add contact form validation`).
- Khi merge PR, viết mô tả PR liên kết các Issue tương ứng.

---

Nếu bạn muốn, mình có thể:
- Tạo file CSV mẫu chứa các Issue theo cấu trúc Jira import (đã thêm `jira_sample_issues.csv`).
- Hướng dẫn chi tiết từng bước chụp ảnh màn hình và chuẩn bị thư mục nộp (zip).
