describe('Login Validation', () => {
    //const loginUrl = 'https://qa.slingo.ai/auth';
    const analyticsUrl = 'https://qa.slingo.ai/analytics';
    //const dashboardUrl = 'https://qa.slingo.ai/dashboard';
    //const validEmail = 'ravi.kumar@bpo.co.in';
    //const validPassword = 'password';
    beforeEach(() => {
        // cy.visit(loginUrl);
        cy.visit(Cypress.env('loginUrl'));
        // cy.get('input[name="username"]').type(validEmail);
        // cy.get('input[name="password"]').type(validPassword);
        cy.get('input[name="username"]').type(Cypress.env('username'));
        cy.get('input[name="password"]').type(Cypress.env('password'));
        cy.get('button[type="submit"]').click();
        cy.contains('Login Successful!', { timeout: 8000 }).should('be.visible');
        //cy.url({ timeout: 8000 }).should('include', dashboardUrl);
        cy.url({ timeout: 8000 }).should('include', Cypress.env('dashboardUrl'));
        cy.get('app-dashboard-overview', { timeout: 10000 }).should('be.visible');
        cy.contains('Analytics').click();
        // cy.url({ timeout: 8000 }).should('include', analyticsUrl);
        cy.url({ timeout: 8000 }).should('include', Cypress.env('analyticsUrl'));

    });

    it('Should display Customer Analytics content when selected', () => {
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

    it('should validate Calls card', () => {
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
                cy.get('span.value-text').should('contain.text', '1285');
                cy.get('span.completed').should('have.text', '1084');
                cy.get('span.disconnected').should('have.text', '201');
            });
    });

    it('should validate Follow-up Calls Card', () => {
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

    it('should validate Disconnected Calls Card', () => {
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
                cy.get('span.value-text').should('contain.text', '201');
            });
    });

    it('should validate Call Escalations Card', () => {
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

    it('should validate Fatal Calls Card', () => {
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
                cy.get('span.value-text').should('contain.text', '74');
            });
    });
    it('should verify canvas is present for the Customer Sentiments Graph in the Customer Analytics', () => {
        cy.intercept('GET', '**/analytics/customer**').as('getCustomerAnalytics');
        // cy.visit(analyticsUrl);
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
            // .should('have.attr', 'width', '483')
            //.and('have.attr', 'height', '478')
            .should('exist')
            .and('be.visible');

        const sentiments = [
            { label: 'Positive', expected: '48' },
            { label: 'Neutral', expected: '911' },
            { label: 'Negative', expected: '125' }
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


    it('should verify canvas is present for the Agent Resolutions Donut Chart in the Customer Analytics', () => {
        cy.intercept('GET', '**/analytics/customer**').as('getCustomerAnalytics');
        //cy.visit(analyticsUrl);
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
            // .should('have.attr', 'width', '479')
            // .and('have.attr', 'height', '540')
            .should('exist')
            .and('be.visible');
    });

    it('should verify canvas is present for the Conversations - Language Chart in the Customer Analytics', () => {
        cy.intercept('GET', '**/analytics/customer**').as('getCustomerAnalytics');
        //cy.visit(analyticsUrl)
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
            //.should('have.attr', 'width', '533')
            // .and('have.attr', 'height', '495')
            .should('exist')
            .and('be.visible')

    })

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
            .find('canvas[data-zr-dom-id="zr_0"]', { timeout: 8000 })
            // .should('have.attr', 'width', '964') //Hardcoded width
            // .and('have.attr', 'height', '504') // Hardcoded height
            .should('exist')
            .and('be.visible');
        cy.get('.p-dialog').should('be.visible');
        cy.get('.p-dialog-header button[aria-label="Close"]').should('be.visible').click();
        cy.get('.p-dialog').should('not.exist');
    });

    it('should interact with dropdown and dynamically handle calendar in the Customer Analytics', () => {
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

    it('should interact with Select Agent dropdown for all options', () => {
        cy.get('.header-container .p-dropdown-trigger').first().click();
        cy.get('.p-dropdown-item').contains('Customer Analytics').click();
        cy.get('span.p-dropdown-label').first().should('have.text', 'Customer Analytics');
        cy.contains('Customer Analytics').should('be.visible');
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
            cy.get('p-dropdown').eq(2).click();
            cy.contains('.p-dropdown-item', agent, { timeout: 8000 })
                .click({ force: true });
            cy.wait(0);
            cy.get('p-dropdown').eq(2)
                .should('contain.text', agent);
        });
    });

    it('Test Case -1: Calendar Navigation (Prev/Next, Month, Year)', () => {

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

    it('should highlight July 16 to July 22, 2025 Week Range Functionality', () => {
        // Click on the Date Range calendar input (assuming it's eq(1), update if needed)
        cy.get('.header-container .p-dropdown-trigger').first().click();
        cy.get('.p-dropdown-item').contains('Customer Analytics').click();
        cy.get('span.p-dropdown-label').first().should('have.text', 'Customer Analytics');
        cy.contains('Customer Analytics').should('be.visible');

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
