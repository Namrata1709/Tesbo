import { test, expect } from "../../fixtures/test.fixture";
import { LoginPage } from "../../pages/login.page";

test("Valid Login with Correct Credentials", async ({ loginPage }) => {
  await loginPage.open();
  await loginPage.signIn('Admin', 'admin123');
  const currentUrl = await loginPage.currentUrl();
  await expect(currentUrl).toMatch(/\/web\/index\.php\/dashboard\/index/);
});
