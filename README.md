# Cypress & TypeScript QA Automation Suite

This project contains end-to-end UI and API automated tests built with Cypress and TypeScript. It covers a full CRUD API booking lifecycle and a dynamic e-commerce checkout flow.

## Tools & Libraries

- **Cypress** – Used for both UI end-to-end tests and API requests (`cy.request`).
- **TypeScript** – Keeps Page Objects, test data, and API responses strongly typed.
- **Faker (`@faker-js/faker`)** – Generates random user and booking data on each test run.
- **Mochawesome (`cypress-mochawesome-reporter`)** – Creates HTML test reports with charts and failure screenshots.

## Project Structure

```text
cypress/
├── e2e/
│   ├── api/
│   │   └── booking.cy.ts                 # Chained API tests (Auth -> Create -> Read -> Update -> Delete)
│   └── ui/
│       └── checkout_flow.cy.ts           # E-commerce random item selection and checkout flow
├── fixtures/
│   ├── authData.ts                       # Auth credentials payload
│   ├── bookingData.ts                    # Random booking data generator
│   ├── customerData.ts                   # Random checkout customer generator
│   └── index.ts                          # Re-exports all fixture helpers
├── interfaces/
│   ├── auth.interface.ts                 # Auth request/response types
│   ├── booking.interface.ts              # Booking payload/response types
│   └── index.ts                          # Re-exports all TypeScript interfaces
├── pages/
│   ├── components/
│   │   └── InventoryItemListComponent.ts # Shared component for product cards across pages
│   ├── BasePage.ts                       # Base class for navigation and URL checks
│   ├── LoginPage.ts                      # Handles login form inputs and error checks
│   ├── InventoryPage.ts                  # Handles product listing, random selection, and cart badge
│   ├── CartPage.ts                       # Verifies cart items and proceeds to checkout
│   ├── CheckoutStepOnePage.ts            # Fills customer shipping details
│   ├── CheckoutStepTwoPage.ts            # Verifies item list, subtotal, tax, and final total
│   ├── CheckoutCompletePage.ts           # Confirms the order completion message
│   └── index.ts                          # Re-exports all Page Objects
└── support/
    ├── commands.ts                       # Custom Cypress commands
    └── e2e.ts                            # Global hooks and Mochawesome reporter setup
```

## How It's Built

- **API Chaining:** `booking.cy.ts` logs in to get a token, creates a booking, grabs the new `bookingid`, reads it back, updates the checkout date with `PUT`, deletes it, and checks that a follow-up `GET` returns `404`.
- **Page Objects & Shared Components:** Common navigation lives in `BasePage`, and the product card list is extracted into `InventoryItemListComponent` so `InventoryPage`, `CartPage`, and `CheckoutStepTwoPage` can reuse it without repeating selectors.
- **Dynamic Assertions:** Instead of hardcoding product names or prices, the UI test picks 2 random items, saves their prices, and checks that the cart, subtotal, tax, and final total all add up properly.

## Setup & Running Tests

Install the dependencies:

```bash
npm install
```

Run the tests using the scripts in `package.json`:

```bash
# Open the Cypress UI runner
npm run cy:open

# Run all tests headlessly
npm test

# Run only the API tests
npm run test:api

# Run only the UI tests
npm run test:ui

# Check for TypeScript errors
npm run typecheck
```

## Viewing Test Reports

Whenever you run the tests in headless mode (`npm test`, `npm run test:api`, or `npm run test:ui`), Mochawesome automatically generates an HTML report.

To view it, open this file in your browser:

```text
cypress/reports/html/index.html
```

Screenshots are embedded directly into the HTML file if a test fails, so you don't need any extra folders to share or inspect the report.
