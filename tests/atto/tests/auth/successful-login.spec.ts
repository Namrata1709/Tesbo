import { test, expect } from "../../fixtures/test.fixture";


test.describe('Successful login with valid credentials', () => {
  test('NEW-TC-1: User successfully logs in and is redirected to the dashboard', async ({ loginPage }) => {
    // Arrange: Open the login page
    await loginPage.open();

    // Act: Perform login with valid credentials
    await loginPage.signIn('Admin', 'admin123');

    // Assert: Verify redirection to the dashboard
    await expect(await loginPage.currentUrl()).toMatch(/.*dashboard.*/);
  });
});
