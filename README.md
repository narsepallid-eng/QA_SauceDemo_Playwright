# SauceDemo Test Suite

This repository contains Playwright-based UI and API tests used for functional and integration verification of the SauceDemo web application and third-party APIs.

**Contents:**
- `tests/` — Playwright test files (UI and API)
- `pageobject/` — Page Object Model classes used by UI tests
- `playwright.config.js` — Playwright configuration
- `package.json` — npm scripts and dev dependencies

**Quick commands**

- Run the full Playwright test suite:

```bash
npm test
```

- Run only UI tests (single spec):

```bash
npm run test:ui
```

- Run only API tests:

```bash
npm run test:api
```

--------------------------------------------------------------------------------

**Setup instructions**

Prerequisites
- Node.js >= 16
- npm (bundled with Node.js)

Install dependencies and browsers

```bash
npm install
npx playwright install
```

Notes:
- Playwright downloads browser binaries on first install. If you are behind a proxy, follow Playwright's documentation for proxy configuration.

--------------------------------------------------------------------------------

**How to run tests locally**

1. Install dependencies (see above).
2. To run all tests:

```bash
npm test
```

3. To run only the UI spec for Sauce demo:

```bash
npm run test:ui
```

4. To run only the API tests (Restful-Booker):

```bash
npm run test:api
```

5. To run a single test file directly with Playwright use:

```bash
npx playwright test path/to/spec --project=chromium
```

6. View HTML report after a run:

```bash
npx playwright show-report
```

--------------------------------------------------------------------------------

**Framework architecture (high level)**

- Test runner: `@playwright/test` provides fixtures, parallelism, and reporters.
- UI tests use a Page Object Model located in the `pageobject/` folder.
	- Example classes: `LoginPage.js`, `ProductPage.js`, `CartPage.js`, `CheckoutPage.js`, `POManager.js`.
	- `POManager.js` centralizes page object instances per test `page` fixture.
- Tests are under `tests/`. UI-focused files include `tests/SauceApp.spec.js`; API tests live in `tests/restful-booker.spec.js`.
- API tests use Playwright's `request` fixture to call external endpoints without a browser.
- Test configuration and projects are defined in `playwright.config.js`.

Folder overview:

- `pageobject/` — Page object classes encapsulate locators and actions.
- `tests/` — Test specs organized by feature; UI and API are co-located for convenience.
- `playwright-report/` — Generated HTML report after runs (ignored in VCS normally).

--------------------------------------------------------------------------------

**API test strategy**

Target: `https://restful-booker.herokuapp.com/`

Endpoints covered (positive & negative scenarios):
- Authentication: `POST /auth` (valid and invalid credentials)
- Booking - GET: `GET /booking`, `GET /booking/:id` (existing and non-existing ids)
- Booking - CREATE/UPDATE: `POST /booking`, `PUT /booking/:id` (valid, missing fields, auth/unauthorized)
- Booking - DELETE: `DELETE /booking/:id` (with/without proper auth)

Design & patterns:
- Use Playwright `request` fixture to perform HTTP calls directly (no browser required).
- Tests create ephemeral data where needed (e.g., `POST /booking`) and clean up (DELETE) when possible.
- Auth tokens are acquired via `POST /auth` and sent as `Cookie: token=<token>` for authenticated endpoints.
- Negative tests assert realistic API behavior (status codes and error messages). Some endpoints return a `200` with an error payload; tests assert the API's real response.
- Tests avoid hard-coded ids; they create resources and operate on their returned `bookingid`.

--------------------------------------------------------------------------------

**Team onboarding guide**

1. Clone the repo and install dependencies:

```bash
git clone <repo-url>
cd SauceDemo
npm install
npx playwright install
```

2. Run the smoke tests:

```bash
npm run test:api
npm run test:ui
```

3. Writing new UI tests:
- Add a page object under `pageobject/` when interacting with a new page.
- Expose the new page object via `POManager.js` for consistency.
- Add test specs under `tests/` using the `test` and `expect` helpers from `@playwright/test`.

4. Writing new API tests:
- Place new API specs in `tests/` and use the `request` fixture.
- Use helper functions to create and tear down test data, and assert status codes and payloads.

5. Linting & formatting:
- Follow repository style and use consistent naming for tests and page objects.

6. CI integration suggestions:
- Add a pipeline job that runs `npm ci` then `npx playwright install --with-deps` and `npm test`.
- Use `playwright show-report` to publish HTML test reports as job artifacts.

--------------------------------------------------------------------------------

**Troubleshooting**

- If Playwright can't download browsers, check network/proxy settings.
- If tests start failing intermittently, run the failing spec locally with `--headed --debug` for reproduction:

```bash
npx playwright test path/to/spec --headed --debug
```

--------------------------------------------------------------------------------

If you'd like, I can also:
- Add a `test:ci` script tuned for CI (headless, single worker).
- Split UI and API tests into separate directories for clearer separation.
- Add GitHub Actions workflow for automated runs.

Happy to implement any of those next.

