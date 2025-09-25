// cypress/support/commands.d.ts
declare namespace Cypress {
  interface Chainable {
    /**
     * Validates Tenure Analysis modal for given modes (Day/Week + options).
     * @example cy.validateTenureAnalysis(modes)
     */
    validateTenureAnalysis(
      modes: { mode: string; options: { dropdownLabel: string; expectedCalls: string }[] }[]
    ): Chainable<void>;
  }
}

declare namespace Cypress {
  interface Chainable {
    /**
     * Validates the Select Agent dropdown by iterating through agents.json
     * and checking selection works for each agent.
     * @param containerSelector optional container to wait for before interaction
     * @param dropdownIndex index of the p-dropdown (default = 1)
     * @example cy.validateSelectAgent('app-dashboard-overview', 1)
     * @example cy.validateSelectAgent('app-agent-analytics', 2)
     */
    validateSelectAgent(containerSelector?: string, dropdownIndex?: number): Chainable<void>;
  }
}


