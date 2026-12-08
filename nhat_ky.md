# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `2e55f27` | Hỏi trước (Manual) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ đổi thân hàm filterByStatus ở `src/filters.js`; 3 test phần A qua; thử `' Done '` ra T3, không truyền status ra 6 việc và là mảng mới |
| 2 | B | `a82ef62` | Hỏi trước (Manual) | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | Diff chỉ đổi `src/report.js`; 2 test phần B qua cùng test phần A và test cũ; thử mốc 08/12 00:30 ra `{ Nam: 2, Linh: 1, 'Chưa giao': 1 }`, now sai ném `Thời điểm không hợp lệ` |
| 3 | C | `70a3947` | Hỏi trước (Manual) | `src/tasks.js` | tests 14, pass 12, fail 2 | Giữ | Diff chỉ đổi thân renameTask ở `src/tasks.js`; 3 test phần C qua; thử `'   '` ném đúng lỗi, 61 ký tự ném lỗi tối đa 60, T9 ném `Không có việc T9`, danh sách gốc vẫn tên cũ |
| - | D | `9da8ba5` | Không dùng agent | `src/tabs.js` | tests 14, pass 14, fail 0 | Giữ | Tự viết renderTabs, diff chỉ đổi `src/tabs.js`; 2 test phần D qua, toàn bộ 14 test qua; thử `'ACTIVE'` ra `Tất cả (6) · [Đang làm (5)] · Đã xong (1)` |

## Yêu cầu đã gửi

### Lượt 1

Phần A, sửa hàm `filterByStatus(tasks, status)` trong `src/filters.js`: trả các việc theo status, `'all'` là mọi việc, `'active'` là việc chưa xong, `'done'` là việc đã xong. Việc đã xong khi và chỉ khi `done === true`, mọi giá trị khác là chưa xong. Status bỏ khoảng trắng hai đầu, không phân biệt hoa thường; giá trị khác, null, số hoặc không truyền thì lấy mọi việc, không báo lỗi. Luôn trả mảng mới, giữ thứ tự, không đổi danh sách truyền vào. Chỉ sửa `src/filters.js`.

### Lượt 2

Phần B, sửa hàm `countOverdueByAssignee(tasks, now)` trong `src/report.js`: trả đối tượng khóa là tên người phụ trách, giá trị là số việc quá hạn, chỉ gồm người có ít nhất 1 việc, không ai thì `{}`. Quá hạn là chưa xong (`done !== true`) và có `due` dạng YYYY-MM-DD trước ngày của now theo giờ máy (dùng todayLocal, không dùng UTC); hạn đúng hôm nay chưa quá hạn; hạn trống thì bỏ. Tên người bỏ khoảng trắng hai đầu; trống hoặc thiếu thì ghi `Chưa giao`. now không phải Date hợp lệ thì ném Error `Thời điểm không hợp lệ`. Không đổi danh sách vào. Chỉ sửa `src/report.js`.

### Lượt 3

Phần C, sửa hàm `renameTask(list, id, newTitle)` trong `src/tasks.js` (chỉ sửa thân hàm, giữ nguyên mảng tasks và markDone): trả danh sách mới, việc có mã id mang tiêu đề newTitle đã trim, các trường khác và việc khác giữ nguyên, không đổi list gốc. Ném Error đúng nguyên văn: newTitle không phải chuỗi hoặc rỗng sau trim thì `Tiêu đề phải là chuỗi khác rỗng`; dài hơn 60 ký tự sau trim thì `Tiêu đề tối đa 60 ký tự`; không có việc mã id thì `Không có việc ` cộng id (ví dụ `Không có việc T9`).
