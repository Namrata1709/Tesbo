import { test, expect } from "../../fixtures/test.fixture";
import { DashboardPage } from "../../pages/dashboard.page";


test('TES-TC-1 — Successful Login with Valid Credentials', async ({ loginPage, page }) => {
  // Navigate to login page
  await loginPage.open();

  // Assert the user is on the login page
  await expect(await loginPage.currentUrl()).toContain('auth/login');
  
  // Perform login
  await loginPage.signIn('Admin', 'admin123');

  // Instantiate DashboardPage
  const dashboardPage = new DashboardPage(page);

  // Assert the user is navigated to the dashboard
  await expect(await dashboardPage.currentUrl()).toContain('dashboard');
});
