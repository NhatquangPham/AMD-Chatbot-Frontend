# Admin Routes Map

| Route | Screen | Access |
|---|---|---|
| `/login` | Login | Public |
| `/` | Dashboard Home | Protected |
| `/knowledge-base` | Knowledge Base | Protected |
| `/leads` | Lead List | Protected |
| `/leads/:leadId` | Lead Detail | Protected |
| `/follow-ups` | Follow-up Management | Protected |
| `/settings` | Settings | Protected |
| `/widget-preview` | Widget Preview | Protected |
| `*` | Not Found | Public |

Route constants được định nghĩa tại `admin/src/routes/routePaths.js`.

