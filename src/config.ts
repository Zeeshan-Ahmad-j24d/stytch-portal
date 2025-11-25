// src/config.ts
// Use Vite environment variables (`import.meta.env`).
// Prefix your env vars with `VITE_` in your `.env` files (e.g. VITE_STYTCH_PUBLIC_TOKEN).
export const config = {
  stytchPublicToken: import.meta.env.VITE_STYTCH_PUBLIC_TOKEN || "",
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || "",
};
