🧪 Cypress End-to-End Testing - OrangeHRM Demo

This project contains an end-to-end (E2E) automated testing suite using Cypress for the OrangeHRM Demo
 website.

📚 Table of Contents

- Overview
- Test Objectives
- Folder Structure
- Environment Setup
- Tested Features
- Running Tests
- Core Framework Features
- Best Practices

🧠 Overview

This project focuses on automating tests to ensure that key features of OrangeHRM Demo function as expected.
The main goal is to verify login, password recovery, and employee directory search functionalities using both UI and Network Intercept Testing.

The framework follows a modular Page Object Model (POM) structure that separates page logic from test cases, making the tests easy to maintain and scale.

🎯 Test Objectives

Verify login functionality with both valid and invalid credentials.
Ensure that Forgot Password displays a confirmation message and redirects back to the login page.
Test the Directory feature, including Search, Reset Filter, and No Results Found scenarios.
Validate consistency between UI data and API responses using Cypress Intercept.

📁 Folder Structure
cypress/
├── e2e/
│   ├── directory.cy.js           # Tests for Directory feature
│   ├── forgotPassword.cy.js      # Tests for Forgot Password feature
│   └── login.cy.js               # Tests for Login feature
│
├── support/
│   ├── commands.js               
│   ├── e2e.js                    
│   └── pageObjects/
│       ├── directoryPage.js
│       ├── forgotPasswordPage.js
│       └── loginPage.js
│
└── fixtures/
    └── testData.json             # Dummy test data

⚙️ Environment Setup
1️⃣ Prerequisites

Make sure you have the following installed:
Node.js
npm
Git

2️⃣ Clone the Repository
git clone https://github.com/nurainisiti662-lang/Cypress--Final-Project.git
cd orangehrm-cypress-automation

3️⃣ Install Dependencies
npm install

4️⃣ Run Cypress (GUI Mode)
npx cypress open

5️⃣ Run Cypress (Headless Mode)
npx cypress run

🧱 Cypress Configuration

File: cypress.config.js

const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://opensource-demo.orangehrmlive.com/web/index.php',
    viewportWidth: 1366,
    viewportHeight: 768,
    setupNodeEvents(on, config) {
      // setup events or plugins here
    },
  },
});

🧩 Tested Features
1️⃣ Login

- Positive Case: Login using valid credentials (Admin / admin123)
- Negative Case: Login using incorrect username or password
- Validation: Error message displayed and dashboard redirection confirmed

2️⃣ Forgot Password

- Access the Forgot your password? page
- Enter a registered username
- Click the Reset Password button
- Verify that a success message appears and navigation returns to the login page

3️⃣ Directory

- Search by employee name
- Search by job title
- Search by location
- Intercept API: Verify that GET /api/v2/directory/employees request returns successfully (status code 200)

🧪 Running Tests
Run all tests
npx cypress run

Run a specific test
npx cypress run --spec "cypress/e2e/directory.cy.js"

Run tests in Chrome browser
npx cypress run --browser chrome

🚀 Core Framework Features

✅ Page Object Model (POM): Modular and maintainable test structure
✅ Intercept API Testing: Validate backend responses
✅ Comprehensive Assertions: Validate both UI and API layers
✅ Positive & Negative Testing: Covers both valid and invalid scenarios
✅ Cross-browser Support: Works across multiple browsers

🧠 Best Practices

- Separate page actions and locators into the pageObjects/ directory
- Store dummy data in the fixtures/ folder
- Use beforeEach() hooks to set up preconditions such as login
- Keep assertions meaningful and specific