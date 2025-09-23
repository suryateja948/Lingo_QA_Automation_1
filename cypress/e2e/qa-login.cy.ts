describe('Slingo.ai - QA Login Page Test Suite', () => {
  beforeEach(() => {
    cy.visit(Cypress.env('loginUrl'));
  });

  it("1. Should successfully authenticate the user when valid credentials are provided", () => {
    cy.visit(Cypress.env('loginUrl'));
    cy.get('input[name="username"]').type(Cypress.env('username'));
    cy.get('input[name="password"]').type(Cypress.env('password'));
    cy.get('button[type="submit"]').click();
    cy.contains('Login Successful!', { timeout: 5000 }).should('be.visible');
    cy.url({ timeout: 5000 }).should('include', Cypress.env('dashboardUrl'));
  });

  it("2. Should display validation messages and keep the login button disabled when the input fields are left empty", () => {
    cy.visit(Cypress.env('loginUrl'));
    cy.get('input[name="username"]').focus().blur();
    cy.get('input[name="password"]').focus().blur();
    cy.contains('Email is required !!').should('be.visible')
    cy.get('small.p-error').contains(
      'Password must be at least 8 characters, with 1 uppercase, 1 lowercase, 1 number, and 1 special character!'
    ).should('be.visible');
    cy.get('button[type="submit"]').should('be.disabled');
  });

  it("3. Should display a password validation message and keep the login button disabled when only the email is entered", () => {
    cy.visit(Cypress.env('loginUrl'));
    cy.get('input[name="username"]').type(Cypress.env('username'));
    cy.get('input[name="password"]').focus().blur();
    cy.contains(
      'Password must be at least 8 characters, with 1 uppercase, 1 lowercase, 1 number, and 1 special character!'
    ).should('be.visible');
    cy.get('button[type="submit"]').should('be.disabled')
  });

  it("4. Should display an email validation message and keep the login button disabled when only the password is entered", () => {
    cy.visit(Cypress.env('loginUrl'));
    cy.get('input[name="username"]').focus().blur();
    cy.contains('Email is required !!').should('be.visible')
    cy.get('input[name="password"]').type(Cypress.env('password'));
    cy.get('button[type="submit"]').should('be.disabled')
  });

  it("5. Should display the password in plain text when the eye icon is toggled open", () => {
    cy.visit(Cypress.env('loginUrl'));
    cy.get('input[name="password"]')
      .as('passwordField') // Alias for reuse
      .type('SomePass@123');
    cy.get('span.p-inputgroup-addon.eye').click();
    cy.get('@passwordField').should('have.attr', 'type', 'text');
    cy.get('@passwordField').should('have.value', 'SomePass@123');
  });

  it("6. Should mask the password input when the eye icon is toggled closed", () => {
    cy.visit(Cypress.env('loginUrl'));
    cy.get('input[name="password"]')
      .as('passwordField')
      .type('SomePass@123');
    cy.get('span.p-inputgroup-addon.eye').click();
    cy.get('@passwordField').should('have.attr', 'type', 'text');
    cy.get('span.p-inputgroup-addon.eye').click();
    cy.get('@passwordField').should('have.attr', 'type', 'password');
    cy.get('@passwordField').should('have.value', 'SomePass@123');
  });

  it("7. Should navigate to the Terms of Service page and verify its content without triggering a cross-origin error", () => {
    cy.visit(Cypress.env('loginUrl'));
    // Handle the cross-origin navigation
    cy.origin('https://www.sandlogic.com', () => {
      // Listen for any uncaught exceptions and suppress them
      cy.on('uncaught:exception', () => false);
      // Now, visit the terms of service page
      cy.visit('https://www.sandlogic.com/terms-of-use/'); // Navigate to the page within cy.origin
      // Perform assertions
      cy.url().should('include', '/terms-of-use');
      cy.contains('Terms').should('exist');
    });
  });

  it('8. Should navigate to Privacy Policy page and verify content without cross-origin failure', () => {
    cy.visit(Cypress.env('loginUrl'));
    // Handle the cross-origin navigation
    cy.origin('https://www.sandlogic.com', () => {
      // Listen for any uncaught exceptions and suppress them
      cy.on('uncaught:exception', () => false);
      // Now, visit the privacy policy page
      cy.visit('https://www.sandlogic.com/privacy-policy/'); // Navigate to the page within cy.origin
      // Perform assertions
      cy.url().should('include', '/privacy-policy');
      cy.contains('privacy').should('exist');
    });
  });

  it("9. should display an email validation error and keep the login button disabled when an invalid email format is entered", () => {
    cy.visit(Cypress.env('loginUrl'));
    cy.get('input[name="username"]').type('invalidemail').focus().blur();
    cy.get('input[name="password"]').type('SomePass@123');
    cy.get('small.p-error')
      .contains('Email is required !!')
      .should('be.visible');
    cy.get('button[type="submit"]').should('be.disabled');
  });

  it("10. should display a login failure message when invalid credentials are provided", () => {
    cy.visit(Cypress.env('loginUrl'));
    cy.get('input[name="username"]').type('ravi.kumar@gmail.co.in');
    cy.get('input[name="password"]').type('password@123');
    cy.get('button[type="submit"]').click();
    cy.contains('Login Failed!').should('be.visible')
  });

  it("11. should display a password required error and keep the login button disabled when only the email is entered", () => {
    cy.visit(Cypress.env('loginUrl'));
    cy.get('input[name="username"]').type(Cypress.env('username'));
    cy.get('input[name="password"]').focus().blur();
    cy.get('small.p-error', { timeout: 5000 })
      .should('be.visible')
      .and('contain.text', 'Password must be at least 8 characters, with 1 uppercase, 1 lowercase, 1 number, and 1 special character!'); // Use the exact text shown in your UI
    cy.get('button[type="submit"]').should('be.disabled');
  });

  it("12. should display an email required error and keep the login button disabled when only the password is entered", () => {
    cy.visit(Cypress.env('loginUrl'));
    cy.get('input[name="username"]').focus().blur();
    cy.get('small.p-error', { timeout: 5000 })
      .should('be.visible')
      .and('contain.text', 'Email is required !!');
    cy.get('input[name="password"]').type(Cypress.env('password'));
    cy.get('button[type="submit"]').should('be.disabled');
  });
});
