describe('Login Validation', () => {
    // const loginUrl = 'https://qa.slingo.ai/auth';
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
        //cy.url({ timeout: 8000 }).should('include', conversationUrl)
        cy.url({ timeout: 8000 }).should('include', Cypress.env('conversationUrl'));
    });


    it('should interact with Customer Emotion dropdown for all options and clear it', () => {
        // Step 1: Open Agent Emotion
        cy.get('.p-dropdown-label', { timeout: 10000 })
            .contains('Customer Emotion')
            .parents('.p-dropdown')
            .click();

        // Step 2: Select "Positive"
        cy.get('.p-dropdown-items .p-dropdown-item')
            .contains('Positive')
            .click();

        cy.wait(3000);

        // Step 3: Select "Negative"
        cy.get('.p-dropdown-label')
            .contains('Positive')
            .parents('.p-dropdown')
            .click();

        cy.get('.p-dropdown-items .p-dropdown-item')
            .contains('Negative')
            .click();

        cy.wait(3000);

        // Step 4: Select "Neutral"
        cy.get('.p-dropdown-label')
            .contains('Negative')
            .parents('.p-dropdown')
            .click();

        cy.get('.p-dropdown-items .p-dropdown-item')
            .contains('Neutral')
            .click();

        cy.wait(3000);
        // Now locate the correct dropdown-button by index (Agent Emotion)
        cy.get('.dropdown-button').eq(3).within(() => {
            // Confirm current selection is 'Neutral'
            cy.get('.p-dropdown-label').should('contain.text', 'Neutral');


        });

        cy.wait(3000);

        // Optional blur click
        cy.get('body').click(0, 0);

        // Final check: it should be reset
        cy.get('.dropdown-button').eq(3).within(() => {
            cy.get('.p-dropdown-label').should('contain.text', 'Neutral');
            // Now click Clear button
            cy.get('[ptooltip="Clear"]').should('be.visible').click({ force: true });

        });
        cy.wait(3000);
        cy.get('.dropdown-button').eq(3).find('.p-dropdown-label', { timeout: 10000 })
            .should('contain.text', 'Neutral');
    });
});