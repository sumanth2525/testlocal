# Playwright login test for https://localhost:44358/Account/Login

This small project contains a Playwright Test that attempts to log in to a local webapp running at https://localhost:44358.

Setup (PowerShell):

```powershell
cd "c:\Users\suman\OneDrive\Desktop\TestLocal"
npm install
npx playwright install --with-deps
# Copy .env.example -> .env and set TEST_USERNAME and TEST_PASSWORD
# e.g. copy .env.example .env; then edit .env in an editor
npx playwright test
```

Notes and assumptions:
- The test uses `ignoreHTTPSErrors: true` so it will accept self-signed certs (common for localhost).
- The login form selectors are guessed/robust (multiple fallbacks). If your app uses different names/IDs, update `tests/login.spec.js` selectors.
- Credentials are loaded from environment variables `TEST_USERNAME` and `TEST_PASSWORD` (see `.env.example`).

If you want, I can now try to run `npm install` and `npx playwright test` here to validate—do you want me to run the installation and the test now?