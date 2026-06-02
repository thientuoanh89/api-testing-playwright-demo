# API Testing with Playwright Demo

Portfolio-ready API automation demo using Playwright request testing, environment config, positive cases, negative cases, and HTML reports.

## Demo API

Target: https://dummyjson.com

DummyJSON is a public fake REST API with auth, products, carts, users, and posts endpoints.

## Covered Scenarios

- Login with valid credentials
- Reject login with invalid credentials
- Get current authenticated user
- Search products
- Get product details by ID
- Create product-style payload and validate response contract
- Validate negative cases for invalid resources

## Tech Stack

- Playwright API testing
- TypeScript
- Environment-based config
- HTML report
- GitHub Actions

## Install

```bash
npm install
```

## Run Tests

```bash
npm test
```

Open report:

```bash
npm run report
```

## Environment Variables

Defaults are already configured for the public demo API. You can override them:

```bash
API_BASE_URL=https://dummyjson.com
API_USERNAME=emilys
API_PASSWORD=emilyspass
```

## CI/CD

GitHub Actions runs API tests on push, pull request, and manual dispatch. The workflow uploads the Playwright HTML report.

## Portfolio Notes

This project demonstrates API test design, authentication handling, response validation, negative testing, and report generation.
