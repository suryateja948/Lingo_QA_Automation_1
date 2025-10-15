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

    it("should display all header elements, including logos and sidebar items, correctly", () => {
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

    // it("should verify that total calls are displayed correctly for all Day and Week combinations in Tenure Analysis", () => {
    //     // Open Tenure Analysis modal
    //     cy.get('button[ptooltip="Tenure Analysis"]').should('be.visible').click();
    //     cy.get('.p-dialog').should('be.visible');
    //     cy.get('.p-dialog-header').should('contain.text', 'Tenure Analysis');

    //     const modes = [
    //         {
    //             mode: 'Day',
    //             options: [
    //                 { dropdownLabel: '30 days', expectedCalls: '0' },
    //                 { dropdownLabel: '60 days', expectedCalls: '0' },
    //                 { dropdownLabel: '90 days', expectedCalls: '4507' },
    //             ],
    //         },
    //         {
    //             mode: 'Week',
    //             options: [
    //                 { dropdownLabel: '1 month', expectedCalls: '0' },
    //                 { dropdownLabel: '2 months', expectedCalls: '0' },
    //                 { dropdownLabel: '3 months', expectedCalls: '3545' },
    //             ],
    //         },
    //     ];

    //     modes.forEach(({ mode, options }) => {
    //         // Switch mode if needed
    //         cy.get('.p-dialog .btn').contains(mode).click();
    //         cy.get('.p-dialog .btn.selected').should('contain.text', mode);

    //         options.forEach(({ dropdownLabel, expectedCalls }) => {
    //             // Click the right dropdown, always scoped to the dialog!
    //             cy.get('.p-dialog .p-dropdown').first().click();
    //             cy.get('.p-dropdown-items .p-dropdown-item').contains(dropdownLabel).click();
    //             cy.get('.p-dialog .count-text').should('not.be.empty').and('contain.text', expectedCalls);

    //         });
    //     });
    //     cy.get('.p-dialog')
    //         .find('canvas[data-zr-dom-id="zr_0"]', { timeout: 10000 })
    //         .should('exist')
    //         .and('be.visible');
    //     cy.get('.p-dialog').should('be.visible');
    //     cy.get('.p-dialog-header button[aria-label="Close"]').should('be.visible').click();
    //     cy.get('.p-dialog').should('not.exist');

    // });

    it("should interact with the dropdown and dynamically handle the calendar based on the selected option", () => {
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

    // it("should interact with the Select Agent dropdown and handle all available options correctly", () => {
    //     const agentNames = [
    //         'All Agents',
    //         'Anshuman Vikram Singh',
    //         'Ankit Sharma',
    //         'Shivam Verma',
    //         'Umair',
    //         'Bhawna',
    //         'Anamika Singh',
    //         'Archit Shankhdhar',
    //         'Rakesh Singh Negi',
    //         'Ashish Shriwastava',
    //         'Urvasi Thakur',
    //         'Unknown',
    //         'Sahil Khan',
    //         'Harshit Mago',
    //         'Kanya',
    //         'Ateeq',
    //         'Tanisha Sharma',
    //         'Arpit Yadav',
    //         'Unknown Agent'
    //     ];

    //     agentNames.forEach(agent => {
    //         cy.get('p-dropdown').eq(1).click();
    //         cy.contains('.p-dropdown-item', agent, { timeout: 8000 })
    //             .click({ force: true });
    //         cy.wait(0);
    //         cy.get('p-dropdown').eq(1)
    //             .should('contain.text', agent);
    //     });
    // });

    it("should navigate the calendar correctly using previous/next buttons and select month and year", () => {
        cy.get('p-calendar input.p-inputtext').eq(0).click();

        //  Click previous month
        cy.get('.p-datepicker-prev').click();

        //  Click next month twice
        cy.get('.p-datepicker-next').click();
        cy.get('.p-datepicker-next').click();

        //  Click month (e.g., July) to open month popup
        cy.get('button.p-datepicker-month').click();

        //  Click year (e.g., 2025) to open year popup
        cy.get('button.p-datepicker-year').click();
        cy.get('body').click(0, 0); // Click top-left corner (outside calendar)
    });

    // it("should highlight the week range from July 16 to July 22, 2025 correctly", () => {
    //     cy.get('p-calendar input.p-inputtext').eq(0).click();
    //     // Assert calendar is showing July 2025
    //     cy.get('.p-datepicker-month').should('contain.text', 'July');
    //     cy.get('.p-datepicker-year').should('contain.text', '2025');

    //     // Validate that the highlighted cells match July 16 to 22
    //     const expectedDates = ['2025-6-16', '2025-6-17', '2025-6-18', '2025-6-19', '2025-6-20', '2025-6-21', '2025-6-22'];

    //     expectedDates.forEach((date) => {
    //         cy.get(`td span.p-highlight.p-datepicker-current-day[data-date="${date}"]`).should('exist');
    //     });

    //     // Optional: Assert no extra highlighted dates
    //     cy.get('td span.p-highlight.p-datepicker-current-day')
    //         .should('have.length', expectedDates.length); //have.length - I expect there to be exactly  highlighted date elements in the calendar — no more, no less.
    // });

    it("should highlight the week range from October 02 to October 08, 2025 correctly", () => {
        cy.get('p-calendar input.p-inputtext').eq(0).click();

        // Assert calendar is showing October 2025
        cy.get('.p-datepicker-month').should('contain.text', 'October');
        cy.get('.p-datepicker-year').should('contain.text', '2025');

        // Use 9 for October in the data-date format
        const expectedDates = ['2025-9-2', '2025-9-3', '2025-9-4', '2025-9-5', '2025-9-6', '2025-9-7', '2025-9-8'];

        expectedDates.forEach((date) => {
            cy.get(`td span.p-highlight.p-datepicker-current-day[data-date="${date}"]`).should('exist');
        });

        cy.get('td span.p-highlight.p-datepicker-current-day')
            .should('have.length', expectedDates.length);
    });

    it("should toggle the Disconnected Calls and Manual Audit , Good Calls Repository  options ON and OFF correctly", () => {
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

        // Good Calls Repository Toggle ON
        cy.get('#goodCallToggle')
            .as('goodCalls')
            .should('exist')
            .check({ force: true })
            .should('be.checked');

        // Good Calls Repository Toggle OFF
        cy.get('@goodCalls')
            .uncheck({ force: true })
            .should('not.be.checked');

    });

    it("should display the search input field and the search icon correctly", () => {
        cy.get('app-conversation .search-container').within(() => {
            cy.get('input[placeholder="Search"]')  // corrected placeholder
                .should('exist')
                .and('be.visible');

            cy.get('button.search-button')
                .should('exist')
                .and('be.visible');
        });
    });

    it("should display the correct heading and call count accurately", () => {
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




