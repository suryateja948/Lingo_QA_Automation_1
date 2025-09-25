// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })



Cypress.Commands.add(
  "validateTenureAnalysis",
  (modes: { mode: string; options: { dropdownLabel: string; expectedCalls: string }[] }[]) => {
    // Open Tenure Analysis modal
    cy.get('button[ptooltip="Tenure Analysis"]', { timeout: 10000 }).should("be.visible").click();
    cy.get(".p-dialog", { timeout: 15000 }).should("be.visible");
    cy.get(".p-dialog-header").should("contain.text", "Tenure Analysis");

    // Loop through modes (Day / Week) and their options
    modes.forEach(({ mode, options }) => {
      cy.get(".p-dialog .btn").contains(mode).click();
      cy.get(".p-dialog .btn.selected").should("contain.text", mode);

      options.forEach(({ dropdownLabel, expectedCalls }) => {
        cy.get(".p-dialog .p-dropdown").first().click();
        cy.get(".p-dropdown-items .p-dropdown-item").contains(dropdownLabel).click();

        // Verify value is updated
        cy.get(".p-dialog .count-text", { timeout: 10000 })
          .should("not.be.empty")
          .and("contain.text", expectedCalls);
      });
    });

    // Validate chart exists
    cy.get(".p-dialog")
      .find('canvas[data-zr-dom-id="zr_0"]', { timeout: 15000 })
      .should("exist")
      .and("be.visible");

    // Close modal
    cy.get(".p-dialog-header button[aria-label='Close']").should("be.visible").click();
    cy.get(".p-dialog").should("not.exist");
  }
);

Cypress.Commands.add("validateSelectAgent", (containerSelector?: string, dropdownIndex: number = 1) => {
  cy.fixture("agents").then((agentNames: string[]) => {
    agentNames.forEach((agent) => {
      // Make sure container (page-specific) is loaded before interacting
      if (containerSelector) {
        cy.get(containerSelector, { timeout: 10000 }).should("be.visible");
      }

      // Open Select Agent dropdown at the correct index
      cy.get("p-dropdown").eq(dropdownIndex).click();

      // Pick the agent
      cy.contains(".p-dropdown-item", agent, { timeout: 8000 }).click({ force: true });

      // Verify agent is selected
      cy.get("p-dropdown").eq(dropdownIndex).should("contain.text", agent);
    });
  });
});
