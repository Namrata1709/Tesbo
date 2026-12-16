import { test, expect } from "../../fixtures/test.fixture";
import { LoginPage } from "../../pages/login.page";

// Successful Login with Valid Credentials
// Preconditions: User is on the OrangeHRM login page
// Test data: Username: Admin, Password: admin123

test("NEW-TC-1: Successful Login with Valid Credentials", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();

  // Enter Username
  await loginPage.enterUsername("Admin");

  // Enter Password
  await loginPage.enterPassword("admin123");

  // Click Login Button
  await loginPage.submitLogin();

  // Verify navigation to the dashboard
  await expect(page).toHaveURL(new RegExp(".*/dashboard/index.*"));

  // Verify dashboard visibility
  await expect(loginPage.dashboardIsVisible()).toBeTruthy();
});