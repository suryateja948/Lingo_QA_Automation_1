describe('Login Validation', () => {
    beforeEach(() => {
        cy.visit(Cypress.env('loginUrl'));
        cy.get('input[name="username"]').type(Cypress.env('username'));
        cy.get('input[name="password"]').type(Cypress.env('password'));
        cy.get('button[type="submit"]').click();
        cy.contains('Login Successful!', { timeout: 8000 }).should('be.visible');
        cy.url({ timeout: 8000 }).should('include', Cypress.env('dashboardUrl'));
        cy.get('app-dashboard-overview', { timeout: 10000 }).should('be.visible');
        cy.contains('Analytics').click();
        cy.url({ timeout: 8000 }).should('include', Cypress.env('analyticsUrl'));

    });

    it("should display the Customer Analytics content correctly when selected", () => {
        cy.get('.header-container .p-dropdown-trigger').first().click();
        cy.get('.p-dropdown-item').contains('Customer Analytics').click();
        cy.get('span.p-dropdown-label').first().should('have.text', 'Customer Analytics');
        cy.contains('Customer Analytics').should('be.visible');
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

    it("should validate that the Calls card displays the correct title, values, and metrics", () => {
        cy.get('.header-container .p-dropdown-trigger').first().click();
        cy.get('.p-dropdown-item').contains('Customer Analytics').click();
        cy.get('span.p-dropdown-label').first().should('have.text', 'Customer Analytics');
        cy.contains('Customer Analytics').should('be.visible');
        cy.get('p.card-title')
            .filter((_i, el) => el.innerText.trim() === 'Calls') //This filters and returns only those elements whose visible text is exactly to particular Text
            .first()
            .should('be.visible')
            .closest('[data-pc-name="card"]')
            .within(() => {
                cy.get('span.value-text').should('contain.text', '1077');
                cy.get('span.completed').should('have.text', '933');
                cy.get('span.disconnected').should('have.text', '144');
            });
    });

    it("should validate that the Follow-up Calls card displays the correct title, values, and metrics", () => {
        cy.get('.header-container .p-dropdown-trigger').first().click();
        cy.get('.p-dropdown-item').contains('Customer Analytics').click();
        cy.get('span.p-dropdown-label').first().should('have.text', 'Customer Analytics');
        cy.contains('Customer Analytics').should('be.visible');
        cy.get('p.card-title')
            .filter((_i, el) => el.innerText.trim() === 'Follow-up Calls')
            .first()
            .should('be.visible')
            .closest('[data-pc-name="card"]')
            .within(() => {
                cy.get('span.value-text').should('contain.text', '0');
            });
    });

    it("should validate that the Disconnected Calls card displays the correct title, values, and metrics", () => {
        cy.get('.header-container .p-dropdown-trigger').first().click();
        cy.get('.p-dropdown-item').contains('Customer Analytics').click();
        cy.get('span.p-dropdown-label').first().should('have.text', 'Customer Analytics');
        cy.contains('Customer Analytics').should('be.visible');
        cy.get('p.card-title')
            .filter((_i, el) => el.innerText.trim() === 'Disconnected Calls')
            .first()
            .should('be.visible')
            .closest('[data-pc-name="card"]')
            .within(() => {
                cy.get('span.value-text').should('contain.text', '144');
            });
    });

    it("should validate that the Call Escalations card displays the correct title, values, and metrics", () => {
        cy.get('.header-container .p-dropdown-trigger').first().click();
        cy.get('.p-dropdown-item').contains('Customer Analytics').click();
        cy.get('span.p-dropdown-label').first().should('have.text', 'Customer Analytics');
        cy.contains('Customer Analytics').should('be.visible');
        cy.get('p.card-title')
            .filter((_i, el) => el.innerText.trim() === 'Call Escalations')
            .first()
            .should('be.visible')
            .closest('[data-pc-name="card"]')
            .within(() => {
                cy.get('span.value-text').should('contain.text', '0');
            });
    });

    it("should validate that the Fatal Calls card displays the correct title, values, and metrics", () => {
        cy.get('.header-container .p-dropdown-trigger').first().click();
        cy.get('.p-dropdown-item').contains('Customer Analytics').click();
        cy.get('span.p-dropdown-label').first().should('have.text', 'Customer Analytics');
        cy.contains('Customer Analytics').should('be.visible');
        cy.get('p.card-title')
            .filter((_i, el) => el.innerText.trim() === 'Fatal Calls')
            .first()
            .should('be.visible')
            .closest('[data-pc-name="card"]')
            .within(() => {
                cy.get('span.value-text').should('contain.text', '166');
            });
    });

    it("should verify that the canvas for the Customer Sentiments graph in Customer Analytics is present", () => {
        cy.intercept('GET', '**/analytics/customer**').as('getCustomerAnalytics');
        cy.visit(Cypress.env('analyticsUrl'));
        cy.get('.header-container .p-dropdown-trigger').first().click();
        cy.get('.p-dropdown-item').contains('Customer Analytics').click();
        cy.get('span.p-dropdown-label').first().should('have.text', 'Customer Analytics');
        cy.contains('Customer Analytics').should('be.visible');
        cy.wait('@getCustomerAnalytics');
        cy.get('p.card-heading', { timeout: 10000 })
            .contains('Customer Sentiments')
            .parents('[data-pc-name="card"]')
            .find('canvas[data-zr-dom-id="zr_0"]')
            .should('exist')
            .and('be.visible');

        const sentiments = [
            { label: 'Positive', expected: '101' },
            { label: 'Neutral', expected: '691' },
            { label: 'Negative', expected: '139' }
        ];

        cy.get('lingo-stacked-bar-chart').within(() => {
            sentiments.forEach(({ label, expected }) => {
                cy.get(`.points.${label}`)
                    .parent()
                    .within(() => {
                        cy.contains('.status-names', label);
                        cy.get('.status-names').should('contain.text', label);
                        cy.get('.status-count').should('have.text', expected);
                    });
            });
        });
    });

    it("should verify that the canvas for the Agent Resolutions Donut Chart in Customer Analytics is present", () => {
        cy.intercept('GET', '**/analytics/customer**').as('getCustomerAnalytics');
        cy.visit(Cypress.env('analyticsUrl'));
        cy.get('.header-container .p-dropdown-trigger').first().click();
        cy.get('.p-dropdown-item').contains('Customer Analytics').click();
        cy.get('span.p-dropdown-label').first().should('have.text', 'Customer Analytics');
        cy.contains('Customer Analytics').should('be.visible');
        cy.wait('@getCustomerAnalytics');
        cy.get('p.card-heading', { timeout: 10000 })
            .contains('Agent Resolutions')
            .parents('[data-pc-name="card"]')
            .find('canvas[data-zr-dom-id^="zr_"]')
            .should('exist')
            .and('be.visible');
    });

    it("should verify that the canvas for the Conversations - Language Chart in Customer Analytics is present", () => {
        cy.intercept('GET', '**/analytics/customer**').as('getCustomerAnalytics');
        cy.visit(Cypress.env('analyticsUrl'));
        cy.get('.header-container .p-dropdown-trigger').first().click();
        cy.get('.p-dropdown-item').contains('Customer Analytics').click();
        cy.get('span.p-dropdown-label').first().should('have.text', 'Customer Analytics');
        cy.contains('Customer Analytics').should('be.visible');
        cy.wait('@getCustomerAnalytics');
        cy.get('p.card-heading', { timeout: 10000 })
            .contains('Conversations - Language')
            .parents('[data-pc-name="card"]')
            .find('canvas[data-zr-dom-id^="zr_"]')
            .should('exist')
            .and('be.visible')
    });

    // it("should verify that total calls are displayed correctly for all Day and Week combinations in Tenure Analysis", () => {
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
    //         .find('canvas[data-zr-dom-id="zr_0"]', { timeout: 8000 })
    //         .should('exist')
    //         .and('be.visible');
    //     cy.get('.p-dialog').should('be.visible');
    //     cy.get('.p-dialog-header button[aria-label="Close"]').should('be.visible').click();
    //     cy.get('.p-dialog').should('not.exist');
    // });

    it("should interact with the dropdown and dynamically handle the calendar in Customer Analytics correctly", () => {
        cy.get('.header-container .p-dropdown-trigger').first().click();
        cy.get('.p-dropdown-item').contains('Customer Analytics').click();
        cy.get('span.p-dropdown-label').first().should('have.text', 'Customer Analytics');
        cy.contains('Customer Analytics').should('be.visible');

        cy.get('p-dropdown').eq(1).click();
        cy.contains('.p-dropdown-item', 'Today').click({ force: true });
        cy.get('p-dropdown').eq(1).should('contain.text', 'Today')

        cy.get('p-dropdown').eq(1).click();
        cy.contains('.p-dropdown-item', 'Last Week').click({ force: true });
        cy.get('p-dropdown').eq(1).should('contain.text', 'Last Week')
        cy.get('p-dropdown').eq(1).click();
        // Step 2: Select 'Week Range'
        cy.contains('.p-dropdown-item', 'Week Range').click({ force: true });
        // Step 3: Assert dropdown shows selected text
        cy.get('p-dropdown').eq(1).should('contain.text', 'Week Range');
        // Step 4: Click on calendar input to open week picker
        cy.get('div.calendar-container p-calendar input.p-inputtext', { timeout: 10000 })
            .should('exist')
            .and('be.visible')
            .click();

        cy.get('p-dropdown').eq(1).click();
        cy.contains('.p-dropdown-item', 'Date Range').click({ force: true });
        cy.get('p-dropdown').eq(1).should('contain.text', 'Date Range')
        cy.get('p-calendar[placeholder*="Select date range"] input').should('exist').and('be.visible').click();
        cy.get('.p-datepicker').should('be.visible');
    });

    // it("should interact with the Select Agent dropdown and handle all available options correctly", () => {
    //     cy.get('.header-container .p-dropdown-trigger').first().click();
    //     cy.get('.p-dropdown-item').contains('Customer Analytics').click();
    //     cy.get('span.p-dropdown-label').first().should('have.text', 'Customer Analytics');
    //     cy.contains('Customer Analytics').should('be.visible');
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
    //         cy.get('p-dropdown').eq(2).click();
    //         cy.contains('.p-dropdown-item', agent, { timeout: 8000 })
    //             .click({ force: true });
    //         cy.wait(0);
    //         cy.get('p-dropdown').eq(2)
    //             .should('contain.text', agent);
    //     });
    // });

    it("should navigate the calendar correctly using previous/next buttons and select month and year", () => {
        cy.get('.header-container .p-dropdown-trigger').first().click();
        cy.get('.p-dropdown-item').contains('Customer Analytics').click();
        cy.get('span.p-dropdown-label').first().should('have.text', 'Customer Analytics');
        cy.contains('Customer Analytics').should('be.visible');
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

    // it("should highlight the week range from July 16 to July 22, 2025 correctly", () => {
    //     // Click on the Date Range calendar input (assuming it's eq(1), update if needed)
    //     cy.get('.header-container .p-dropdown-trigger').first().click();
    //     cy.get('.p-dropdown-item').contains('Customer Analytics').click();
    //     cy.get('span.p-dropdown-label').first().should('have.text', 'Customer Analytics');
    //     cy.contains('Customer Analytics').should('be.visible');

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
    // it('should highlight full month of August 2025 in Date Range', () => {
    //     // Step 1: Select 'Customer Analytics' from dropdown
    //     cy.get('.header-container .p-dropdown-trigger').first().click();
    //     cy.get('.p-dropdown-item').contains('Customer Analytics').click();
    //     cy.get('span.p-dropdown-label').first().should('have.text', 'Customer Analytics');

    //     // Step 2: Select 'Date Range' from second dropdown
    //     cy.get('p-dropdown').eq(1).click();
    //     cy.contains('.p-dropdown-item', 'Date Range').click({ force: true });
    //     cy.get('p-dropdown').eq(1).should('contain.text', 'Date Range');

    //     // Step 3: Open calendar popup
    //     cy.get('p-calendar[placeholder*="Select date range"] input').should('be.visible').click();

    //     // Step 4: Navigate to August 2025
    //     function goToAugust() {
    //         cy.get('.p-datepicker-title').then($title => {
    //             if ($title.text().includes('August 2025')) {
    //                 cy.get('.p-datepicker-next').click();
    //                 cy.wait(300);
    //                 goToAugust(); // recurse until we're in August 2025
    //             }
    //         });
    //     }
    //     goToAugust();

    //     // Step 5: Click 1st and 31st from August ONLY
    //     cy.get('.p-datepicker-calendar')
    //         .find('td:not(.p-disabled)')
    //         .contains(/^1$/)
    //         .click({ force: true });
    //         cy.wait(1000);

    //     cy.get('.p-datepicker-calendar')
    //         .find('td:not(.p-disabled)')
    //         .contains(/^31$/)
    //         .click({ force: true });
    //         cy.wait(1000);

    //     // Step 6: Final assertion
    //     // Wait for calendar input to reappear before clicking
    //     cy.get('p-calendar[placeholder*="Select date range"] input', { timeout: 10000 })
    //     .should('have.value', '01/08/2025 - 31/08/2025')
    //         .should('be.visible')
    //         .should('not.be.disabled') // Optional: avoid disabled state
    //         .click({ force: true });    // Force if CSS is interfering
    //     // Format might differ slightly
    // });

});
