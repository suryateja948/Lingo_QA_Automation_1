describe('Login Validation', () => {
    beforeEach(() => {
        cy.visit(Cypress.env('loginUrl'));
        cy.get('input[name="username"]').type(Cypress.env('username'));
        cy.get('input[name="password"]').type(Cypress.env('password'));
        cy.get('button[type="submit"]').click();
        cy.contains('Login Successful!', { timeout: 8000 }).should('be.visible');
        cy.url({ timeout: 8000 }).should('include', Cypress.env('dashboardUrl'));
        cy.contains('Conversations').click();
        cy.get('app-conversation', { timeout: 10000 }).should('be.visible');
        cy.url({ timeout: 8000 }).should('include', Cypress.env('conversationUrl'));
    });

    it("should interact with the Fatality dropdown and handle all available options correctly", () => {
        cy.get('.p-dropdown-label', { timeout: 8000 })
            .contains('Fatality Status')
            .parents('.p-dropdown')
            .click();

        //  Select "Fatal Calls"
        cy.get('.p-dropdown-items .p-dropdown-item', { timeout: 8000 })
            .contains('Fatal Calls')
            .click();

        // Reopen the "Fatality Status" dropdown
        cy.get('.p-dropdown-label', { timeout: 8000 })
            .contains('Fatal Calls')
            .parents('.p-dropdown')
            .click();

        //  Select "Non Fatal Calls"
        cy.get('.p-dropdown-items .p-dropdown-item', { timeout: 8000 })
            .contains('Non Fatal Calls')
            .click();
        //cy.get('[ptooltip="Clear"]').first().should('be.visible').click();
        cy.get('body').click(0, 0);
    });
});