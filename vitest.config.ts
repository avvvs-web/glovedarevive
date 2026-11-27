import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
      // `server-only` throws outside React Server Components; tests run server code directly.
      "server-only": path.resolve(__dirname, "tests/stubs/empty.ts"),
    },
  },
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
    // One in-memory Postgres per test file; files run in separate workers.
    pool: "forks",
    testTimeout: 30_000,
    env: {
      NODE_ENV: "test",
      AUTH_SECRET: "test-secret-that-is-long-enough-for-hs256-signing",
      ADMIN_EMAIL: "admin@revive.test",
      ADMIN_PASSWORD: "correct-horse-battery",
    },
  },
});
