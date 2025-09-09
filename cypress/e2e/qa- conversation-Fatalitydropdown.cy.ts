describe('Login Validation', () => {
    //const loginUrl = 'https://qa.slingo.ai/auth';
    // const conversationUrl = 'https://qa.slingo.ai/conversation';
    // const dashboardUrl = 'https://qa.slingo.ai/dashboard';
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
        // cy.url({ timeout: 8000 }).should('include', conversationUrl)
        cy.url({ timeout: 8000 }).should('include', Cypress.env('conversationUrl'));
    });
    it('should interact with Fatality  dropdown for all options whichever available', () => {
        cy.get('.p-dropdown-label', { timeout: 8000 })
            .contains('Fatality Status')
            .parents('.p-dropdown')
            .click();

        // Step 2: Select "Fatal Calls"
        cy.get('.p-dropdown-items .p-dropdown-item', { timeout: 8000 })
            .contains('Fatal Calls')
            .click();


        //cy.wait(3000); 

        // Step 3: Reopen the "Fatality Status" dropdown
        cy.get('.p-dropdown-label', { timeout: 8000 })
            .contains('Fatal Calls')
            .parents('.p-dropdown')
            .click();

        // Step 4: Select "Non Fatal Calls"
        cy.get('.p-dropdown-items .p-dropdown-item', { timeout: 8000 })
            .contains('Non Fatal Calls')
            .click();
        cy.get('[ptooltip="Clear"]').first().should('be.visible').click();
    });
});