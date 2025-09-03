import { defineConfig } from "cypress";

export default defineConfig({
  projectId: "eg18nj",      // Add your Dashboard project ID here
  e2e: {
    baseUrl: "https://qa.slingo.ai",   // base for all tests
    env: {
      loginUrl: "/auth",
      dashboardUrl: "/dashboard",
      analyticsUrl: "/analytics",
      conversationUrl: "/conversation"
    },
    viewportWidth: 1000,
    viewportHeight:660,
    testIsolation: true,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});

