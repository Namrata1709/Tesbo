import { test, expect } from "../../fixtures/test.fixture";
import { LoginPage } from "../../pages/login.page";

// Test case NEW-TC-1: Successful login with valid credentials

test("User successfully logs in and is navigated to the dashboard page", async ({ loginPage }) => {
  await loginPage.open();

  // Verify that the user is on the login page
  await expect(loginPage.getCurrentUrl()).resolves.toContain("auth/login");

  // Sign in using valid credentials
  await loginPage.signIn("Admin", "admin123");

  // Verify that the user is navigated to the dashboard page
  await expect(loginPage.getCurrentUrl()).resolves.toContain("dashboard");
});
