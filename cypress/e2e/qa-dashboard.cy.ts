describe('Dashboard UI Validation', () => {
    //const loginUrl = 'https://qa.slingo.ai/auth';
    //const dashboardUrl = 'https://qa.slingo.ai/dashboard';
    //const validEmail = 'ravi.kumar@bpo.co.in';
    //const validPassword = 'password';

    beforeEach(() => {
        //cy.visit(loginUrl);
        cy.visit(Cypress.env('loginUrl'));
        // cy.get('input[name="username"]').type(validEmail);
        //cy.get('input[name="password"]').type(validPassword);
        cy.get('input[name="username"]').type(Cypress.env('username'));
        cy.get('input[name="password"]').type(Cypress.env('password'));

        cy.get('button[type="submit"]').click();

        cy.contains('Login Successful!', { timeout: 8000 }).should('be.visible');
        // cy.url({ timeout: 5000 }).should('include', dashboardUrl)
        cy.url().should('include', Cypress.env('dashboardUrl'));

        cy.get('app-dashboard-overview', { timeout: 10000 }).should('be.visible'); // replace the actual selector which wraps all the cards , graphs and other things 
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
        cy.get('app-page-header').contains('Dashboard').should('be.visible');
        cy.contains('span.welcome-text', 'Welcome Ravi Kumar').should('be.visible');
        cy.contains('span.agent-info.mt-2', 'Employee ID: 11').should('be.visible');
        cy.contains('span.agent-info', 'Role: Quality Analyst').should('be.visible');
        cy.contains('span.rank-label', 'Active Agents').should('be.visible');
        cy.contains('span.rank-value', '6/18').should('be.visible');
        cy.contains('span.rank-delta-grey', '0 Undergoing Training').should('be.visible');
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
    it('should validate Total Call Duration Calls card', () => {
        cy.get('p.card-title')
            .filter((_i, el) => el.innerText.trim() === 'Total Call Duration')
            .first()
            .should('be.visible')
            .closest('[data-pc-name="card"]')
            .within(() => {
                cy.get('span.value-text')
                    .invoke('text')
                    .then((text) => {
                        expect(text.replace(/\s+/g, ' ').trim()).to.contain('90h 46m');
                    });
            });
    });
    it('should validate Average Handle Time  card', () => {
        cy.get('p.card-title')
            .filter((_i, el) => el.innerText.trim() === 'Average Handle Time')
            .first()
            .should('be.visible')
            .closest('[data-pc-name="card"]')
            .within(() => {
                cy.get('span.value-text')
                    .invoke('text')
                    .then((text) => {
                        expect(text.replace(/\s+/g, ' ').trim()).to.contain('3m 36s');
                    });
            });
    });
    it('should validate Average Long Hold card', () => {
        cy.get('p.card-title')
            .filter((_i, el) => el.innerText.trim() === 'Average Long Hold')
            .first()
            .should('be.visible')
            .closest('[data-pc-name="card"]')
            .within(() => {
                cy.get('span.value-text')
                    .invoke('text')
                    .then((text) => {
                        expect(text.replace(/\s+/g, ' ').trim()).to.contain('34s');
                    });
            });
    });
    it('should validate Call Transfers card', () => {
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
    it('should validate Call Escalations card', () => {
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
    it('should validate Average Conversation card', () => {
        cy.get('p.card-title')
            .filter((_i, el) => el.innerText.trim() === 'Average Conversation')
            .first()
            .should('be.visible')
            .closest('[data-pc-name="card"]')
            .within(() => {
                cy.get('span.value-text')
                    .invoke('text')
                    .then((text) => {
                        expect(text.replace(/\s+/g, ' ').trim()).to.contain('5m');
                    });
            });
    });
    it('should validate CSAT Score card', () => {
        cy.get('p.card-title')
            .filter((_i, el) => el.innerText.trim() === 'CSAT Score')
            .first()
            .should('be.visible')
            .closest('[data-pc-name="card"]')
            .within(() => {
                cy.get('span.value-text')
                    .invoke('text')
                    .then((text) => {
                        expect(text.replace(/\s+/g, ' ').trim()).to.contain('34.69% (376)');
                    });
            });
    });
    it('should validate GCP Score card', () => {
        cy.get('p.card-title')
            .filter((_i, el) => el.innerText.trim() === 'GCP Score')
            .first()
            .should('be.visible')
            .closest('[data-pc-name="card"]')
            .within(() => {
                cy.get('span.value-text')
                    .invoke('text')
                    .then((text) => {
                        expect(text.replace(/\s+/g, ' ').trim()).to.contain('67.34% (730)');
                    });
            });
    });

    it('should validate Avg Call Score', () => {
        cy.get('.score-item')
            .contains('.score-label', 'Avg Call Score')
            .parents('.score-item')
            .find('.score-value')
            .should('contain.text', '82.56 / 100')
            .should('be.visible')
    });

    it('should validate Avg Script Compliance Score card', () => {
        cy.get('.score-label')
            .contains('Avg Script Compliance Score')
            .should('be.visible')
            .parents('.score-item')
            .within(() => {
                cy.get('.score-value')
                    .invoke('text')
                    .then((text) => {
                        const cleaned = text.replace(/\s+/g, ' ').trim();
                        expect(cleaned).to.eq('4.04 / 5');
                    });
            });
    });

    it('should verify canvas is present for Call Types chart', () => {
        cy.get('p.card-heading', { timeout: 10000 })
            .contains('Call Types')
            .parents('[data-pc-name="card"]')
            .find('canvas[data-zr-dom-id="zr_0"]')
            //.should('have.attr', 'width', '396') //Hardcoded width
            // .and('have.attr', 'height', '540') // Hardcoded height
            .should('exist')
            .and('be.visible');
    });
    it('should verify canvas is present for Call Resolutions chart', () => {
        cy.get('p.card-heading', { timeout: 10000 })
            .contains('Call Resolutions')
            .parents('[data-pc-name="card"]')
            .find('canvas[data-zr-dom-id="zr_0"]')
            // .should('have.attr', 'width', '396') //Hardcoded width
            //.and('have.attr', 'height', '540') // Hardcoded height
            .should('exist')
            .and('be.visible');
    });
    it('should verify canvas is present for Call Dispositions chart', () => {
        cy.get('p.card-heading', { timeout: 10000 })
            .contains('Call Dispositions')
            .parents('[data-pc-name="card"]')
            .find('canvas[data-zr-dom-id="zr_0"]')
            .eq(0)
            // .should('have.attr', 'width', '479') //Hardcoded width
            // .and('have.attr', 'height', '540') // Hardcoded height
            .should('exist')
            .and('be.visible');
    });
    it('should render the Sub Call Dispositions for Connected', () => {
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
    it('should verify canvas is present for Call Keywords chart', () => {
        cy.get('p.card-heading', { timeout: 10000 })
            .contains('Call Keywords')
            .parents('[data-pc-name="card"]')
            .find('canvas[data-zr-dom-id="zr_0"]')
            .eq(0)
            // .should('have.attr', 'width', '479') //Hardcoded width
            // .and('have.attr', 'height', '540') // Hardcoded height
            .should('exist')
            .and('be.visible');
    });
    it('should render the Sub Call Keywords for Base Onboarding', () => {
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
    it('should verify canvas is present for Call Engagement chart', () => {
        cy.get('p.card-heading', { timeout: 10000 })
            .contains('Call Engagement')
            .parents('[data-pc-name="card"]')
            .find('canvas[data-zr-dom-id="zr_0"]')
            // .should('have.attr', 'width', '468') //Hardcoded width
            // .and('have.attr', 'height', '540') // Hardcoded height
            .should('exist')
            .and('be.visible');
    });
    it('should verify canvas is present for Fatal Distribution chart', () => {
        cy.get('p.card-heading', { timeout: 10000 })
            .contains('Fatal Distribution')
            .parents('[data-pc-name="card"]')
            .find('canvas[data-zr-dom-id="zr_0"]')
            .eq(0)
            //  .should('have.attr', 'width', '479') //Hardcoded width
            // .and('have.attr', 'height', '540') // Hardcoded height
            .should('exist')
            .and('be.visible');
    });
    it('should render the Sub Fatal Distribution for Fatal Calls graph', () => {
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



    it('should interact with dropdown and dynamically handle for the Call Sentiments', () => {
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
            //.should('have.attr', 'width', '519')
            //.and('have.attr', 'height', '337')
            .and('be.visible');
    });

    it('should interact with dropdown and dynamically handle for the Avg Call Scores', () => {
        cy.get('p.card-heading').contains('Avg Call Scores').should('exist').should('be.visible')
        cy.get('p.card-title').contains('Overall Avg Call Score').should('exist').should('be.visible')
        cy.get('p.card-value').contains('82.56%').should('exist').should('be.visible')
            .parents('[data-pc-name="card"]')
            .find('canvas[data-zr-dom-id="zr_0"]')
            //   .should('have.attr', 'width', '519') //Hardcoded width
            //  .and('have.attr', 'height', '326') // Hardcoded height
            .should('exist')
            .and('be.visible');
    });
    it('should interact with dropdown and dynamically handle for the Avg Handling Time', () => {
        cy.get('p.card-heading').contains('Avg Handling Time').should('exist').should('be.visible')
        cy.get('p.card-title').contains('For 1084 Calls').should('exist').should('be.visible')
            .parents('[data-pc-name="card"]')
            .find('canvas[data-zr-dom-id="zr_0"]')
            // .should('have.attr', 'width', '519') //Hardcoded width
            // .and('have.attr', 'height', '326') // Hardcoded height
            .should('exist')
            .and('be.visible');
    });
    it('should display the cards for Agent Performance - Best, Average and Worst', () => {
        cy.get('p.card-heading').contains('Agent Performance - Best, Average and Worst')
            .should('exist').should('be.visible');
        cy.get('p.card-title').contains('Total Agents')
            .should('exist').should('be.visible');
        cy.get('p.card-value').contains('6')
            .should('exist').should('be.visible');
        cy.get('button.view-more').should('be.visible').invoke('text').then(text => {
            expect(text.trim()).to.eq('VIEW MORE');
        });
        cy.get('button.view-more').click();
        cy.get('button.view-more').should('be.visible').invoke('text').then(text => {
            expect(text.trim()).to.eq('VIEW LESS');
        });

        cy.contains('Top Performers')
            .parents('.performance-block') // go to the parent block
            .within(() => {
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
            });

        cy.get('.performance-block') // gets all performance blocks (Top, Better, Worst)
            .contains('Getting Better') // narrows down to the correct section
            .parents('.performance-block') // navigate to parent block
            .within(() => {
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
            });


        cy.contains('Needs Attention')
            .parents('.performance-block')
            .within(() => {
                cy.get('p.no-agents').then($noAgents => {
                    if ($noAgents.length > 0) {
                        cy.wrap($noAgents).should('contain.text', 'No Agents Found!');
                        cy.log('No agents found under Needs Attention');
                    } else {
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

    it('should render the Cumulative SOP Graph canvas', () => {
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
    it('should render the Cumulative Call Duration Graph', () => {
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
            //.and('have.attr', 'height', '504') // Hardcoded height
            .should('exist')
            .and('be.visible');
        cy.get('.p-dialog').should('be.visible');
        cy.get('.p-dialog-header button[aria-label="Close"]').should('be.visible').click();
        cy.get('.p-dialog').should('not.exist');

    });
});

describe('Dashboard UI Validation', () => {
    //const loginUrl = 'https://qa.slingo.ai/auth';
    //const dashboardUrl = 'https://qa.slingo.ai/dashboard';
    //const validEmail = 'ravi.kumar@bpo.co.in';
    //const validPassword = 'password';

    beforeEach(() => {
        //cy.visit(loginUrl);
        cy.visit(Cypress.env('loginUrl'));
        // cy.get('input[name="username"]').type(validEmail);
        //cy.get('input[name="password"]').type(validPassword);
        cy.get('input[name="username"]').type(Cypress.env('username'));
        cy.get('input[name="password"]').type(Cypress.env('password'));

        cy.get('button[type="submit"]').click();

        cy.contains('Login Successful!', { timeout: 8000 }).should('be.visible');
        // cy.url({ timeout: 5000 }).should('include', dashboardUrl)
        cy.url().should('include', Cypress.env('dashboardUrl'));

        cy.get('app-dashboard-overview', { timeout: 10000 }).should('be.visible'); // replace the actual selector which wraps all the cards , graphs and other things 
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
            cy.get('p-dropdown').eq(1)
                .should('contain.text', agent);
        });
    });
});

