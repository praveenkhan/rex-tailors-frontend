const rawApiUrl = import.meta.env.VITE_API_URL?.trim() || "";

export const API_BASE_URL = (
  rawApiUrl || (import.meta.env.DEV ? "http://localhost:5000" : "")
).replace(/\/+$/, "");

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const FIELD_LIMITS = {
  NAME_MAX: 100,
  EMAIL_MAX: 254,
  MESSAGE_MAX: 2000,
};
