import { test, expect } from "../../fixtures/test.fixture";
import { LoginPage } from "../../pages/login.page";

test("NEW-TC-1: Successful login with valid credentials", async ({ loginPage }) => {

  // Arrange: Navigate to the login page
  await loginPage.open();

  // Verify the user is on the login page
  await expect(loginPage.currentUrl()).resolves.toContain("/web/index.php/auth/login");

  // Act: Sign in with valid credentials
  await loginPage.signIn("Admin", "admin123");

  // Assert: Verify user navigated to the dashboard
  await expect(loginPage.currentUrl()).resolves.toContain("/dashboard/index");
});
