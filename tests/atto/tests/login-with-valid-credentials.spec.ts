import { test, expect } from '../fixtures/test.fixture';
import { LoginPage } from '../pages/login.page';

test('DEM-TC-1: Login with valid credentials', async ({ loginPage }) => {
  // Arrange: Open the login page
  await loginPage.open();

  // Act: Perform login with valid credentials
  await loginPage.signIn('Admin', 'admin123');

  // Assert: Verify user is redirected to the dashboard
  await expect(loginPage.currentUrl()).toContain('/dashboard/index');
});
