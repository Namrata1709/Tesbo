import { test, expect } from "../../fixtures/test.fixture";
import { LoginPage } from "../../pages/login.page";

// Test case: DEM-TC-1 — Successful login with valid credentials
// Description: User successfully logs in and is redirected to the dashboard page.
test("DEM-TC-1: Successful login with valid credentials", async ({ loginPage }) => {
  await loginPage.open();

  // Act: Perform the login
  await loginPage.signIn("Admin", "admin123");

  // Assert: Verify user is redirected to the dashboard
  await expect(loginPage.currentUrl()).resolves.toContain("/dashboard/index");
});
