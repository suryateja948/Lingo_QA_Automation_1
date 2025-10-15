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

    // it("should open the Disposition dropdown and verify all available options", () => {
    //     // Step 1: Open Disposition dropdown (5th position => eq(4))
    //     cy.get('button.dropdown-button').contains('Disposition').click();

    //     // Step 2: Wait until options are visible
    //     cy.get('.p-dropdown-items', { timeout: 10000 }).should('be.visible');

    //     // Step 3: Check for both values
    //     cy.get('.p-dropdown-items .p-dropdown-item')
    //         .should('contain.text', 'Connected')
    //         .and('contain.text', 'Call Back Requested');

    //     // Step 4: Select "Connected"
    //     cy.get('.p-dropdown-items .p-dropdown-item')
    //         .contains('Connected')
    //         .click();

    //    cy.wait(3000); // Let UI update

    //     // Step 5: Reopen same dropdown again
    //    // cy.get('button.dropdown-button').eq(4).click();
    //    cy.get('button.dropdown-button').click();

    //     cy.get('.p-dropdown-items').should('be.visible');

    //     // Step 6: Select "Call Back Requested"
    //     cy.get('.p-dropdown-items .p-dropdown-item')
    //         .contains('Call Back Requested')
    //         .click();

    //     // Step 7: Click ❌ clear icon beside Disposition
    //     // cy.get('button.dropdown-button').eq(4)
    //     //     .siblings('[ptooltip="Clear"]')
    //     //     .should('be.visible')
    //     //     .click();
    // });

//     it("should open the Disposition dropdown and verify all available options", () => {
//     // Use consistent index (3) for Disposition throughout
//     // Step 1: Open Disposition dropdown
//     cy.get('button.dropdown-button').eq(3).click();

//     // Step 2: Wait until options are visible
//     cy.get('.p-dropdown-items', { timeout: 10000 }).should('be.visible');

//     // Step 3: Check for both values
//     cy.get('.p-dropdown-items .p-dropdown-item')
//         .should('contain.text', 'Connected')
//         .and('contain.text', 'Call Back Requested');

//     // Step 4: Select "Connected"
//     cy.get('.p-dropdown-items .p-dropdown-item')
//         .contains('Connected')
//         .click();

//     cy.wait(3000);

//     // Step 5: Reopen SAME Disposition dropdown (eq(3), not eq(4))
//     cy.get('button.dropdown-button').eq(3).click();

//     cy.get('.p-dropdown-items').should('be.visible');

//     // Step 6: Select "Call Back Requested"
//     cy.get('.p-dropdown-items .p-dropdown-item')
//         .contains('Call Back Requested')
//         .click();

//     cy.wait(3000);

//     // Step 7: Clear selection
//     cy.get('button.dropdown-button').eq(3)
//         .siblings('[ptooltip="Clear"]')
//         .should('be.visible')
//         .click();
// });
it("should select Connected from Disposition dropdown", () => {
    // Step 1: Open Disposition dropdown
    cy.get('button.dropdown-button').contains('Disposition').click();

    // Step 2: Wait until options are visible
    cy.get('.p-dropdown-items', { timeout: 10000 }).should('be.visible');

    // Step 3: Verify Connected option exists
    cy.get('.p-dropdown-items .p-dropdown-item')
        .should('contain.text', 'Connected');

    // Step 4: Select "Connected"
    cy.get('.p-dropdown-items .p-dropdown-item')
        .contains('Connected')
        .click();

    cy.wait(3000); // Let UI update

    // Optional: Verify selection was applied
    // You can add assertions here to verify the filter was applied
  
});

it("should select Call Back Requested from Disposition dropdown", () => {
    // Step 1: Open Disposition dropdown
    cy.get('button.dropdown-button').contains('Disposition').click();

    // Step 2: Wait until options are visible
    cy.get('.p-dropdown-items', { timeout: 10000 }).should('be.visible');

    // Step 3: Verify Call Back Requested option exists
    cy.get('.p-dropdown-items .p-dropdown-item')
        .should('contain.text', 'Call Back Requested');

    // Step 4: Select "Call Back Requested"
    cy.get('.p-dropdown-items .p-dropdown-item')
        .contains('Call Back Requested')
        .click();

    cy.wait(3000); // Let UI update

    // Optional: Verify selection was applied
    // You can add assertions here to verify the filter was applied
    
});
});

