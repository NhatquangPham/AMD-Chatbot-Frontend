import { wait } from "./utils";
import { normalizeRuntimeConfig } from "./config";

const mockSessions = new Map();

const leadSteps = [
  { key: "name", question: "Em xin tên anh/chị để team AMD tiện xưng hô và tiếp nhận yêu cầu nhé?" },
  { key: "contact", question: "Anh/chị để lại email hoặc số điện thoại liên hệ được không ạ?" },
  { key: "project_type", question: "Dự án anh/chị đang quan tâm là chatbot CSKH, AI agent xử lý tài liệu, automation hay một nhu cầu khác?" },
  { key: "timeline", question: "Timeline mong muốn triển khai là khi nào ạ?" },
];

function requestJson(url, options = {}, timeoutMs = 9000) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), timeoutMs);
  return fetch(url, { ...options, signal: controller.signal })
    .then((response) => {
      if (!response.ok) throw new Error("API unavailable");
      return response.json();
    })
    .finally(() => window.clearTimeout(timeout));
}

function sessionFor(sessionId) {
  if (!mockSessions.has(sessionId)) {
    mockSessions.set(sessionId, { leadState: "IDLE", step: 0, fields: {} });
  }
  return mockSessions.get(sessionId);
}

function hasLeadIntent(message) {
  const normalized = message.toLowerCase();
  return ["tư vấn", "báo giá", "chi phí", "triển khai", "demo", "liên hệ", "dự án", "chatbot", "ai agent"].some((signal) => normalized.includes(signal));
}

function faqFallback(message) {
  const normalized = message.toLowerCase();
  if (normalized.includes("amd") || normalized.includes("dịch vụ") || normalized.includes("giải pháp")) {
    return "AMD AI Solutions tư vấn và triển khai chatbot, AI agent xử lý tri thức, workflow automation và các POC AI theo bài toán vận hành cụ thể.";
  }
  if (normalized.includes("timeline") || normalized.includes("bao lâu")) {
    return "Timeline thường phụ thuộc phạm vi, dữ liệu và tích hợp. Một POC nhỏ có thể bắt đầu trước, sau đó mở rộng theo kết quả kiểm thử.";
  }
  return "Em đã ghi nhận câu hỏi. Khi backend RAG sẵn sàng, widget sẽ dùng Knowledge Base để trả lời chính xác hơn. Anh/chị có thể hỏi về dịch vụ, chi phí, timeline hoặc yêu cầu tư vấn.";
}

function fallbackResponse(message, config, payload) {
  const session = sessionFor(payload.session_id);

  if (session.leadState === "COMPLETE") {
    return {
      content: config.handoffMessage,
      handoff: true,
      lead_state: "COMPLETE",
      collected_fields: session.fields,
    };
  }

  if (session.leadState === "COLLECTING") {
    const currentStep = leadSteps[session.step];
    if (currentStep) {
      session.fields[currentStep.key] = message;
      session.step += 1;
    }

    const nextStep = leadSteps[session.step];
    if (nextStep) {
      return {
        content: nextStep.question,
        handoff: false,
        lead_state: "COLLECTING",
        collected_fields: session.fields,
      };
    }

    session.leadState = "COMPLETE";
    return {
      content: `Cảm ơn anh/chị ${session.fields.name || ""}. Em đã ghi nhận thông tin và chuyển team AMD tiếp nhận. ${config.handoffMessage}`,
      handoff: true,
      lead_state: "COMPLETE",
      collected_fields: session.fields,
    };
  }

  if (hasLeadIntent(message)) {
    session.leadState = "COLLECTING";
    session.step = 0;
    return {
      content: leadSteps[0].question,
      handoff: false,
      lead_state: "COLLECTING",
      collected_fields: session.fields,
    };
  }

  return { content: faqFallback(message), handoff: false, lead_state: "IDLE" };
}

export async function loadRuntimeConfig(config) {
  if (config.runtimeConfig === false) return {};
  try {
    const response = await requestJson(`${config.apiBaseUrl}/widget/config`, {}, config.requestTimeoutMs);
    return normalizeRuntimeConfig(response);
  } catch {
    return {};
  }
}

export async function sendMessage(config, payload) {
  try {
    return await requestJson(`${config.apiBaseUrl}/chat/message`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }, config.requestTimeoutMs);
  } catch (error) {
    if (config.fallbackMode === "off" || config.fallbackMode === false) {
      throw error;
    }
    await wait(700);
    const fallback = fallbackResponse(payload.message, config, payload);
    return {
      message: {
        role: "bot",
        content: fallback.content,
        timestamp: new Date().toISOString(),
      },
      session_id: payload.session_id,
      handoff: fallback.handoff,
      lead_state: fallback.lead_state,
      collected_fields: fallback.collected_fields || {},
      fallback: true,
    };
  }
}
