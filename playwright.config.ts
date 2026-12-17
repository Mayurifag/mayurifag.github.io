import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  use: {
    baseURL: process.env.ASTRO_URL,
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: {
    command: "bunx --bun astro preview --host 127.0.0.1 --port 0 --ignore-lock",
    wait: { stdout: /(?<astro_url>http:\/\/127\.0\.0\.1:\d+)/ },
  },
});
