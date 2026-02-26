# WDIO Boilerplate

A WebDriverIO boilerplate for browser automation testing, built with TypeScript and the Page Object Model pattern. Uses [Sauce Demo](https://www.saucedemo.com) as the target application.

## Tech Stack

- **[WebDriverIO v9](https://webdriver.io/)** - Browser automation framework
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe test authoring
- **[Mocha](https://mochajs.org/)** - BDD test runner
- **[ESLint](https://eslint.org/) + [Prettier](https://prettier.io/)** - Linting and formatting

## Project Structure

```
├── config/
│   ├── wdio.shared.conf.ts      # Shared WDIO configuration
│   └── wdio.browser.conf.ts     # Chrome-specific configuration
├── constants/
│   ├── ARGS.ts                  # CLI argument keys
│   └── ENVIRONMENTS.ts          # Environment URLs
├── tests/
│   ├── helpers/
│   │   └── HelperFunctions.ts   # URL builder, utilities
│   ├── screenobjects/
│   │   ├── BasePage.ts          # Base page with common actions
│   │   ├── LoginPage.ts         # Login page object
│   │   └── InventoryPage.ts     # Inventory page object
│   └── specs/
│       └── login/
│           └── web.login.test.ts
├── utils/
│   └── envLoader.ts             # Environment variable helpers
├── .env.example                 # Environment template
└── package.json
```

## Prerequisites

- **Node.js** >= 18
- **npm** >= 9
- **Google Chrome** installed locally

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   ```bash
   cp .env.example .env
   ```

   The defaults in `.env.example` point to the Sauce Demo app with valid test credentials.

3. **Run tests** (headless)

   ```bash
   npm run wdio
   ```

4. **Run tests** (headed — opens the browser window)

   ```bash
   npm run wdio-headed
   ```

## Available Scripts

| Script           | Description                              |
| ---------------- | ---------------------------------------- |
| `npm run wdio`   | Run all tests in headless Chrome         |
| `npm run wdio-headed` | Run all tests with a visible browser |
| `npm run lint`   | Check code for linting errors            |
| `npm run lint:fix` | Auto-fix linting errors                |
| `npm run format` | Format all TypeScript files with Prettier |

## Configuration

### Environment Variables

Defined in `.env` (see `.env.example` for reference):

| Variable            | Description                        | Default                         |
| ------------------- | ---------------------------------- | ------------------------------- |
| `BASE_URL`          | Application URL                    | `https://www.saucedemo.com`     |
| `STANDARD_USER`     | Test username                      | `standard_user`                 |
| `STANDARD_PASSWORD` | Test password                      | `secret_sauce`                  |
| `LOCKED_USER`       | Locked-out test username           | `locked_out_user`               |
| `HEADLESS`          | Run Chrome in headless mode        | `true`                          |

### Test Suites

Suites are configured in `config/wdio.browser.conf.ts`. Run a specific suite with:

```bash
npx wdio run config/wdio.browser.conf.ts --suite login
```

## Writing Tests

Tests follow the **Page Object Model**. Each page extends `BasePage`, which provides common actions like `click`, `setValue`, `getText`, and `waitForDisplayed`.

**Adding a new page object:**

```typescript
import { $ } from '@wdio/globals';
import BasePage from './BasePage.js';

class CheckoutPage extends BasePage {
    get checkoutButton() {
        return $('[data-test="checkout"]');
    }

    async startCheckout(): Promise<void> {
        await this.click(await this.checkoutButton);
    }
}

export default new CheckoutPage();
```

**Adding a new test:**

```typescript
import CheckoutPage from '../../screenobjects/CheckoutPage.js';

describe('Checkout', () => {
    it('should start checkout process', async () => {
        await CheckoutPage.startCheckout();
        // assertions...
    });
});
```

Place test files under `tests/specs/` with the naming pattern `web.*.test.ts` to be picked up automatically.
