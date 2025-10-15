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

        // --- Step 1: Force viewport + resize ---
        cy.viewport(1000, 660);  // make sure viewport is correct
        cy.window().then((win) => win.dispatchEvent(new Event('resize'))); // force chart/layout recalculation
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
        cy.contains('span.rank-delta-grey', 'Active Agents').should('be.visible');
        cy.contains('span.rank-value-black', '10 / 24').should('be.visible');
        cy.contains('span.rank-delta-grey', '0 Undergoing Training').should('be.visible');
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
    //         .find('canvas[data-zr-dom-id="zr_0"]', { timeout: 8000 })
    //         .should('exist')
    //         .and('be.visible');
    //     cy.get('.p-dialog').should('be.visible');
    //     cy.get('.p-dialog-header button[aria-label="Close"]').should('be.visible').click();
    //     cy.get('.p-dialog').should('not.exist');
    // });

    it("should validate that the Avg Call Score card displays the correct title and values", () => {
        cy.get('.score-label')
            .contains('Avg Call Score')
            .should('be.visible')
            .parents('.score-item')
            .within(() => {
                cy.get('.score-value')
                    .invoke('text')
                    .then((text) => {
                        const cleaned = text.replace(/\s+/g, ' ').trim();
                        expect(cleaned).to.eq('68.51');
                    });
            });
    });

    it("should validate that the Avg Script Compliance Score card displays the correct title and values", () => {
        cy.get('.score-label')
            .contains('Avg Script Compliance Score')
            .should('be.visible')
            .parents('.score-item')
            .within(() => {
                cy.get('.score-value')
                    .invoke('text')
                    .then((text) => {
                        const cleaned = text.replace(/\s+/g, ' ').trim();
                        expect(cleaned).to.eq('3.85');
                    });
            });
    });

    it("should validate that the Avg Skill Score card displays the correct title and values", () => {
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

    it("should validate that the Average Handling Time card displays the correct title and values", () => {
        cy.get('.score-label')
            .contains('Average Handling Time')
            .should('be.visible')
            .parents('.score-item')
            .within(() => {
                cy.get('.score-value')
                    .invoke('text')
                    .then((text) => {
                        const cleaned = text.replace(/\s+/g, ' ').trim();
                        expect(cleaned).to.eq('3m 18s');
                    });
            });
    });

    it("should validate that the Calls card displays the correct title, values, and metrics", () => {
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

    it("should validate that the Completed Calls card displays the correct title, values, and metrics", () => {
        cy.get('p.card-title')
            .filter((_i, el) => el.innerText.trim() === 'Completed Calls')
            .first()
            .should('be.visible')
            .closest('[data-pc-name="card"]')
            .within(() => {
                cy.get('span.value-text').should('contain.text', '933');
            });
    });

    it("should validate that the First Call Resolutions card displays the correct title, values, and metrics", () => {
        cy.get('p.card-title')
            .contains('First Call Resolutions')
            .closest('.p-card-body') // go up to card body
            .within(() => {
                cy.get('span.value-text')
                    .should('not.have.text', 'undefined%') // optional safety check
                    .should('contain.text', '86.63%'); // expected value
            });

        it("should validate that the Delay Opening card displays the correct title, values, and metrics", () => {
            cy.get('p.card-title')
                .filter((_i, el) => el.innerText.trim() === 'Delay Opening')
                .first()
                .should('be.visible')
                .closest('[data-pc-name="card"]')
                .within(() => {
                    cy.get('span.value-text').should('contain.text', '0');
                });
        });

        it("should validate that the Fatal Calls card displays the correct title, values, and metrics", () => {
            cy.get('p.card-title')
                .filter((_i, el) => el.innerText.trim() === 'Fatal Calls')
                .first()
                .should('be.visible')
                .closest('[data-pc-name="card"]')
                .within(() => {
                    cy.get('span.value-text').should('contain.text', '166');
                });
        });
    });

    it("should verify that the canvas for the Agent Resolutions Donut Chart in Analytics is present", () => {
        cy.intercept('GET', '**/analytics/agent**').as('getAgentAnalytics');
        cy.visit(Cypress.env('analyticsUrl'));
        cy.wait('@getAgentAnalytics'); // Wait for ECharts to initialize with data
        cy.get('p.card-heading', { timeout: 10000 })
            .contains('Agent Resolutions')
            .parents('[data-pc-name="card"]')
            .find('canvas[data-zr-dom-id="zr_0"]')
            .should('exist')
            .and('be.visible')
    });

    it("should verify that the canvas for the Call Escalations Donut Chart in Analytics is present", () => {
        cy.intercept('GET', '**/analytics/agent**').as('getAgentAnalytics');
        cy.visit(Cypress.env('analyticsUrl'));
        cy.wait('@getAgentAnalytics'); // Wait for ECharts to initialize with data
        cy.get('p.card-heading', { timeout: 10000 })
            .contains('Call Escalations')
            .parents('[data-pc-name="card"]')
            .find('canvas[data-zr-dom-id="zr_0"]')
            .should('exist')
            .and('be.visible')
    });

    it("should verify that the canvas for the Fatal Calls Donut Chart in Analytics is present", () => {
        cy.intercept('GET', '**/analytics/agent**').as('getAgentAnalytics');
        cy.visit(Cypress.env('analyticsUrl'));
        cy.wait('@getAgentAnalytics'); // Wait for ECharts to initialize with data
        cy.get('p.card-heading', { timeout: 10000 })
            .contains('Fatal Calls')
            .parents('[data-pc-name="card"]')
            .find('canvas[data-zr-dom-id="zr_0"]')
            .and('be.visible')
    });

    it("should interact with the dropdown and dynamically handle the Avg Call Scores selection correctly", () => {
        cy.get('p.card-heading').contains('Avg Call Scores').should('exist').should('be.visible')
        cy.get('p.card-title').contains('Overall Avg Call Score').should('exist').should('be.visible')
        cy.get('p.card-value').contains('68.51%').should('exist').should('be.visible')
            .parents('[data-pc-name="card"]')
            .find('canvas[data-zr-dom-id="zr_0"]')
            .should('exist')
            .and('be.visible');
    });

    it("should render the Critical Parameters Map correctly on the Analytics page", () => {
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

    it("should validate that Non-Critical Skills scores are displayed correctly in the Analytics UI", () => {
        // const expectedScores = {
        //     'Greetings': '71.81%',        // "key": "value"     --- "label": "expectedValue"
        //     'Purpose of Call': '74.82%',
        //     'On Hold': '96.03%',
        //     'Further Assistance': '79.70%',
        //     'Closing': '80.81%',
        //     'Understanding': '71.40%',
        //     'Benefits': '45.66%',
        //     'Ownership': '83.76%',
        //     'Complete Information': '97.51%',
        //     'Callback': '99.82%',
        //     'Handle Objections': '98.99%',
        //     'Politeness': '83.30%',
        //     'Clarity': '83.67%',
        //     'WordChoice': '89.39%',
        //     'Pronunciation': '90.59%',
        //     'Non-Interruption': '60.33%',
        //     'NoFillers': '91.79%',
        //     'Attentiveness': '83.58%',
        //     'Flow': '90.68%',
        //     'Empathy': '77.31%',
        //     'DetailCapture*': '100.00%',
        //     'Remarks': '99.26%',
        //     'Tagging*': '100.00%',
        // };
        const expectedScores = {
            'Greetings': '71.81%',
            'Politeness': '87.89%',
            'Clarity': '83.39%',
            'WordChoice': '88.64%',
            'Pronunciation': '86.07%',
            'On Hold': '94.11%',
            'Purpose of Call': '72.03%',
            'Tagging*': '100.00%',
            'DetailCapture*': '100.00%',
            'Further Assistance': '73.10%',
            'Closing': '79.31%',
            'Understanding': '78.56%',
            'Benefits': '52.95%',
            'Ownership': '77.49%',
            'Complete Information': '76.74%',
            'Callback': '93.57%',
            'Handle Objections': '87.14%',
            'Non-Interruption': '37.19%',
            'NoFillers': '74.49%',
            'Attentiveness': '85.32%',
            'Flow': '83.17%',
            'Empathy': '61.95%',
            'Remarks': '98.50%'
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

    it("should interact with the dropdown and dynamically handle the calendar correctly in Agent Analytics", () => {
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

    it("should navigate the calendar correctly using previous/next buttons and select month and year", () => {
        cy.get('p-calendar input.p-inputtext').eq(0).click();

        //  Click previous month
        cy.get('.p-datepicker-prev').click();

        //  Click next month twice
        cy.get('.p-datepicker-next').click();
        cy.get('.p-datepicker-next').click();

        // Click month (e.g., July) to open month popup
        cy.get('button.p-datepicker-month').click();

        // Click year (e.g., 2025) to open year popup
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

});

describe('Analytics Dropdown Dynamic Page Switch', () => {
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
        cy.get('.header-container').find('.p-dropdown-trigger').eq(0).click();
        cy.get('.header-container').contains('.p-dropdown-item', 'Customer Analytics').click();
        cy.get('span.p-dropdown-label').eq(0).should('have.text', 'Customer Analytics');
        cy.contains('Customer Analytics').should('be.visible');
    });

    it("should display the Agent Analytics content correctly when selected", () => {
        cy.get('.header-container').find('.p-dropdown-trigger').eq(0).click();
        cy.get('.header-container').contains('.p-dropdown-item', 'Agent Analytics').click();
        cy.get('span.p-dropdown-label').eq(0).should('have.text', 'Agent Analytics');
        cy.url({ timeout: 8000 }).should('include', Cypress.env('analyticsUrl'));
        cy.contains('Agent Analytics').should('be.visible');
    });
});

// describe('Login Validation', () => {
//     beforeEach(() => {
//         cy.visit(Cypress.env('loginUrl'));
//         cy.get('input[name="username"]').type(Cypress.env('username'));
//         cy.get('input[name="password"]').type(Cypress.env('password'));
//         cy.get('button[type="submit"]').click();
//         cy.contains('Login Successful!', { timeout: 8000 }).should('be.visible');
//         cy.url({ timeout: 8000 }).should('include', Cypress.env('dashboardUrl'));
//         cy.get('app-dashboard-overview', { timeout: 10000 }).should('be.visible');
//         cy.contains('Analytics').click();
//         cy.url({ timeout: 8000 }).should('include', Cypress.env('analyticsUrl'));
//     });

//     it("should validate that the Active Agents card displays the correct details and metrics", () => {
//         // Locate the card by title
//         cy.get('.active-agent-card', { timeout: 10000 }).contains('Active Agents').parents('.p-card').within(() => {

//             cy.get('.rank-value-black')
//                 .should('be.visible')
//                 .and('contain.text', '6 / 18'); // Replace with your dynamic or expected text
//             cy.get('span.rank-delta-grey')
//                 .should('be.visible')
//                 .and('contain.text', '0 Undergoing Training'); // Can be dynamic too
//         });
//     });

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
//         cy.get('p-dropdown').eq(2).click();
//         cy.contains('.p-dropdown-item', agent, { timeout: 8000 })
//             .click({ force: true });
//         cy.wait(0);
//         cy.get('p-dropdown').eq(2)
//             .should('contain.text', agent);
//     });
// });

//});
