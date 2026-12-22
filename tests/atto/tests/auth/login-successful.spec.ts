import { test, expect } from "../../fixtures/test.fixture";

// Test case NEW-TC-1 — Successful login with valid credentials

test("User successfully logs in and is redirected to the dashboard", async ({ loginPage }) => {
  // Arrange: Open the login page
  await loginPage.open();

  // Act: Perform login
  await loginPage.signIn('Admin', 'admin123');

  // Assert: Verify that user is redirected to the dashboard URL
  await loginPage.toBeOnDashboard();

  // Assert: Verify the dashboard page is visible and accessible
  await expect(loginPage.getDashboardMenuOption()).toBeVisible();
});
