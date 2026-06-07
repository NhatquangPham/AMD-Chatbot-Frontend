export const mockSettings = {
  chatbot: {
    bot_name: "Ami by AMD",
    avatar_url: "",
    welcome_message: "Xin chào, tôi là Ami. Tôi có thể giúp anh/chị khám phá giải pháp AI phù hợp.",
    handoff_message: "Team AMD sẽ liên hệ trong vòng 24h làm việc. Hỗ trợ gấp qua Zalo: 0900 000 000.",
    zalo_number: "0900 000 000",
    calendly_link: "https://calendly.com/amd-ai/discovery",
    default_language: "VI",
    working_hours: { start: "08:30", end: "17:30", timezone: "Asia/Ho_Chi_Minh" },
  },
  lead_fields: [
    { id: "field_1", key: "project_type", label: "Loại dự án", enabled: true, requirement: "required" },
    { id: "field_2", key: "scale", label: "Quy mô", enabled: true, requirement: "if_suitable" },
    { id: "field_3", key: "timeline", label: "Timeline", enabled: true, requirement: "required" },
    { id: "field_4", key: "budget_range", label: "Ngân sách", enabled: true, requirement: "optional" },
    { id: "field_5", key: "current_problem", label: "Vấn đề hiện tại", enabled: true, requirement: "if_suitable" },
    { id: "field_6", key: "note", label: "Ghi chú thêm", enabled: false, requirement: "optional" },
  ],
  email_notification: {
    enabled: true,
    receiver_email: "sales@amd.vn",
    provider: "sendgrid",
    template: "Có lead mới: {{name}} - {{contact}}\nDự án: {{project_type}}\nTimeline: {{timeline}}",
  },
  followup_rules: [
    { id: "rule_1", trigger_status: "NEW", delay_days: 1, action_type: "email_internal", template: "Lead {{name}} chưa được liên hệ.", is_active: true },
    { id: "rule_2", trigger_status: "QUOTED", delay_days: 3, action_type: "email_customer", template: "AMD muốn hỏi thăm về dự án {{project_type}}.", is_active: true },
    { id: "rule_3", trigger_status: "QUOTED", delay_days: 7, action_type: "email_customer", template: "Anh/chị cần AMD hỗ trợ thêm thông tin gì?", is_active: true },
    { id: "rule_4", trigger_status: "CONSULTING", delay_days: 5, action_type: "email_internal", template: "Nhắc team cập nhật kết quả tư vấn.", is_active: true },
    { id: "rule_5", trigger_status: "COLD", delay_days: 14, action_type: "email_customer", template: "AMD gửi anh/chị một cập nhật giải pháp mới.", is_active: false },
  ],
  integrations: [
    { id: "zalo", name: "Zalo OA", status: "coming_soon" },
    { id: "hubspot", name: "HubSpot CRM", status: "coming_soon" },
  ],
};

