import { test, expect } from '../../fixtures/test.fixture';


test('DEM-TC-11: Successful Login with Valid Credentials', async ({ loginPage, page }) => {
  await loginPage.open();
  await loginPage.signIn('Admin', 'admin123');

  await expect(page).toHaveURL(/\/dashboard\//);
});
