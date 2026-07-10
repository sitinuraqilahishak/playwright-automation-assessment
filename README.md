# Playwright Automation Testing Assessment

## Project Overview

This repository contains automated UI test scripts developed using **Playwright** and **TypeScript** as part of a technical assessment.

The automation framework follows the **Page Object Model (POM)** design pattern and utilises **Playwright Fixtures** to improve code reusability, maintainability, and scalability.

---

## Technologies Used

- Playwright
- TypeScript
- Visual Studio Code
- Node.js
- Page Object Model (POM)
- Playwright Fixtures

---

## Project Structure

```text
playwright-test
│
├── fixtures
├── pages
├── tests
├── utils
├── playwright.config.ts
└── README.md
```

- **pages/** – Contains Page Object Model classes.
- **fixtures/** – Provides reusable Playwright fixtures.
- **tests/** – Contains all automated test scripts.
- **utils/** – Stores reusable test data such as user credentials.

---

## How to Run

Install dependencies

```bash
npm install
```

Install Playwright browsers

```bash
npx playwright install
```

Run all tests

```bash
npx playwright test
```

Run Playwright UI Mode

```bash
npx playwright test --ui
```

Open HTML Report

```bash
npx playwright show-report
```

---

## Assessment Coverage

### Part 1 – SauceDemo Checkout Flow

- Login with valid credentials
- Verify successful login
- Add three products to cart
- Verify cart badge
- Checkout validation
- Verify payment summary
- Complete checkout

---

### Part 2 – Negative Login & Product Sorting

- Invalid password
- Empty password
- Locked out user
- Sort by Price (Low → High)
- Sort by Name (Z → A)
- Sort by Name (A → Z)
- Performance verification

---

### Part 3 – Ant Design Booking Form

- Fill Booking Information
- Select Truck Type
- Select Job Type (FTL)
- Validation testing
- Complete booking workflow
- Verify confirmation page
- Submit booking successfully

---

## Test Results

| Test Suite | Status |
|------------|--------|
| Part 1 – SauceDemo Checkout | ✅ Passed |
| Part 2 – Negative Login | ✅ Passed |
| Part 2 – Product Sorting | ✅ Passed |
| Part 2 – Performance Verification | ⚠ Expected Failure (Assessment Requirement) |
| Part 3 – Ant Design Booking Form | ✅ Passed |

---

## AI Usage

ChatGPT was used to assist with:

- Learning Playwright concepts
- Understanding Page Object Model (POM)
- Implementing Playwright Fixtures
- Debugging Playwright and TypeScript issues
- Improving project documentation

Playwright Codegen was used to generate locators for complex Ant Design components. All generated code was reviewed, refactored, and adapted before implementation.

---

## Author

**Siti Nuraqilah binti Md Ishak**