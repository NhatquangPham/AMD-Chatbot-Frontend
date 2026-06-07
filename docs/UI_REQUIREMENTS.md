# UI Requirements

## Global states

Mỗi màn hình dữ liệu phải có loading, empty và error pattern. Action quan trọng có feedback cục bộ, không khóa toàn bộ trang.

## Admin routes

### Login

Email, password, loading, lỗi đăng nhập, mock JWT và redirect.

### Dashboard

Bốn overview cards: total leads, new leads, pending follow-ups, documents indexed. Không có chart nâng cao.

### Knowledge Base

Upload `.pdf`, `.docx`, `.txt`, `.md`; list tên file, ngày upload, trạng thái, chunk count; delete, re-index, preview chunks.

### Leads

Search, filter status, sort created date; hiển thị ID, name, contact, project type, status, created at, next follow-up, note summary.

### Lead Detail

Thông tin lead, flexible fields, chat log, manual status, note editor, follow-up history và manual follow-up job create hook.

### Follow-ups

Filter, lead link, action type, scheduled date, status, result note và result editor.

### Settings

Tabs Chatbot, Lead Fields, Email Notification, Follow-up Rules, Integrations. Integrations phải ghi rõ out of scope v1.

### Widget Preview

Khung website demo, widget live theo mock settings và embed snippet.

## Widget states

Floating button, open/close, header, bot/user bubbles, typing, timestamp, input, send, loading, error, handoff và mobile responsive.
