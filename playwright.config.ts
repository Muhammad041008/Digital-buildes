import { defineConfig } from "@playwright/test";

// Test apni alag temporary file mein leads likhte hain, asli database ko nahi chhote.
export default defineConfig({
  testDir: "./tests",
  workers: 1,
  use: { baseURL: "http://localhost:3100" },
  webServer: {
    command: "npm run build && node tests/blob-server.mjs",
    url: "http://localhost:3100",
    timeout: 240_000,
    env: { MONGODB_URI: "", RESEND_API_KEY: "", LEADS_FILE: "", ADMIN_PASSWORD: "test-password-123", ADMIN_SECRET: "test-secret-test-secret-test-secret-123" },
  },
});
