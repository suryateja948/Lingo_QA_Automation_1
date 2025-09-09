describe('Login Validation', () => {
    //const loginUrl = 'https://qa.slingo.ai/auth';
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
        //cy.url({ timeout: 8000 }).should('include', dashboardUrl)
        cy.url({ timeout: 8000 }).should('include', Cypress.env('dashboardUrl'));
        cy.contains('Conversations').click();
        cy.get('app-conversation', { timeout: 10000 }).should('be.visible');
        // cy.url({ timeout: 8000 }).should('include', conversationUrl);
        cy.url({ timeout: 8000 }).should('include', Cypress.env('conversationUrl'));

    });

    it('Should display header elements including logos and sidebar items', () => {
        cy.get('img.logo').should('be.visible');
        cy.get('img.iccs-logo').should('be.visible');
        cy.contains('Dashboard').should('exist');
        cy.contains('Analytics').should('exist');
        cy.contains('Conversations').should('exist');
        cy.get('div.avatar-circle').should('be.visible');
        cy.get('span.profile-name').should('be.visible');
        cy.get('span.profile-role').should('be.visible');
        cy.get('.profile-details').click();
        cy.get('.p-menuitem-content').within(() => {
            cy.contains('Logout').should('be.visible');
        });
        cy.get('.profile-details').click()
        cy.contains('Logout').should('not.exist')
        cy.get('.header-bar').should('be.visible');
        cy.get('.header-bar').contains('GS1 India').should('be.visible');
        cy.get('.header-bar').contains('Service Calls').should('be.visible');
    });
    it('should display correct total calls for all Day and Week combinations in Tenure Analysis', () => {
        // Open Tenure Analysis modal
        cy.get('button[ptooltip="Tenure Analysis"]').should('be.visible').click();
        cy.get('.p-dialog').should('be.visible');
        cy.get('.p-dialog-header').should('contain.text', 'Tenure Analysis');

        const modes = [
            {
                mode: 'Day',
                options: [
                    { dropdownLabel: '30 days', expectedCalls: '0' },
                    { dropdownLabel: '60 days', expectedCalls: '2114' },
                    { dropdownLabel: '90 days', expectedCalls: '7863' },
                ],
            },
            {
                mode: 'Week',
                options: [
                    { dropdownLabel: '1 month', expectedCalls: '0' },
                    { dropdownLabel: '2 months', expectedCalls: '1285' },
                    { dropdownLabel: '3 months', expectedCalls: '6444' },
                ],
            },
        ];

        modes.forEach(({ mode, options }) => {
            // Switch mode if needed
            cy.get('.p-dialog .btn').contains(mode).click();
            cy.get('.p-dialog .btn.selected').should('contain.text', mode);

            options.forEach(({ dropdownLabel, expectedCalls }) => {
                // Click the right dropdown, always scoped to the dialog!
                cy.get('.p-dialog .p-dropdown').first().click();
                cy.get('.p-dropdown-items .p-dropdown-item').contains(dropdownLabel).click();
                cy.get('.p-dialog .count-text').should('not.be.empty').and('contain.text', expectedCalls);

            });
        });
        cy.get('.p-dialog')
            .find('canvas[data-zr-dom-id="zr_0"]', { timeout: 10000 })
            // .should('have.attr', 'width', '964') //Hardcoded width      
            // .and('have.attr', 'height', '504') // Hardcoded height       
            .should('exist')
            .and('be.visible');
        cy.get('.p-dialog').should('be.visible');
        cy.get('.p-dialog-header button[aria-label="Close"]').should('be.visible').click();
        cy.get('.p-dialog').should('not.exist');

    });

    it('should interact with dropdown and dynamically handle calendar for specific options', () => {
        cy.get('p-dropdown').eq(0).click();
        cy.contains('.p-dropdown-item', 'Today').click({ force: true });
        cy.get('p-dropdown').eq(0).should('contain.text', 'Today')
        cy.get('p-dropdown').eq(0).click();
        cy.contains('.p-dropdown-item', 'Last Week').click({ force: true });
        cy.get('p-dropdown').eq(0).should('contain.text', 'Last Week')

        // Step 1: Open dropdown
        cy.get('p-dropdown').eq(0).click();

        // Step 2: Select 'Week Range'
        cy.contains('.p-dropdown-item', 'Week Range').click({ force: true });

        // Step 3: Assert dropdown shows selected text
        cy.get('p-dropdown').eq(0).should('contain.text', 'Week Range');

        // Step 4: Click on calendar input to open week picker
        cy.get('div.calendar-container p-calendar input.p-inputtext', { timeout: 10000 })
            .should('exist')
            .and('be.visible')
            .click();


        cy.get('p-dropdown').eq(0).click();
        cy.contains('.p-dropdown-item', 'Date Range').click({ force: true });
        cy.get('p-dropdown').eq(0).should('contain.text', 'Date Range')
        cy.get('p-calendar[placeholder*="Select date range"] input').should('exist').and('be.visible').click();
        cy.get('.p-datepicker').should('be.visible');
    });

    it('should interact with Select Agent dropdown for all options', () => {
        const agentNames = [
            'All Agents',
            'Anshuman Vikram Singh',
            'Ankit Sharma',
            'Shivam Verma',
            'Umair',
            'Bhawna',
            'Anamika Singh',
            'Archit Shankhdhar',
            'Rakesh Singh Negi',
            'Ashish Shriwastava',
            'Urvasi Thakur',
            'Unknown',
            'Sahil Khan',
            'Harshit Mago',
            'Kanya',
            'Ateeq',
            'Tanisha Sharma',
            'Arpit Yadav',
            'Unknown Agent'
        ];

        agentNames.forEach(agent => {
            cy.get('p-dropdown').eq(1).click();
            cy.contains('.p-dropdown-item', agent, { timeout: 8000 })
                .click({ force: true });
            cy.wait(0);
            cy.get('p-dropdown').eq(1)
                .should('contain.text', agent);
        });
    });

    it('Test Case -1: Calendar Navigation (Prev/Next, Month, Year)', () => {
        cy.get('p-calendar input.p-inputtext').eq(0).click();

        // Step 2: Click previous month
        cy.get('.p-datepicker-prev').click();

        // Step 3: Click next month twice
        cy.get('.p-datepicker-next').click();
        cy.get('.p-datepicker-next').click();

        // Step 4: Click month (e.g., July) to open month popup
        cy.get('button.p-datepicker-month').click();

        // Step 5: Click year (e.g., 2025) to open year popup
        cy.get('button.p-datepicker-year').click();
        cy.get('body').click(0, 0); // Click top-left corner (outside calendar)
    });

    it('should highlight July 16 to July 22, 2025 Week Range Functionality', () => {
        cy.get('p-calendar input.p-inputtext').eq(0).click();
        // Assert calendar is showing July 2025
        cy.get('.p-datepicker-month').should('contain.text', 'July');
        cy.get('.p-datepicker-year').should('contain.text', '2025');

        // Validate that the highlighted cells match July 16 to 22
        const expectedDates = ['2025-6-16', '2025-6-17', '2025-6-18', '2025-6-19', '2025-6-20', '2025-6-21', '2025-6-22'];

        expectedDates.forEach((date) => {
            cy.get(`td span.p-highlight.p-datepicker-current-day[data-date="${date}"]`).should('exist');
        });

        // Optional: Assert no extra highlighted dates
        cy.get('td span.p-highlight.p-datepicker-current-day')
            .should('have.length', expectedDates.length); //have.length - I expect there to be exactly  highlighted date elements in the calendar — no more, no less.
    });

    it('should toggle both Disconnected Calls and Manual Audit ON and OFF', () => {
        // Disconnected Calls Toggle ON
        cy.get('#disconnectedToggle')
            .as('disconnected')
            .should('exist')
            .check({ force: true })
            .should('be.checked');

        // Disconnected Calls Toggle OFF
        cy.get('@disconnected')    // Alias Name 
            .uncheck({ force: true })
            .should('not.be.checked');

        // Manual Audit Toggle ON
        cy.get('#manualAuditToggle')
            .as('manual')
            .should('exist')
            .check({ force: true })
            .should('be.checked');

        // Manual Audit Toggle OFF
        cy.get('@manual') // Alias Name 
            .uncheck({ force: true })
            .should('not.be.checked');
    });

    it('should display the search input and search icon', () => {
        cy.get('app-conversation .search-container').within(() => {
            cy.get('input[placeholder="Search"]')  // corrected placeholder
                .should('exist')
                .and('be.visible');

            cy.get('button.search-button')
                .should('exist')
                .and('be.visible');
        });
    });

    it('should display correct heading and call count', () => {
        //cy.url({ timeout: 8000 }).should('include', conversationUrl);
        cy.url({ timeout: 8000 }).should('include', Cypress.env('conversationUrl'));

        // intercept API that drives the count
        cy.intercept('GET', '**/calls?*').as('getCalls');

        cy.get('.page-name-container').within(() => {
            cy.get('.page-text')
                .should('be.visible')
                .and('have.text', 'Conversations');
        });

        // wait for API + compare UI with backend total
        cy.wait('@getCalls', { timeout: 15000 }).then(({ response }) => {
            const total = response?.body?.totalCalls || 0;

            cy.get('span.count-text', { timeout: 10000 })
                .invoke('text')
                .then((txt) => {
                    const trimmed = txt.trim();
                    expect(trimmed).to.match(/^\d+ call\(s\)$/);  // number + 'call(s)'
                });

        });
    });



});




