import { defineConfig } from "@apps-in-toss/web-framework/config";

export default defineConfig({
  appName: "cheongyak-calc",
  brand: {
    displayName: "청약 가점 계산기",
    primaryColor: "#3182F6",
    icon: "",
  },
  web: {
    host: "localhost",
    port: 5173,
    commands: {
      dev: "vite",
      build: "tsc -b && vite build",
    },
  },
  permissions: [],
});
