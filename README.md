# Playwright Test Framework

This project contains Playwright + TypeScript tests for Practice Software Testing.

## Setup

1. Install dependencies:

   npm install

2. Create a .env file (copy from .env.example) and set credentials:

   BASE_URL=https://practicesoftwaretesting.com
   USER_EMAIL=customer@practicesoftwaretesting.com
   USER_PASSWORD=welcome01

## Run tests

- Run all tests:
  npm test

- Run in UI mode:
  npm run test:ui

- Run Chromium only:
  npm run test:chromium

- Run Firefox only:
  npm run test:firefox

- Open HTML report:
  npm run test:report
