export const TOAST_EVENT = "merit:toast";
export const toast = (message: string) => window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail: message }));
