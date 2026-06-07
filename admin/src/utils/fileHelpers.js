export const ACCEPTED_DOCUMENT_TYPES = [".pdf", ".docx", ".txt", ".md"];

export function isAcceptedDocument(fileName = "") {
  const lowerName = fileName.toLowerCase();
  return ACCEPTED_DOCUMENT_TYPES.some((extension) => lowerName.endsWith(extension));
}

export function fileExtension(fileName = "") {
  return fileName.split(".").pop()?.toUpperCase() || "FILE";
}

