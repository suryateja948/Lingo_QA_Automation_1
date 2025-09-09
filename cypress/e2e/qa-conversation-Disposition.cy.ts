describe('Login Validation', () => {
    // const loginUrl = 'https://qa.slingo.ai/auth';
    // const conversationUrl = 'https://qa.slingo.ai/conversation';
    //const dashboardUrl = 'https://qa.slingo.ai/dashboard';
    // const validEmail = 'ravi.kumar@bpo.co.in';
    // const validPassword = 'password';
    beforeEach(() => {
        // cy.visit(loginUrl);
        cy.visit(Cypress.env('loginUrl'));
        // cy.get('input[name="username"]').type(validEmail);
        // cy.get('input[name="password"]').type(validPassword);
        cy.get('input[name="username"]').type(Cypress.env('username'));
        cy.get('input[name="password"]').type(Cypress.env('password'));
        cy.get('button[type="submit"]').click();
        cy.contains('Login Successful!', { timeout: 8000 }).should('be.visible');
        // cy.url({ timeout: 8000 }).should('include', dashboardUrl)
        cy.url({ timeout: 8000 }).should('include', Cypress.env('dashboardUrl'));
        cy.contains('Conversations').click();
        cy.get('app-conversation', { timeout: 10000 }).should('be.visible');
        //  cy.url({ timeout: 8000 }).should('include', conversationUrl)
        cy.url({ timeout: 8000 }).should('include', Cypress.env('conversationUrl'));
    });

    it('should open Disposition dropdown and verify options', () => {
        // Step 1: Open Disposition dropdown (5th position => eq(4))
        cy.get('button.dropdown-button').eq(4).contains('Disposition').click();

        // Step 2: Wait until options are visible
        cy.get('.p-dropdown-items', { timeout: 10000 }).should('be.visible');

        // Step 3: Check for both values
        cy.get('.p-dropdown-items .p-dropdown-item')
            .should('contain.text', 'Connected')
            .and('contain.text', 'Call Back Requested');

        // Step 4: Select "Connected"
        cy.get('.p-dropdown-items .p-dropdown-item')
            .contains('Connected')
            .click();

        cy.wait(3000); // Let UI update

        // Step 5: Reopen same dropdown again
        cy.get('button.dropdown-button').eq(4).click();

        cy.get('.p-dropdown-items').should('be.visible');

        // Step 6: Select "Call Back Requested"
        cy.get('.p-dropdown-items .p-dropdown-item')
            .contains('Call Back Requested')
            .click();

        // Step 7: Click ❌ clear icon beside Disposition
        // cy.get('button.dropdown-button').eq(4)
        //     .siblings('[ptooltip="Clear"]')
        //     .should('be.visible')
        //     .click();
    });

});

