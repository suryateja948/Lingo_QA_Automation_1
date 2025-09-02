import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "https://qa.slingo.ai",   // base for all tests
    env: {
      loginUrl: "/auth",
      dashboardUrl: "/dashboard",
      analyticsUrl: "/analytics",
      conversationUrl: "/conversation"
    },
    testIsolation: true,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});

