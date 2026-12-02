import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// In production Hosting serves this app and rewrites /api/** to the ntApi function.
// In dev the same /api paths are proxied to the deployed function of the Firebase project in .env.local.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const project = env.VITE_FIREBASE_PROJECT_ID || "team-akshay-sharma";
  return {
    plugins: [react()],
    appType: "spa",
    server: {
      port: 5173,
      proxy: {
        "/api": {
          target: `https://us-central1-${project}.cloudfunctions.net`,
          changeOrigin: true,
          rewrite: (path) => `/ntApi${path}`,
        },
      },
    },
  };
});
