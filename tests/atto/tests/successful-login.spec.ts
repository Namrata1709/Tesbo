import { test, expect } from "../fixtures/test.fixture";
import { DashboardPage } from "../pages/dashboard.page";


test("TES-TC-1 — Successful Login with Valid Credentials", async ({ loginPage, page }) => {
  // Arrange: Open login page
  await loginPage.open();

  // Act: Perform login with valid credentials
  await loginPage.signIn('Admin', 'admin123');

  // Assert: Verify the URL indicates the user is on the dashboard
  const dashboardPage = new DashboardPage(page);
  await expect(page).toHaveURL(new RegExp('.*dashboard.*'));

  // Assert: Verify the Dashboard link is visible
  await expect(dashboardPage.dashboardLink).toBeVisible();
});
