import { test, expect } from '../../fixtures/test.fixture';

test.describe('TES-TC-1 — Successful login with valid Admin credentials navigates to Dashboard', () => {
  test('should redirect to Dashboard and show navigation after Admin login', async ({ loginPage, page }) => {
    // Arrange
    await loginPage.open();

    // Act
    await loginPage.signIn('Admin', 'admin123');

    // Assert
    await expect(page).toHaveURL(/\/web\/index\.php\/dashboard\/index/);
    await expect(loginPage.sidepanel).toBeVisible();
    await expect(loginPage.topbarMenu).toBeVisible();
    await expect(loginPage.dashboardMenuItem).toBeVisible();
  });
});
