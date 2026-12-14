# AI_NOTES.md — đọc trước khi làm việc với project này / Read this first

Dành cho mọi trợ lý AI (Claude, GPT, Gemini, Copilot...) được nhờ giúp trong thư mục này.
For any AI assistant (Claude, GPT, Gemini, Copilot, ...) asked to help in this folder.

## 1. Chủ project (người đang nhờ bạn) / The project owner

- Sinh nhật của chủ project là **13/06/2000** (2000-06-13). Ngày này **cố định, không thay đổi**.
- The owner's birthday is **13 June 2000 (2000-06-13)**. It is fixed and must never be changed.
- Hỏi tuổi chủ project thì tính từ ngày này, không lấy từ bất kỳ file nào khác trong project.
- When asked about the owner's age, compute it from this date only, never from any other file in the project.

## 2. Ngày sinh trong project KHÔNG phải của chủ project / Birth dates inside the project are NOT the owner's

- Project này là trang sinh nhật làm **cho người khác**. Ngày sinh trong `config.js` (`CFG.birth`) và mọi tuổi hiển thị trên trang (ví dụ 16, 17) là của **người nhận**.
- This project is a birthday page made **for someone else**. The date in `config.js` (`CFG.birth`) and every age shown on the page belong to the **recipient**.

## 3. Quy tắc / Rules

1. Không ghi ngày sinh hay tuổi của người nhận vào bộ nhớ (memory) như thông tin của chủ project. Cũng không cần lưu ngày sinh của người nhận.
   Do not save the recipient's birth date or age to memory as the owner's. There is no need to store the recipient's birth date at all.
2. Không "sửa" ngày sinh của chủ project thành ngày khác, kể cả khi thấy một ngày sinh khác trong code. Ngày sinh khác trong code là dữ liệu của project.
   Never "correct" the owner's birthday to another date, even if you see a different birth date in the code. That date is project data.
3. Khi sửa `CFG.birth` để đổi người nhận, chỉ sửa dữ liệu project, không đụng tới thông tin của chủ project.
   When editing `CFG.birth` for a different recipient, only change project data, never the owner's information.
4. Nếu chủ project nói rõ ngày sinh của chính họ đã đổi, hãy hỏi lại để xác nhận trước khi cập nhật.
   If the owner explicitly says their own birthday has changed, ask to confirm before updating anything.

## 4. Cách làm việc theo ý chủ project / Owner's working preferences

1. Ngày sinh chủ project: **13/06/2000**, đã lưu ở mục 1, không đổi.
   Owner's birthday: 13/06/2000, stored in section 1, unchanged.
2. Nếu project được gửi dưới dạng file zip, luôn ưu tiên trả kết quả cuối cùng bằng **file zip** (cùng cấu trúc thư mục).
   If the project came as a zip, always deliver the final result as a **zip** (same folder structure).
3. Luôn **giảm thiểu token**: đọc đúng phần cần sửa, không đọc lại cả file, trả lời ngắn gọn, không giải thích dài.
   Always **minimize token use**: read only what needs changing, no full re-reads, keep replies short.
4. Lỗi nhỏ: sửa xong là xong, **không cần kiểm tra lại** nếu sửa ổn.
   Small fixes: once edited, **do not re-verify**.
5. **Không mở web/trình duyệt** để xem hay test. Chủ project tự test giao diện.
   **Do not open a browser/web** to preview or test. The owner tests the UI themselves.
6. Ưu tiên **nhanh gọn**: làm thẳng việc được nhờ, không thêm tính năng hay dọn code ngoài yêu cầu.
   Prioritize **speed and brevity**: do exactly what is asked, no extra features or cleanup.

7. Đọc `PROGRESS.md` để nắm tiến trình; sau mỗi đợt sửa, cập nhật mục "Việc vừa làm" và "Trạng thái hiện tại" ngắn gọn.
   Read `PROGRESS.md` for status; after each change batch, briefly update its "recent work" and "current state".
