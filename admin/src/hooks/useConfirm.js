import { useState } from "react";

export function useConfirm() {
  const [request, setRequest] = useState(null);
  const ask = (options) => new Promise((resolve) => setRequest({ ...options, resolve }));
  const answer = (value) => {
    request?.resolve(value);
    setRequest(null);
  };
  return { request, ask, confirm: () => answer(true), cancel: () => answer(false) };
}

