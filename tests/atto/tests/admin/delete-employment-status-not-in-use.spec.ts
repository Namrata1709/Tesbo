import { test, expect } from '../../fixtures/test.fixture';
import { EmploymentStatusPage } from '../../pages/employment-status.page';
import { LoginPage } from '../../pages/login.page';

test.describe('Admin - Delete Employment Status Not In Use', () => {
  test('DEM-TC-68 — Delete Contract Worker employment status not assigned to any employee', async ({ page }) => {
    // ── Arrange ──────────────────────────────────────────────────────────
    const loginPage = new LoginPage(page);
    const employmentStatusPage = new EmploymentStatusPage(page);

    // Sign in
    await loginPage.open();
    await loginPage.signIn('Admin', 'admin123');

    // Precondition: ensure 'Contract Worker' exists via the authenticated browser session
    // Always attempt to create it; ignore 400 (already exists) responses
    await page.evaluate(async () => {
      await fetch('/web/index.php/api/v2/admin/employment-statuses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ name: 'Contract Worker' }),
      });
    });

    // ── Act ───────────────────────────────────────────────────────────────
    // Step 1: Navigate to Admin > Job > Employment Status
    await employmentStatusPage.open();
    await expect(page).toHaveURL(/admin\/employmentStatus/);

    // Verify Contract Worker is present before deletion (precondition check)
    await expect(employmentStatusPage.contractWorkerCell).toBeVisible();

    // Step 2: Check the checkbox for 'Contract Worker'
    await employmentStatusPage.checkContractWorkerRow();

    // Verify Delete Selected button appeared
    await expect(employmentStatusPage.deleteSelectedButton).toBeVisible();

    // Step 3: Click Delete Selected
    await employmentStatusPage.clickDeleteSelected();

    // Verify confirmation dialog
    await expect(employmentStatusPage.confirmationDialog).toBeVisible();
    await expect(employmentStatusPage.yesDeleteButton).toBeVisible();

    // Step 4: Confirm deletion
    await employmentStatusPage.confirmDelete();

    // ── Assert ────────────────────────────────────────────────────────────
    // Contract Worker is no longer in the list
    await expect(employmentStatusPage.contractWorkerCell).not.toBeVisible();

    // Remaining statuses are still displayed
    await expect(employmentStatusPage.statusListBody).toContainText('Freelance');
    await expect(employmentStatusPage.statusListBody).toContainText('Full-Time Contract');
    await expect(employmentStatusPage.statusListBody).toContainText('Full-Time Permanent');
    await expect(employmentStatusPage.statusListBody).toContainText('Full-Time Probation');
    await expect(employmentStatusPage.statusListBody).toContainText('Part-Time Contract');
    await expect(employmentStatusPage.statusListBody).toContainText('Part-Time Internship');

    // Still on Employment Status page
    await expect(page).toHaveURL(/admin\/employmentStatus/);
  });
});
