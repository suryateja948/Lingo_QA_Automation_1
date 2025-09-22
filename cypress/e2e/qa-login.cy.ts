describe('Slingo.ai - QA Login Page Test Suite', () => {
  //const loginUrl = 'https://qa.slingo.ai/auth';
  //  const dashboardUrl = 'https://qa.slingo.ai/dashboard';
  //  const validEmail = 'ravi.kumar@bpo.co.in';
  //  const validPassword = 'password';
  // Listen for any uncaught exceptions and suppress them

  beforeEach(() => {
    //cy.visit(loginUrl);
    cy.visit(Cypress.env('loginUrl'));

  });

  it('1. Should login successfully with valid credentials', () => {
    //cy.visit(loginUrl);
    cy.visit(Cypress.env('loginUrl'));
    // cy.get('input[name="username"]').type(validEmail);
    // cy.get('input[name="password"]').type(validPassword);
    cy.get('input[name="username"]').type(Cypress.env('username'));
    cy.get('input[name="password"]').type(Cypress.env('password'));
    cy.get('button[type="submit"]').click();
    cy.contains('Login Successful!', { timeout: 5000 }).should('be.visible');
    // cy.url({timeout:5000}).should('include', dashboardUrl)
    cy.url({ timeout: 5000 }).should('include', Cypress.env('dashboardUrl'));

  });

  it('2.Should show validations and keep login button disabled when fields are empty', () => {
    // cy.visit(loginUrl);
    cy.visit(Cypress.env('loginUrl'));
    cy.get('input[name="username"]').focus().blur();
    cy.get('input[name="password"]').focus().blur();
    cy.contains('Email is required !!').should('be.visible')
    cy.get('small.p-error').contains(
      'Password must be at least 8 characters, with 1 uppercase, 1 lowercase, 1 number, and 1 special character!'
    ).should('be.visible');
    cy.get('button[type="submit"]').should('be.disabled');

  });

  it('3. Should show password validation if only email is entered', () => {
    // cy.visit(loginUrl);
    cy.visit(Cypress.env('loginUrl'));
    //cy.get('input[name="username"]').type(validEmail);
    cy.get('input[name="username"]').type(Cypress.env('username'));
    cy.get('input[name="password"]').focus().blur();
    cy.contains(
      'Password must be at least 8 characters, with 1 uppercase, 1 lowercase, 1 number, and 1 special character!'
    ).should('be.visible');
    cy.get('button[type="submit"]').should('be.disabled')
  });

  it('4. Should show email validation if only password is entered', () => {
    //cy.visit(loginUrl);
    cy.visit(Cypress.env('loginUrl'));
    cy.get('input[name="username"]').focus().blur();
    cy.contains('Email is required !!').should('be.visible')
    //cy.get('input[type="password"]').type(validPassword);
    cy.get('input[name="password"]').type(Cypress.env('password'));
    cy.get('button[type="submit"]').should('be.disabled')

  });

  it('5. Should show password as visible when eye icon is open', () => {
    // cy.visit(loginUrl);
    cy.visit(Cypress.env('loginUrl'));
    cy.get('input[name="password"]')
      .as('passwordField') // Alias for reuse
      .type('SomePass@123');
    cy.get('span.p-inputgroup-addon.eye').click();
    cy.get('@passwordField').should('have.attr', 'type', 'text');
    cy.get('@passwordField').should('have.value', 'SomePass@123');
  });

  it('6. Should hide password when eye icon is closed', () => {
    // cy.visit(loginUrl);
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

  it('7. Should navigate to Terms of Service and verify content without cross-origin failure', () => {
    // First, visit your login page (or any page that has the links)
    //cy.visit(loginUrl);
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
    // First, visit your login page (or any page that has the links)
    //  cy.visit(loginUrl);
    //cy.visit(Cypress.env('loginUrl')); 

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


  it('9. Should show validation error for invalid email format and keep login disabled', () => {
    //cy.visit('https://qa.slingo.ai/auth');
    cy.visit(Cypress.env('loginUrl'));
    cy.get('input[name="username"]').type('invalidemail').focus().blur();
    cy.get('input[name="password"]').type('SomePass@123');
    cy.get('small.p-error')
      .contains('Email is required !!')
      .should('be.visible');
    cy.get('button[type="submit"]').should('be.disabled');
  });

  it('10. Should not log in with invalid credentials', () => {
    //cy.visit(loginUrl);
    cy.visit(Cypress.env('loginUrl'));
    cy.get('input[name="username"]').type('ravi.kumar@gmail.co.in');
    cy.get('input[name="password"]').type('password@123');
    cy.get('button[type="submit"]').click();
    cy.contains('Login Failed!').should('be.visible')
  });

  it('11.Should show password required error and disable login when email is entered without password', () => {
    //cy.visit('https://qa.slingo.ai/auth');
    cy.visit(Cypress.env('loginUrl'));
    //cy.get('input[name="username"]').type(validEmail);
    cy.get('input[name="username"]').type(Cypress.env('username'));
    cy.get('input[name="password"]').focus().blur();
    cy.get('small.p-error', { timeout: 5000 })
      .should('be.visible')
      .and('contain.text', 'Password must be at least 8 characters, with 1 uppercase, 1 lowercase, 1 number, and 1 special character!'); // Use the exact text shown in your UI
    cy.get('button[type="submit"]').should('be.disabled');
  });

  it('12.Should show Email required error and keep login disabled when password is entered without email', () => {
    //cy.visit('https://qa.slingo.ai/auth');
    cy.visit(Cypress.env('loginUrl'));
    cy.get('input[name="username"]').focus().blur();
    cy.get('small.p-error', { timeout: 5000 })
      .should('be.visible')
      .and('contain.text', 'Email is required !!');
    // cy.get('input[name="password"]').type(validPassword);
    cy.get('input[name="password"]').type(Cypress.env('password'));
    cy.get('button[type="submit"]').should('be.disabled');
  });
});

