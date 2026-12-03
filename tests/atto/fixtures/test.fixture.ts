import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { EmploymentStatusPage } from '../pages/employment-status.page';

/**
 * The single entry point every spec imports. Register page objects here as you create them, so
 * a spec receives ready-made objects instead of constructing them:
 *
 *   import { test, expect } from "./test.fixture";
 *   test("...", async ({ loginPage }) => { await loginPage.open(); });
 */
export interface Fixtures {
  loginPage: LoginPage;
  employmentStatusPage: EmploymentStatusPage;
}

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  employmentStatusPage: async ({ page }, use) => {
    await use(new EmploymentStatusPage(page));
  },
});

export { expect };
