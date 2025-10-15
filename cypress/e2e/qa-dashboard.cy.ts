describe('Dashboard UI Validation', () => {
    beforeEach(() => {
        cy.visit(Cypress.env('loginUrl'));
        cy.get('input[name="username"]').type(Cypress.env('username'));
        cy.get('input[name="password"]').type(Cypress.env('password'));
        cy.get('button[type="submit"]').click();
        cy.contains('Login Successful!', { timeout: 8000 }).should('be.visible');
        cy.url().should('include', Cypress.env('dashboardUrl'));
        cy.get('app-dashboard-overview', { timeout: 10000 }).should('be.visible');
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
        cy.get('app-page-header').contains('Dashboard').should('be.visible');
        cy.contains('span.welcome-text', 'Welcome Ravi Kumar').should('be.visible');
        cy.contains('span.agent-info.mt-2', 'Employee ID: 11').should('be.visible');
        cy.contains('span.agent-info', 'Role: Quality Analyst').should('be.visible');
        cy.contains('span.rank-label', 'Active Agents').should('be.visible');
        cy.contains('span.rank-value', '10/24').should('be.visible');
        cy.contains('span.rank-delta-grey', '0 Undergoing Training').should('be.visible');
    });

    it("should validate that the Calls card displays correct title, values, and metrics", () => {
        cy.get('p.card-title')
            .filter((_i, el) => el.innerText.trim() === 'Calls')
            .first()
            .should('be.visible')
            .closest('[data-pc-name="card"]')
            .within(() => {
                cy.get('span.value-text').should('contain.text', '1077');
                cy.get('span.completed').should('have.text', '933');
                cy.get('span.disconnected').should('have.text', '144');
            });
    });

    it("should validate that the Fatal Calls card displays correct title, values, and metrics", () => {
        cy.get('p.card-title')
            .filter((_i, el) => el.innerText.trim() === 'Fatal Calls')
            .first()
            .should('be.visible')
            .closest('[data-pc-name="card"]')
            .within(() => {
                cy.get('span.value-text').should('contain.text', '166');
            });
    });

    it("should validate that the Total Call Duration card displays correct title and values", () => {
        cy.get('p.card-title')
            .filter((_i, el) => el.innerText.trim() === 'Total Call Duration')
            .first()
            .should('be.visible')
            .closest('[data-pc-name="card"]')
            .within(() => {
                cy.get('span.value-text')
                    .invoke('text')
                    .then((text) => {
                        expect(text.replace(/\s+/g, ' ').trim()).to.contain('74h 29m');
                    });
            });
    });

    it("should validate that the Average Handle Time card displays correct title and values", () => {
        cy.get('p.card-title')
            .filter((_i, el) => el.innerText.trim() === 'Average Handle Time')
            .first()
            .should('be.visible')
            .closest('[data-pc-name="card"]')
            .within(() => {
                cy.get('span.value-text')
                    .invoke('text')
                    .then((text) => {
                        expect(text.replace(/\s+/g, ' ').trim()).to.contain('3m 18s');
                    });
            });
    });

    it("should validate that the Average Long Hold card displays correct title and values", () => {
        cy.get('p.card-title')
            .filter((_i, el) => el.innerText.trim() === 'Average Long Hold')
            .first()
            .should('be.visible')
            .closest('[data-pc-name="card"]')
            .within(() => {
                cy.get('span.value-text')
                    .invoke('text')
                    .then((text) => {
                        expect(text.replace(/\s+/g, ' ').trim()).to.contain('8s');
                    });
            });
    });

    it("should validate that the Call Transfers card displays correct title and values", () => {
        cy.get('p.card-title')
            .filter((_i, el) => el.innerText.trim() === 'Call Transfers')
            .first()
            .should('be.visible')
            .closest('[data-pc-name="card"]')
            .within(() => {
                cy.get('span.value-text')
                    .invoke('text')
                    .then((text) => {
                        expect(text.replace(/\s+/g, ' ').trim()).to.contain('0');
                    });
            });
    });

    it("should validate that the Call Escalations card displays correct title and values", () => {
        cy.get('p.card-title')
            .filter((_i, el) => el.innerText.trim() === 'Call Escalations')
            .first()
            .should('be.visible')
            .closest('[data-pc-name="card"]')
            .within(() => {
                cy.get('span.value-text')
                    .invoke('text')
                    .then((text) => {
                        expect(text.replace(/\s+/g, ' ').trim()).to.contain('0');
                    });
            });
    });

    it("should validate that the Average Conversation card displays correct title and values", () => {
        cy.get('p.card-title')
            .filter((_i, el) => el.innerText.trim() === 'Average Conversation')
            .first()
            .should('be.visible')
            .closest('[data-pc-name="card"]')
            .within(() => {
                cy.get('span.value-text')
                    .invoke('text')
                    .then((text) => {
                        expect(text.replace(/\s+/g, ' ').trim()).to.contain('4m 46s');
                    });
            });
    });

    it("should validate that the CSAT Score card displays correct title and values", () => {
        cy.get('p.card-title')
            .filter((_i, el) => el.innerText.trim() === 'CSAT Score')
            .first()
            .should('be.visible')
            .closest('[data-pc-name="card"]')
            .within(() => {
                cy.get('span.value-text')
                    .invoke('text')
                    .then((text) => {
                        expect(text.replace(/\s+/g, ' ').trim()).to.contain('26.05% (243)');
                    });
            });
    });

    it("should validate that the GCP Score card displays correct title and values", () => {
        cy.get('p.card-title')
            .filter((_i, el) => el.innerText.trim() === 'GCP Score')
            .first()
            .should('be.visible')
            .closest('[data-pc-name="card"]')
            .within(() => {
                cy.get('span.value-text')
                    .invoke('text')
                    .then((text) => {
                        expect(text.replace(/\s+/g, ' ').trim()).to.contain('67.42% (629)');
                    });
            });
    });

    it("should validate that the Avg Call Score card displays correct title and values", () => {
        cy.get('.score-item')
            .contains('.score-label', 'Avg Call Score')
            .parents('.score-item')
            .find('.score-value')
            .should('contain.text', '68.51 / 100')
            .should('be.visible')
    });

    it("should validate that the Avg Script Compliance Score card displays correct title and values", () => {
        cy.get('.score-label')
            .contains('Avg Script Compliance Score')
            .should('be.visible')
            .parents('.score-item')
            .within(() => {
                cy.get('.score-value')
                    .invoke('text')
                    .then((text) => {
                        const cleaned = text.replace(/\s+/g, ' ').trim();
                        expect(cleaned).to.eq('3.85 / 5');
                    });
            });
    });

    it("should verify that the canvas for the Call Types chart is present", () => {
        cy.get('p.card-heading', { timeout: 10000 })
            .contains('Call Types')
            .parents('[data-pc-name="card"]')
            .find('canvas[data-zr-dom-id="zr_0"]')
            .should('exist')
            .and('be.visible');
    });

    it("should verify that the canvas for the Call Resolutions chart is present", () => {
        cy.get('p.card-heading', { timeout: 10000 })
            .contains('Call Resolutions')
            .parents('[data-pc-name="card"]')
            .find('canvas[data-zr-dom-id="zr_0"]')
            .should('exist')
            .and('be.visible');
    });

    it("should verify that the canvas for the Call Dispositions chart is present", () => {
        cy.get('p.card-heading', { timeout: 10000 })
            .contains('Call Dispositions')
            .parents('[data-pc-name="card"]')
            .find('canvas[data-zr-dom-id="zr_0"]')
            .eq(0)
            .should('exist')
            .and('be.visible');
    });

    it("should verify that the Sub Call Dispositions for Connected are rendered correctly", () => {
        cy.contains('Sub Call Dispositions for Connected')
            .parents('[data-pc-name="card"]')
            .within(() => {
                // Ensure the correct section/card is targeted by context
                cy.contains('Sub Call Dispositions for Connected').should('exist').and('be.visible')
                cy.get('canvas[data-zr-dom-id="zr_0"]')
                cy.get('app-bar-race-chart')
                    .should('exist')
                    .and('be.visible')
            });
    });

    it("should verify that the canvas for the Call Keywords chart is present", () => {
        cy.get('p.card-heading', { timeout: 10000 })
            .contains('Call Keywords')
            .parents('[data-pc-name="card"]')
            .find('canvas[data-zr-dom-id="zr_0"]')
            .eq(0)
            .should('exist')
            .and('be.visible');
    });

    it("should verify that the Sub Call Keywords for Base Onboarding are rendered correctly", () => {
        cy.contains('Sub Call Keywords for Base Onboarding')
            .parents('[data-pc-name="card"]')
            .within(() => {
                // Ensure the correct section/card is targeted by context
                cy.contains('Sub Call Keywords for Base Onboarding').should('exist')
                cy.get('canvas[data-zr-dom-id="zr_0"]')
                cy.get('app-bar-race-chart')
                    .should('exist')
                    .and('be.visible')
            });
    });

    it("should verify that the canvas for the Call Engagement chart is present", () => {
        cy.get('p.card-heading', { timeout: 10000 })
            .contains('Call Engagement')
            .parents('[data-pc-name="card"]')
            .find('canvas[data-zr-dom-id="zr_0"]')
            .should('exist')
            .and('be.visible');
    });

    it("should verify that the canvas for the Fatal Distribution chart is present", () => {
        cy.get('p.card-heading', { timeout: 10000 })
            .contains('Fatal Distribution')
            .parents('[data-pc-name="card"]')
            .find('canvas[data-zr-dom-id="zr_0"]')
            .eq(0)
            .should('exist')
            .and('be.visible');
    });

    it("should verify that the Sub Fatal Distribution for Fatal Calls graph is rendered correctly", () => {
        cy.contains('Sub Fatal Distribution for Fatal Calls')
            .parents('[data-pc-name="card"]')
            .within(() => {
                cy.contains('Sub Fatal Distribution for Fatal Calls').should('exist')
                cy.get('canvas[data-zr-dom-id="zr_0"]')
                cy.get('app-bar-race-chart')
                    .should('exist')
                    .and('be.visible')
            });
    });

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

    it("should navigate the calendar correctly using previous/next buttons and select month and year", () => {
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

    it("should interact with the dropdown and dynamically handle the Call Sentiments selection correctly", () => {
        // Select "Customer"
        cy.get('p-dropdown').eq(2).click();
        cy.contains('.p-dropdown-item', 'Customer', { timeout: 8000 }).should('be.visible').click();
        cy.get('p-dropdown').eq(2).should('contain.text', 'Customer');

        // Select "Agent"
        cy.get('p-dropdown').eq(2).click();
        cy.contains('.p-dropdown-item', 'Agent', { timeout: 8000 }).should('be.visible').click();
        cy.get('p-dropdown').eq(2).should('contain.text', 'Agent');

        // Verify the chart
        cy.get('span.card-heading', { timeout: 10000 })
            .contains('Call Sentiments')
            .parents('[data-pc-name="card"]')
            .find('canvas[data-zr-dom-id="zr_0"]', { timeout: 8000 })
            .and('be.visible');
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

    it("should interact with the dropdown and dynamically handle the Avg Handling Time selection correctly", () => {
        cy.get('p.card-heading').contains('Avg Handling Time').should('exist').should('be.visible')
        cy.get('p.card-title').contains('For 933 Calls').should('exist').should('be.visible')
            .parents('[data-pc-name="card"]')
            .find('canvas[data-zr-dom-id="zr_0"]')
            .should('exist')
            .and('be.visible');
    });

    it("should display the Agent Performance cards for Best, Average, and Worst correctly", () => {
    cy.get('p.card-heading').contains('Agent Performance - Best, Average and Worst')
        .should('exist').should('be.visible');
    cy.get('p.card-title').contains('Total Agents')
        .should('exist').should('be.visible');
    cy.get('p.card-value').contains('10')
        .should('exist').should('be.visible');
    
    // Test VIEW MORE/VIEW LESS button
    cy.get('button.view-more').should('be.visible').invoke('text').then(text => {
        expect(text.trim()).to.eq('VIEW MORE');
    });
    cy.get('button.view-more').click();
    cy.get('button.view-more').should('be.visible').invoke('text').then(text => {
        expect(text.trim()).to.eq('VIEW LESS');
    });

    // Test Top Performers section
    cy.contains('Top Performers')
        .parents('.performance-block')
        .within(() => {
            cy.get('p.no-agents').then($noAgents => {
                if ($noAgents.length > 0) {
                    // Handle case when no agents found
                    cy.wrap($noAgents).should('have.text', 'No Agents Found!');
                    cy.log('No agents found under Top Performers');
                } else {
                    // Handle case when agents are present
                    cy.get('.performer-box').each(($el, index) => {
                        cy.wrap($el).within(() => {
                            cy.get('.tail', { timeout: 10000 }).within(() => {
                                cy.get('span.p-element').invoke('text').then(name => {
                                    cy.log(`Top Performer ${index + 1} Name: ${name.trim()}`);
                                });
                                cy.get('span.agent-score').invoke('text').then(score => {
                                    cy.log(`Top Performer ${index + 1} Score: ${score.trim()}`);
                                });
                            });
                        });
                    });
                }
            });
        });

    // Test Getting Better section
    cy.get('.performance-block')
        .contains('Getting Better')
        .parents('.performance-block')
        .within(() => {
            cy.get('p.no-agents').then($noAgents => {
                if ($noAgents.length > 0) {
                    // Handle case when no agents found
                    cy.wrap($noAgents).should('have.text', 'No Agents Found!');
                    cy.log('No agents found under Getting Better');
                } else {
                    // Handle case when agents are present
                    cy.get('.performer-box').each(($el, index) => {
                        cy.wrap($el).within(() => {
                            cy.get('.tail.d-flex').within(() => {
                                cy.get('span.p-element').invoke('text').then(name => {
                                    cy.log(`Agent ${index + 1} Name: ${name.trim()}`);
                                });
                                cy.get('span.agent-score').invoke('text').then(score => {
                                    cy.log(`Agent ${index + 1} Score: ${score.trim()}`);
                                });
                            });
                        });
                    });
                }
            });
        });

    // Test Needs Attention section
    cy.contains('Needs Attention')
        .parents('.performance-block')
        .within(() => {
            cy.get('p.no-agents').then($noAgents => {
                if ($noAgents.length > 0) {
                    // Handle case when no agents found
                    cy.wrap($noAgents).should('have.text', 'No Agents Found!');
                    cy.log('No agents found under Needs Attention');
                } else {
                    // Handle case when agents are present
                    cy.get('.performer-box').each(($el, index) => {
                        cy.wrap($el).within(() => {
                            cy.get('.tail.d-flex').within(() => {
                                cy.get('span.p-element').invoke('text').then(name => {
                                    cy.log(`Needs Attention Agent ${index + 1} Name: ${name.trim()}`);
                                });
                                cy.get('span.agent-score').invoke('text').then(score => {
                                    cy.log(`Needs Attention Agent ${index + 1} Score: ${score.trim()}`);
                                });
                            });
                        });
                    });
                }
            });
        });
});

    it("should verify that the Cumulative SOP Graph canvas is rendered correctly", () => {
        cy.contains('Cumulative SOP Graph')
            .should('exist')
            .parents('[data-pc-name="card"]')
            .should('exist')
            .within(() => {
                cy.get('app-stacked-horizontal-graph canvas[data-zr-dom-id^="zr_"]', { timeout: 8000 })
                    .should('exist')
                    .and('be.visible');

            });
    });

    it("should verify that the Cumulative Call Duration Graph is rendered correctly", () => {
        cy.contains('Call Duration Graph')
            .should('exist')
            .parents('[data-pc-name="card"]')
            .should('exist')
            .within(() => {
                cy.get('app-gradient-bar-chart canvas[data-zr-dom-id^="zr_"]', { timeout: 8000 })
                    .should('exist')
                    .and('be.visible');

            });
    });

    // it("should verify that the total calls are displayed correctly for all Day and Week combinations in Tenure Analysis", () => {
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
});

describe('Dashboard UI Validation', () => {
    beforeEach(() => {
        cy.visit(Cypress.env('loginUrl'));
        cy.get('input[name="username"]').type(Cypress.env('username'));
        cy.get('input[name="password"]').type(Cypress.env('password'));
        cy.get('button[type="submit"]').click();
        cy.contains('Login Successful!', { timeout: 8000 }).should('be.visible');
        cy.url().should('include', Cypress.env('dashboardUrl'));
        cy.get('app-dashboard-overview', { timeout: 10000 }).should('be.visible'); // replace the actual selector which wraps all the cards , graphs and other things 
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
    //         cy.get('p-dropdown').eq(1)
    //             .should('contain.text', agent);
    //     });
    // });
});

