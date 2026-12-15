# ERP Playwright Framework

End-to-end and API tests for ERPNext, built with Playwright and TypeScript.

## Setup
1. Run ERPNext locally (frappe_docker, http://localhost:8081)
2. `npm install`
3. Copy `.env.example` to `.env.dev` and fill in the values
4. `npm run test:dev`

## Features
- Login once per role with storageState
- Environment switching with `.env.dev` / `.env.qa`
- API helper and custom fixtures for test data
- Page objects, JSON and Faker test data
- GitHub Actions typecheck on every pull request