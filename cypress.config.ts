import { defineConfig } from "cypress";

export default defineConfig({
  projectId: "eg18nj", // your Dashboard project ID
  e2e: {
    baseUrl: "https://qa.slingo.ai",
    env: {
      loginUrl: "/auth",
      dashboardUrl: "/dashboard",
      analyticsUrl: "/analytics",
      conversationUrl: "/conversation"
    },
    viewportWidth: 1000,
    viewportHeight: 660,
    testIsolation: true,

    retries: {
      runMode: 2,  // number of retries when running `cypress run`
      openMode: 2  // number of retries when running `cypress open`
    },

    setupNodeEvents(on, config) {
      
    },
  },
});
