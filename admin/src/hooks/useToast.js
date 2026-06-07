import { useState } from "react";

export function useToast(timeout = 2600) {
  const [toast, setToast] = useState(null);
  const showToast = (message, type = "success") => {
    setToast({ message, type });
    window.setTimeout(() => setToast(null), timeout);
  };
  return { toast, showToast, dismissToast: () => setToast(null) };
}

