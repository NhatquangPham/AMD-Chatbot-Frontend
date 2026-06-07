import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import Card from "../components/common/Card";
import PageHeader from "../components/common/PageHeader";
import StatePanel from "../components/common/StatePanel";
import { SETTING_TABS } from "../constants/settingTabs";
import ChatbotSettingsTab from "../features/settings/ChatbotSettingsTab";
import EmailNotificationSettingsTab from "../features/settings/EmailNotificationSettingsTab";
import FieldEditorModal from "../features/settings/FieldEditorModal";
import FollowUpRulesSettingsTab from "../features/settings/FollowUpRulesSettingsTab";
import IntegrationsSettingsTab from "../features/settings/IntegrationsSettingsTab";
import LeadFieldsSettingsTab from "../features/settings/LeadFieldsSettingsTab";
import RuleEditorModal from "../features/settings/RuleEditorModal";
import SettingsTabs from "../features/settings/SettingsTabs";
import { getSettings, testEmailNotification, updateFollowUpRules, updateSettingsSection } from "../features/settings/settingsService";
import { isEmail } from "../utils/validators";

const fieldKeyPattern = /^[a-z][a-z0-9_]*$/;

function uniqueKeys(items) {
  const keys = items.map((item) => item.key);
  return new Set(keys).size === keys.length;
}

function validateChatbot(value) {
  if (!value.bot_name?.trim()) return "Tên bot không được để trống.";
  if (!value.welcome_message?.trim()) return "Welcome message không được để trống.";
  if (!value.handoff_message?.trim()) return "Handoff information không được để trống.";
  return "";
}

function validateLeadFields(fields) {
  if (!fields.length) return "Cần ít nhất một flexible lead field.";
  if (!uniqueKeys(fields)) return "Lead field key không được trùng nhau.";
  const invalid = fields.find((field) => !field.key?.match(fieldKeyPattern) || !field.label?.trim());
  if (invalid) return "Mỗi field cần label và key dạng snake_case bắt đầu bằng chữ.";
  return "";
}

function validateEmail(value) {
  if (!value.enabled) return "";
  if (!isEmail(value.receiver_email)) return "Receiver email không hợp lệ.";
  if (!value.template?.includes("{{name}}") || !value.template?.includes("{{contact}}")) {
    return "Template email cần tối thiểu placeholder {{name}} và {{contact}}.";
  }
  return "";
}

function validateRules(rules) {
  if (!rules.length) return "Cần ít nhất một follow-up rule.";
  const invalid = rules.find((rule) => Number(rule.delay_days) < 0 || !rule.template?.trim());
  if (invalid) return "Mỗi rule cần delay_days không âm và template không rỗng.";
  return "";
}

export default function SettingsPage() {
  const [settings, setSettings] = useState(null);
  const [active, setActive] = useState(SETTING_TABS.CHATBOT);
  const [saving, setSaving] = useState(false);
  const [testingEmail, setTestingEmail] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [fieldEditor, setFieldEditor] = useState({ open: false, field: null });
  const [ruleEditor, setRuleEditor] = useState({ open: false, rule: null });

  const refresh = async () => {
    setError("");
    try {
      setSettings(await getSettings());
    } catch (loadError) {
      setError(loadError.message);
    }
  };

  useEffect(() => { refresh(); }, []);
  if (!settings && !error) return <StatePanel type="loading" title="Đang tải Settings" description="Đọc runtime config và automation rules..." />;
  if (!settings && error) return <StatePanel type="error" title="Không tải được Settings" description={error} actionLabel="Thử lại" onAction={refresh} />;

  const change = (section, value) => setSettings((current) => ({ ...current, [section]: value }));
  const validateSection = (section) => {
    const validators = {
      chatbot: validateChatbot,
      lead_fields: validateLeadFields,
      email_notification: validateEmail,
    };
    const validationError = validators[section]?.(settings[section]) || "";
    if (validationError) setError(validationError);
    return validationError;
  };
  const saveSection = async (section) => {
    if (validateSection(section)) return;
    setSaving(true);
    setError("");
    try {
      await updateSettingsSection(section, settings[section]);
      setNotice("Đã lưu thay đổi runtime config.");
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      setSaving(false);
    }
  };
  const saveRules = async () => {
    const validationError = validateRules(settings.followup_rules);
    if (validationError) {
      setError(validationError);
      return;
    }
    setSaving(true);
    setError("");
    try {
      const rules = await updateFollowUpRules(settings.followup_rules);
      change("followup_rules", rules);
      setNotice("Đã lưu Follow-up Rules.");
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      setSaving(false);
    }
  };
  const sendTestEmail = async () => {
    const validationError = validateEmail(settings.email_notification);
    if (validationError) {
      setError(validationError);
      return;
    }
    setTestingEmail(true);
    setError("");
    try {
      const result = await testEmailNotification(settings.email_notification);
      setNotice(result?.message || "Đã gửi yêu cầu test email notification.");
    } catch (testError) {
      setError(testError.message);
    } finally {
      setTestingEmail(false);
    }
  };

  const saveField = (field) => {
    if (!field.key?.match(fieldKeyPattern) || !field.label?.trim()) {
      setError("Lead field cần label và key dạng snake_case bắt đầu bằng chữ.");
      return;
    }
    const duplicated = settings.lead_fields.some((item) => item.id !== field.id && item.key === field.key);
    if (duplicated) {
      setError(`Lead field key "${field.key}" đã tồn tại.`);
      return;
    }
    setError("");
    const exists = settings.lead_fields.some((item) => item.id === field.id);
    change("lead_fields", exists ? settings.lead_fields.map((item) => item.id === field.id ? field : item) : [...settings.lead_fields, field]);
    setFieldEditor({ open: false, field: null });
  };
  const saveRule = (rule) => {
    if (Number(rule.delay_days) < 0 || !rule.template?.trim()) {
      setError("Follow-up rule cần delay_days không âm và template không rỗng.");
      return;
    }
    setError("");
    const exists = settings.followup_rules.some((item) => item.id === rule.id);
    change("followup_rules", exists ? settings.followup_rules.map((item) => item.id === rule.id ? rule : item) : [...settings.followup_rules, rule]);
    setRuleEditor({ open: false, rule: null });
  };

  return (
    <>
      <PageHeader eyebrow="Runtime control" title="Settings" description="Cấu hình chatbot, lead fields, notification và follow-up rule mà không sửa code." />
      {error ? <div className="mb-5"><StatePanel type="error" title="Không lưu được Settings" description={error} /></div> : null}
      {notice ? <div className="mb-5 flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-700"><Check size={15} /> {notice}</div> : null}
      <Card className="overflow-hidden">
        <SettingsTabs active={active} onChange={setActive} />
        {active === SETTING_TABS.CHATBOT ? <ChatbotSettingsTab saving={saving} value={settings.chatbot} onChange={(value) => change("chatbot", value)} onSave={() => saveSection("chatbot")} /> : null}
        {active === SETTING_TABS.LEAD_FIELDS ? <LeadFieldsSettingsTab fields={settings.lead_fields} saving={saving} onAdd={() => setFieldEditor({ open: true, field: null })} onEdit={(field) => setFieldEditor({ open: true, field })} onDelete={(id) => change("lead_fields", settings.lead_fields.filter((item) => item.id !== id))} onToggle={(id) => change("lead_fields", settings.lead_fields.map((item) => item.id === id ? { ...item, enabled: !item.enabled } : item))} onSave={() => saveSection("lead_fields")} /> : null}
        {active === SETTING_TABS.EMAIL_NOTIFICATION ? <EmailNotificationSettingsTab saving={saving} testing={testingEmail} value={settings.email_notification} onChange={(value) => change("email_notification", value)} onSave={() => saveSection("email_notification")} onTest={sendTestEmail} /> : null}
        {active === SETTING_TABS.FOLLOWUP_RULES ? <FollowUpRulesSettingsTab rules={settings.followup_rules} saving={saving} onAdd={() => setRuleEditor({ open: true, rule: null })} onEdit={(rule) => setRuleEditor({ open: true, rule })} onDelete={(id) => change("followup_rules", settings.followup_rules.filter((item) => item.id !== id))} onToggle={(id) => change("followup_rules", settings.followup_rules.map((item) => item.id === id ? { ...item, is_active: !item.is_active } : item))} onSave={saveRules} /> : null}
        {active === SETTING_TABS.INTEGRATIONS ? <IntegrationsSettingsTab integrations={settings.integrations} /> : null}
      </Card>
      <FieldEditorModal field={fieldEditor.field} open={fieldEditor.open} onClose={() => setFieldEditor({ open: false, field: null })} onSave={saveField} />
      <RuleEditorModal rule={ruleEditor.rule} open={ruleEditor.open} onClose={() => setRuleEditor({ open: false, rule: null })} onSave={saveRule} />
    </>
  );
}
