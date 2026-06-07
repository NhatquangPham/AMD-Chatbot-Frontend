import { normalizeList, unwrapApiResponse } from "../../api/responseAdapters";
import { shouldUseMock } from "../../config/appConfig";
import { mockDocuments } from "../../mocks/documents.mock";
import { fileExtension } from "../../utils/fileHelpers";
import { documentsApi } from "../../api/documentsApi";

let documents = structuredClone(mockDocuments);
const wait = (ms = 420) => new Promise((resolve) => window.setTimeout(resolve, ms));

function normalizeDocument(document) {
  return {
    ...document,
    filename: document.filename || document.name || "untitled-document",
    type: document.type || fileExtension(document.filename || document.name),
    status: document.status || "indexing",
    chunk_count: document.chunk_count ?? document.chunkCount ?? document.chunks?.length ?? 0,
    uploaded_at: document.uploaded_at || document.created_at || new Date().toISOString(),
  };
}

export async function listDocuments(params = {}) {
  if (!shouldUseMock("documents")) {
    return normalizeList(await documentsApi.list(params), ["knowledge_base_documents"]).map(normalizeDocument);
  }
  await wait();
  return structuredClone(documents).map(normalizeDocument);
}

export async function uploadDocument(file) {
  if (!shouldUseMock("documents")) {
    const body = new FormData();
    body.append("file", file);
    const response = unwrapApiResponse(await documentsApi.upload(body));
    return normalizeDocument(response.document || response);
  }
  await wait(600);
  const document = {
    id: `doc_${Date.now()}`,
    filename: file.name,
    type: fileExtension(file.name),
    status: "indexing",
    chunk_count: 0,
    uploaded_at: new Date().toISOString(),
    chunks: [],
  };
  documents = [document, ...documents];
  return structuredClone(document);
}

export async function deleteDocument(id) {
  if (!shouldUseMock("documents")) return documentsApi.remove(id);
  await wait();
  documents = documents.filter((document) => document.id !== id);
}

export async function reindexDocument(id) {
  if (!shouldUseMock("documents")) {
    const response = unwrapApiResponse(await documentsApi.reindex(id));
    return normalizeDocument(response.document || response);
  }
  await wait();
  documents = documents.map((document) => document.id === id ? { ...document, status: "indexing", chunk_count: 0 } : document);
  return normalizeDocument(structuredClone(documents.find((document) => document.id === id)));
}

export async function getDocumentChunks(id) {
  if (!shouldUseMock("documents")) {
    const response = unwrapApiResponse(await documentsApi.chunks(id));
    if (Array.isArray(response)) return response;
    return response.chunks || response.items || [];
  }
  await wait(250);
  return structuredClone(documents.find((document) => document.id === id)?.chunks || []);
}
