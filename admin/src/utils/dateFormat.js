const dateTimeFormatter = new Intl.DateTimeFormat("vi-VN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Ho_Chi_Minh",
});

const dateFormatter = new Intl.DateTimeFormat("vi-VN", {
  dateStyle: "medium",
  timeZone: "Asia/Ho_Chi_Minh",
});

export function formatDateTime(value) {
  if (!value) return "Chưa lên lịch";
  return dateTimeFormatter.format(new Date(value));
}

export function formatDate(value) {
  if (!value) return "N/A";
  return dateFormatter.format(new Date(value));
}

export function formatRelativeDate(value) {
  if (!value) return "Chưa lên lịch";
  const deltaDays = Math.round((new Date(value).getTime() - Date.now()) / 86400000);
  if (deltaDays === 0) return "Hôm nay";
  if (deltaDays === 1) return "Ngày mai";
  if (deltaDays === -1) return "Hôm qua";
  return deltaDays > 0 ? `${deltaDays} ngày tới` : `${Math.abs(deltaDays)} ngày trước`;
}

