
describe("Dashboard UI Validation for All Pages", () => {
  const pages = [
    { name: "Dashboard", url: Cypress.env("dashboardUrl"), container: "app-dashboard-overview", dropdownIndex: 1 },
    { name: "Conversations", url: Cypress.env("conversationUrl"), container: "app-conversation-overview", dropdownIndex: 1 },
    { name: "Agent Analytics", url: Cypress.env("analyticsUrl"), container: "app-analytics-overview", dropdownIndex: 2 },
  ];

  beforeEach(() => {
    cy.visit(Cypress.env("loginUrl"));
    cy.get('input[name="username"]').type(Cypress.env("username"));
    cy.get('input[name="password"]').type(Cypress.env("password"));
    cy.get('button[type="submit"]').click();
    cy.contains("Login Successful!", { timeout: 8000 }).should("be.visible");
  });

  pages.forEach((page) => {
    it(`should interact with Select Agent dropdown on ${page.name} page`, () => {
      cy.visit(page.url);
      cy.validateSelectAgent(page.container, page.dropdownIndex);
    });
  });
});






