describe('Login Validation', () => {
    //const loginUrl = 'https://qa.slingo.ai/auth';
    //const analyticsUrl = 'https://qa.slingo.ai/analytics';
    //const dashboardUrl = 'https://qa.slingo.ai/dashboard';
    //const validEmail = 'ravi.kumar@bpo.co.in';
    //const validPassword = 'password';
    beforeEach(() => {
        // cy.visit(loginUrl);
        cy.visit(Cypress.env('loginUrl'));
        //  cy.get('input[name="username"]').type(validEmail);
        // cy.get('input[name="password"]').type(validPassword);
        cy.get('input[name="username"]').type(Cypress.env('username'));
        cy.get('input[name="password"]').type(Cypress.env('password'));


        cy.get('button[type="submit"]').click();
        cy.contains('Login Successful!', { timeout: 8000 }).should('be.visible');
        // cy.url({ timeout: 8000 }).should('include', dashboardUrl);
        cy.url({ timeout: 8000 }).should('include', Cypress.env('dashboardUrl'));
        cy.get('app-dashboard-overview', { timeout: 10000 }).should('be.visible');
        cy.contains('Analytics').click();
        //cy.url({ timeout: 8000 }).should('include', analyticsUrl);
        cy.url({ timeout: 8000 }).should('include', Cypress.env('analyticsUrl'));

        // --- Step 1: Force viewport + resize ---
        cy.viewport(1000, 660);  // make sure viewport is correct
        cy.window().then((win) => win.dispatchEvent(new Event('resize'))); // force chart/layout recalculation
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
        cy.contains('span.rank-delta-grey', 'Active Agents').should('be.visible');
        cy.contains('span.rank-value-black', '6 / 18').should('be.visible');
        cy.contains('span.rank-delta-grey', '0 Undergoing Training').should('be.visible');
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
                    { dropdownLabel: '60 days', expectedCalls: '587' },
                    { dropdownLabel: '90 days', expectedCalls: '6210' },
                ],
            },
            {
                mode: 'Week',
                options: [
                    { dropdownLabel: '1 month', expectedCalls: '0' },
                    { dropdownLabel: '2 months', expectedCalls: '0' },
                    { dropdownLabel: '3 months', expectedCalls: '5213' },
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
            //  .and('have.attr', 'height', '504') // Hardcoded height
            .should('exist')
            .and('be.visible');
        cy.get('.p-dialog').should('be.visible');
        cy.get('.p-dialog-header button[aria-label="Close"]').should('be.visible').click();
        cy.get('.p-dialog').should('not.exist');

    });


    it('should validate Avg Call Score', () => {
        cy.get('.score-label')
            .contains('Avg Call Score')
            .should('be.visible')
            .parents('.score-item')
            .within(() => {
                cy.get('.score-value')
                    .invoke('text')
                    .then((text) => {
                        const cleaned = text.replace(/\s+/g, ' ').trim();
                        expect(cleaned).to.eq('82.56');
                    });
            });
    });

    it('should validate Avg Script Compliance Score', () => {
        cy.get('.score-label')
            .contains('Avg Script Compliance Score')
            .should('be.visible')
            .parents('.score-item')
            .within(() => {
                cy.get('.score-value')
                    .invoke('text')
                    .then((text) => {
                        const cleaned = text.replace(/\s+/g, ' ').trim();
                        expect(cleaned).to.eq('4.04');
                    });
            });
    });

    it('should validate Avg Skill Score', () => {
        cy.get('.score-label')
            .contains('Avg Skill Score')
            .should('be.visible')
            .parents('.score-item')
            .within(() => {
                cy.get('.score-value')
                    .invoke('text')
                    .then((text) => {
                        const cleaned = text.replace(/\s+/g, ' ').trim();
                        expect(cleaned).to.eq('0');
                    });
            });
    });

    it('should validate Average Handling Time', () => {
        cy.get('.score-label')
            .contains('Average Handling Time')
            .should('be.visible')
            .parents('.score-item')
            .within(() => {
                cy.get('.score-value')
                    .invoke('text')
                    .then((text) => {
                        const cleaned = text.replace(/\s+/g, ' ').trim();
                        expect(cleaned).to.eq('3m 36s');
                    });
            });
    });

    it('should validate Calls card', () => {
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

    it('should validate Completed Calls card', () => {
        cy.get('p.card-title')
            .filter((_i, el) => el.innerText.trim() === 'Completed Calls')
            .first()
            .should('be.visible')
            .closest('[data-pc-name="card"]')
            .within(() => {
                cy.get('span.value-text').should('contain.text', '1084');
            });
    });

    it('should validate First Call Resolutions card', () => {
        cy.get('p.card-title')
            .contains('First Call Resolutions')
            .closest('.p-card-body') // go up to card body
            .within(() => {
                cy.get('span.value-text')
                    .should('not.have.text', 'undefined%') // optional safety check
                    .should('contain.text', '84.36%'); // expected value
            });

        it('should validate Delay Opening card', () => {
            cy.get('p.card-title')
                .filter((_i, el) => el.innerText.trim() === 'Delay Opening')
                .first()
                .should('be.visible')
                .closest('[data-pc-name="card"]')
                .within(() => {
                    cy.get('span.value-text').should('contain.text', '0');
                });
        });

        it('should validate Fatal Calls card', () => {
            cy.get('p.card-title')
                .filter((_i, el) => el.innerText.trim() === 'Fatal Calls')
                .first()
                .should('be.visible')
                .closest('[data-pc-name="card"]')
                .within(() => {
                    cy.get('span.value-text').should('contain.text', '74');
                });
        });
    });

    it('should verify canvas is present for the Agent Resolutions Donut Chart in the Analytics', () => {
        cy.intercept('GET', '**/analytics/agent**').as('getAgentAnalytics');
        //cy.visit(analyticsUrl);
        cy.visit(Cypress.env('analyticsUrl'));
        cy.wait('@getAgentAnalytics'); // Wait for ECharts to initialize with data
        cy.get('p.card-heading', { timeout: 10000 })
            .contains('Agent Resolutions')
            .parents('[data-pc-name="card"]')
            .find('canvas[data-zr-dom-id="zr_0"]')
            //.should('have.attr', 'width', '426') //Hardcoded width   479
            //.and('have.attr', 'height', '480') // Hardcoded height   540
            .should('exist')
            .and('be.visible')
    });

    it('should verify canvas is present for the Call Escalations Donut Chart in the Analytics', () => {
        cy.intercept('GET', '**/analytics/agent**').as('getAgentAnalytics');
        // cy.visit(analyticsUrl);
        cy.visit(Cypress.env('analyticsUrl'));
        cy.wait('@getAgentAnalytics'); // Wait for ECharts to initialize with data
        cy.get('p.card-heading', { timeout: 10000 })
            .contains('Call Escalations')
            .parents('[data-pc-name="card"]')
            .find('canvas[data-zr-dom-id="zr_0"]')
            // .should('have.attr', 'width', '479') //Hardcoded width
            //.and('have.attr', 'height', '540') // Hardcoded height
            .should('exist')
            .and('be.visible')
    });
    it('should verify canvas is present for the Fatal Calls Donut Chart in the Analytics', () => {
        cy.intercept('GET', '**/analytics/agent**').as('getAgentAnalytics');
        // cy.visit(analyticsUrl);
        cy.visit(Cypress.env('analyticsUrl'));
        cy.wait('@getAgentAnalytics'); // Wait for ECharts to initialize with data
        cy.get('p.card-heading', { timeout: 10000 })
            .contains('Fatal Calls')
            .parents('[data-pc-name="card"]')
            .find('canvas[data-zr-dom-id="zr_0"]')
            //.should('have.attr', 'width', '479') //Hardcoded width
            //.and('have.attr', 'height', '540') // Hardcoded height
            //.should('exist')
            .and('be.visible')
    });

    it('should interact with dropdown and dynamically handle for the Avg Call Scores', () => {
        cy.get('p.card-heading').contains('Avg Call Scores').should('exist').should('be.visible')
        cy.get('p.card-title').contains('Overall Avg Call Score').should('exist').should('be.visible')
        cy.get('p.card-value').contains('82.56%').should('exist').should('be.visible')
            .parents('[data-pc-name="card"]')
            .find('canvas[data-zr-dom-id="zr_0"]')
            //.should('have.attr', 'width', '435') //Hardcoded width
            // .and('have.attr', 'height', '326') // Hardcoded height
            .should('exist')
            .and('be.visible');
    });
    it('should render the Critical Parameters Map in the Analytics page ', () => {
        cy.contains('Critical Parameters Map')
            .should('exist')
            .parents('[data-pc-name="card"]')
            .should('exist')
            .within(() => {
                cy.get('app-stacked-horizontal-graph canvas[data-zr-dom-id^="zr_"]', { timeout: 8000 })
                    .should('exist')
                    .and('be.visible');

            });
    });
    it('should validate Non-Critical Skills scores in the Analytics UI', () => {
        const expectedScores = {
            'Greetings': '79.43%',        // "key": "value"     --- "label": "expectedValue"
            'Purpose of Call': '74.82%',
            'On Hold': '96.03%',
            'Further Assistance': '79.70%',
            'Closing': '80.81%',
            'Understanding': '71.40%',
            'Benefits': '45.66%',
            'Ownership': '83.76%',
            'Complete Information': '97.51%',
            'Callback': '99.82%',
            'Handle Objections': '98.99%',
            'Politeness': '83.30%',
            'Clarity': '83.67%',
            'WordChoice': '89.39%',
            'Pronunciation': '90.59%',
            'Non-Interruption': '60.33%',
            'NoFillers': '91.79%',
            'Attentiveness': '83.58%',
            'Flow': '90.68%',
            'Empathy': '77.31%',
            'DetailCapture*': '100.00%',
            'Remarks': '99.26%',
            'Tagging*': '100.00%',
        };

        // Adjust this if there's a wrapper container
        cy.contains('Non-Critical Skills')
            .parents('[data-pc-name="card"]')
            .within(() => {
                Object.entries(expectedScores).forEach(([label, expectedValue]) => {
                    cy.get('.detailValues').contains('.p-element', label)
                        .parents('.detailValues')
                        .within(() => {
                            cy.get('.no-container .no-value')
                                .should('contain.text', expectedValue);

                        });
                });
            });

    });

    it('should interact with dropdown and dynamically handle calendar in the Agent Analytics', () => {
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


});

describe('Analytics Dropdown Dynamic Page Switch', () => {
    // const loginUrl = 'https://qa.slingo.ai/auth';
    //const analyticsUrl = 'https://qa.slingo.ai/analytics';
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
        cy.get('app-dashboard-overview', { timeout: 10000 }).should('be.visible');
        cy.contains('Analytics').click();
        // cy.url({ timeout: 8000 }).should('include', analyticsUrl);
        cy.url({ timeout: 8000 }).should('include', Cypress.env('analyticsUrl'));
    });

    it('Should display Customer Analytics content when selected', () => {
        cy.get('.header-container').find('.p-dropdown-trigger').eq(0).click();
        cy.get('.header-container').contains('.p-dropdown-item', 'Customer Analytics').click();
        cy.get('span.p-dropdown-label').eq(0).should('have.text', 'Customer Analytics');
        cy.contains('Customer Analytics').should('be.visible');
    });

    it('Should display Agent Analytics content when selected', () => {
        cy.get('.header-container').find('.p-dropdown-trigger').eq(0).click();
        cy.get('.header-container').contains('.p-dropdown-item', 'Agent Analytics').click();
        cy.get('span.p-dropdown-label').eq(0).should('have.text', 'Agent Analytics');
        //cy.url({ timeout: 8000 }).should('include', analyticsUrl);
        cy.url({ timeout: 8000 }).should('include', Cypress.env('analyticsUrl'));
        cy.contains('Agent Analytics').should('be.visible');
    });
});
describe('Login Validation', () => {
    // const loginUrl = 'https://qa.slingo.ai/auth';
    //const analyticsUrl = 'https://qa.slingo.ai/analytics';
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
        cy.get('app-dashboard-overview', { timeout: 10000 }).should('be.visible');
        cy.contains('Analytics').click();
        // cy.url({ timeout: 8000 }).should('include', analyticsUrl);
        cy.url({ timeout: 8000 }).should('include', Cypress.env('analyticsUrl'));
    });
    it('should validate Active Agents card details', () => {
        // Locate the card by title
        cy.get('.active-agent-card', { timeout: 10000 }).contains('Active Agents').parents('.p-card').within(() => {

            cy.get('.rank-value-black')
                .should('be.visible')
                .and('contain.text', '6 / 18'); // Replace with your dynamic or expected text
            // Assert the '0 Undergoing Training' text
            cy.get('span.rank-delta-grey')
                .should('be.visible')
                .and('contain.text', '0 Undergoing Training'); // Can be dynamic too
        });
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
            cy.get('p-dropdown').eq(2).click();
            cy.contains('.p-dropdown-item', agent, { timeout: 8000 })
                .click({ force: true });
            cy.wait(0);
            cy.get('p-dropdown').eq(2)
                .should('contain.text', agent);
        });
    });

});
