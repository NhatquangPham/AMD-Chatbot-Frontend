export const leadTone = {
  NEW: "cyan",
  CONTACTED: "blue",
  CONSULTING: "violet",
  QUOTED: "amber",
  NEGOTIATING: "orange",
  WON: "green",
  LOST: "red",
  COLD: "slate",
};

export const documentTone = {
  indexing: "amber",
  ready: "green",
  error: "red",
};

export const followupTone = {
  pending: "amber",
  sent: "green",
  cancelled: "slate",
};

export function labelFromKey(value = "") {
  return value
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

