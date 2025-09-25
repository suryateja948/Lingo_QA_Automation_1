describe("Tenure Analysis Validation for All Pages", () => {
  const pages = [
    { name: "Dashboard", url: Cypress.env("dashboardUrl"), container: "app-dashboard-overview" },
    { name: "Analytics", url: Cypress.env("analyticsUrl"), container: "app-analytics-overview" },
    { name: "Conversations", url: Cypress.env("conversationUrl"), container: "app-conversation-overview" },
  ];

  const modes = [
    {
      mode: "Day",
      options: [
        { dropdownLabel: "30 days", expectedCalls: "0" },
        { dropdownLabel: "60 days", expectedCalls: "0" },
        { dropdownLabel: "90 days", expectedCalls: "4507" },
      ],
    },
    {
      mode: "Week",
      options: [
        { dropdownLabel: "1 month", expectedCalls: "0" },
        { dropdownLabel: "2 months", expectedCalls: "0" },
        { dropdownLabel: "3 months", expectedCalls: "3545" },
      ],
    },
  ];

  beforeEach(() => {
    cy.visit(Cypress.env("loginUrl"));
    cy.get('input[name="username"]').type(Cypress.env("username"));
    cy.get('input[name="password"]').type(Cypress.env("password"));
    cy.get('button[type="submit"]').click();
    cy.contains("Login Successful!", { timeout: 8000 }).should("be.visible");
    cy.url({ timeout: 8000 }).should("include", Cypress.env("dashboardUrl"));
  });

  pages.forEach((page) => {
    it(`should validate Tenure Analysis on ${page.name}`, () => {
      cy.visit(page.url);

      if (page.container) {
        cy.get(page.container, { timeout: 10000 }).should("be.visible");
      }

      // ✅ Use the custom command
      cy.validateTenureAnalysis(modes);
    });
  });
});




