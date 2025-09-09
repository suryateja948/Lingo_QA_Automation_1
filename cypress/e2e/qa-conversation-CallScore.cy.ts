describe('Login Validation', () => {
    // const loginUrl = 'https://qa.slingo.ai/auth';
    //const conversationUrl = 'https://qa.slingo.ai/conversation';
    // const dashboardUrl = 'https://qa.slingo.ai/dashboard';
    // const validEmail = 'ravi.kumar@bpo.co.in';
    // const validPassword = 'password';
    beforeEach(() => {
        //cy.visit(loginUrl);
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



    it('should interact with Call Score Range dropdown and clear selection', () => {
        // Step 1: Open the dropdown
        cy.get('.p-dropdown-label', { timeout: 8000 })
            .contains('Call Score Range')
            .parents('.p-dropdown')
            .click();

        // Step 2: Select "Above 85"
        cy.get('.p-dropdown-items .p-dropdown-item', { timeout: 8000 })
            .contains('Above 85')
            .click();

        // cy.wait(3000); // Let UI settle if needed

        // Step 3: Reopen dropdown
        cy.get('.p-dropdown-label', { timeout: 8000 })
            .contains('Above 85')
            .parents('.p-dropdown')
            .click();

        // Step 4: Select "Below 85"
        cy.get('.p-dropdown-items .p-dropdown-item', { timeout: 8000 })
            .contains('Below 85')
            .click();

        // cy.wait(3000); // Let UI settle again

        // Step 5: Click the ❌ Clear button (with tooltip "Clear")
        cy.get('[ptooltip="Clear"]').first().should('be.visible').click();
    });
});