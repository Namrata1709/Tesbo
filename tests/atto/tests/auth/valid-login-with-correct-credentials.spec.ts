import { test, expect } from "../../fixtures/test.fixture";
import { DashboardPage } from "../../pages/dashboard.page";


test("Valid Login with Correct Credentials", async ({ loginPage, page }) => {
  // Arrange: Open the login page
  await loginPage.open();

  // Assert: User is on the OrangeHRM login page
  await expect(page).toHaveURL(/auth\/login/);

  // Act: Enter valid credentials and submit
  await loginPage.signIn("Admin", "admin123");

  // Page Object: Dashboard
  const dashboardPage = new DashboardPage(page);

  // Assert: User is navigated to the dashboard
  await expect(page).toHaveURL(/dashboard\/index/);

  // Assert: The Dashboard link is visible
  await expect(dashboardPage.isDashboardLinkVisible()).toBeVisible();
});
