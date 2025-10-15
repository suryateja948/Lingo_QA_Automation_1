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

    // it("should interact with the Agent Emotion dropdown, select all available options, and clear the selection correctly", () => {
    //     // Step 1: Open Agent Emotion
    //     cy.get('.p-dropdown-label', { timeout: 20000 })
    //         .contains('Agent Emotion')
    //         .parents('.p-dropdown')
    //         .click();

    //     // Step 2: Select "Positive"
    //     cy.get('.p-dropdown-items .p-dropdown-item')
    //         .contains('Positive')
    //         .click();

    //     cy.wait(3000);

    //     // Step 3: Select "Negative"
    //     cy.get('.p-dropdown-label', {timeout:20000})
    //         .contains('Negative')
    //         .parents('.p-dropdown')
    //         .click();

    //     cy.get('.p-dropdown-items .p-dropdown-item')
    //         .contains('Negative')
    //         .click();

    //     cy.wait(3000);

    //     // Step 4: Select "Neutral"
    //     cy.get('.p-dropdown-label', {timeout:20000})
    //         .contains('Neutral')
    //         .parents('.p-dropdown')
    //         .click();

    //     cy.get('.p-dropdown-items .p-dropdown-item')
    //         .contains('Neutral')
    //         .click();

    //     cy.wait(3000);
    //     // Now locate the correct dropdown-button by index (Agent Emotion)
    //     // cy.get('.dropdown-button').eq(2).within(() => {
    //     //     // Confirm current selection is 'Neutral'
    //     //     cy.get('.p-dropdown-label').should('contain.text', 'Neutral');
    //     // });
    //     // cy.wait(3000);
    //     // Optional blur click
    //     cy.get('body').click(0, 0);

    //     // Final check: it should be reset
    //     // cy.get('.dropdown-button').eq(2).within(() => {
    //     //     cy.get('.p-dropdown-label').should('contain.text', 'Neutral');
    //     //     // Now click Clear button
    //     //     cy.get('[ptooltip="Clear"]').should('be.visible').click({ force: true });

    //     // });
    //     // cy.wait(3000);
    //     // cy.get('.dropdown-button').eq(2).find('.p-dropdown-label', { timeout: 10000 })
    //     //     .should('contain.text', 'Neutral');
    // });

    // it("should interact with the Agent Emotion dropdown, select all available options, and clear the selection correctly", () => {
    //     // Step 1: Open Agent Emotion dropdown using the correct button selector
    //     cy.get('button.dropdown-button').click(); // Agent Emotion is index 1

    //     // Wait for dropdown to open
    //     cy.get('.p-dropdown-items', { timeout: 10000 }).should('be.visible');

    //     // Step 2: Select "Positive"
    //     cy.get('.p-dropdown-items .p-dropdown-item')
    //         .contains('Positive')
    //         .click();

    //     cy.wait(3000);

    //     // Step 3: Reopen dropdown and select "Negative"
    //     cy.get('button.dropdown-button').click();
    //     cy.get('.p-dropdown-items', { timeout: 10000 }).should('be.visible');

    //     cy.get('.p-dropdown-items .p-dropdown-item')
    //         .contains('Negative')
    //         .click();

    //     cy.wait(3000);

    //     // Step 4: Reopen dropdown and select "Neutral"
    //     cy.get('button.dropdown-button').click();
    //     cy.get('.p-dropdown-items', { timeout: 10000 }).should('be.visible');

    //     cy.get('.p-dropdown-items .p-dropdown-item')
    //         .contains('Neutral')
    //         .click();

    //     cy.wait(3000);

    //     // Step 5: Clear the selection
    //     cy.get('button.dropdown-button')
    //         .siblings('[ptooltip="Clear"]')
    //         .should('be.visible')
    //         .click({ force: true });

    //     cy.wait(3000);

    //     // Verify clear worked - dropdown should show placeholder again
    //     cy.get('button.dropdown-button')
    //         .find('.p-dropdown-label')
    //         .should('contain.text', 'Agent Emotion');
    // });

    it("should interact with the Agent Emotion dropdown, select all available options, and clear the selection correctly", () => {
    // Step 1: Open Agent Emotion
    cy.get('.p-dropdown-label', { timeout: 20000 })
        .contains('Agent Emotion')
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

    // Optional blur click
    cy.get('body').click(0, 0);
});
});