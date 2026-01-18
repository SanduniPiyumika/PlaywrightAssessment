Setup Instructions

Prerequisites
    Ensure the following are installed on your machine:
        Node.js (v16 or later)
        npm (comes with Node.js)
        A supported OS: Windows / macOS / Linux

Verify installations:
    node -v
    npm -v

Project Setup
    Clone the repository
        git clone <repository-url>
        cd <project-folder>
    Install dependencies
        npm install
    Install Playwright browsers
        npx playwright install

Test Execution
    Run all tests (headless mode)
      npx playwright test
    Run tests in headed mode
      npx playwright test --headed
  
View HTML Test Report
    npx playwright show-report

Design Rationale
    Playwright Test Runner
      Built-in parallel execution
    Page Object Model (POM) 
      Separates test logic from UI locators
      Improves maintainability and readability  
    TypeScript
      Provides strong typing and IDE support  

Improvement that would make next
     Introduce Test Data Management with Environment-Based Configurations
     CI/CD integration

Example test run output
    http://localhost:9323/