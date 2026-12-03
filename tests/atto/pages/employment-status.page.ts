import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';

export class EmploymentStatusPage extends BasePage {
  readonly path = '/web/index.php/admin/employmentStatus';

  // ── Navigation locators ─────────────────────────────────────────────
  private readonly adminMenuLink = this.page.getByRole('link', { name: 'Admin' });
  private readonly jobMenuTab = this.page.locator(
    'header.oxd-topbar > div.oxd-topbar-body:nth-of-type(2) > nav.oxd-topbar-body-nav > ul > li.oxd-topbar-body-nav-tab:nth-of-type(2)'
  );
  private readonly employmentStatusMenuItem = this.page.getByRole('menuitem', { name: 'Employment Status' });

  // ── List locators ───────────────────────────────────────────────────
  readonly contractWorkerCell: Locator = this.page.getByRole('cell', { name: 'Contract Worker' });

  private readonly contractWorkerRowCheckbox: Locator = this.page.locator(
    'div.oxd-table > div.oxd-table-body:nth-of-type(2) > div.oxd-table-card:nth-of-type(1) > div.oxd-table-row.oxd-table-row--with-border > div.oxd-table-cell.oxd-padding-cell:nth-of-type(1)'
  );

  readonly deleteSelectedButton: Locator = this.page.getByRole('button', { name: 'Delete Selected' });

  // ── Dialog locators ─────────────────────────────────────────────────
  readonly confirmationDialog: Locator = this.page.locator(
    '#app > div.oxd-overlay.oxd-overlay--flex:nth-of-type(3)'
  );
  readonly yesDeleteButton: Locator = this.page.getByRole('button', { name: 'Yes, Delete' });

  // ── Status list body ────────────────────────────────────────────────
  readonly statusListBody: Locator = this.page.locator(
    'div.orangehrm-background-container > div.orangehrm-paper-container > div.orangehrm-container:nth-of-type(3) > div.oxd-table > div.oxd-table-body:nth-of-type(2)'
  );

  constructor(page: Page) {
    super(page);
  }

  /** Navigate directly to the Employment Status page. */
  async open(): Promise<void> {
    await this.page.goto(this.path);
    await this.page.waitForURL(/admin\/employmentStatus/);
  }

  /** Navigate via the top-nav menu: Admin > Job > Employment Status. */
  async navigateViaMenu(): Promise<void> {
    await this.adminMenuLink.click();
    await this.jobMenuTab.click();
    await this.employmentStatusMenuItem.click();
    await this.page.waitForURL(/admin\/employmentStatus/);
  }

  /** Click the checkbox cell for the Contract Worker row. */
  async checkContractWorkerRow(): Promise<void> {
    await this.contractWorkerRowCheckbox.click();
  }

  /** Click the 'Delete Selected' button. */
  async clickDeleteSelected(): Promise<void> {
    await this.deleteSelectedButton.click();
  }

  /** Confirm deletion in the dialog by clicking 'Yes, Delete'. */
  async confirmDelete(): Promise<void> {
    await this.yesDeleteButton.click();
    // Wait for dialog to disappear
    await this.confirmationDialog.waitFor({ state: 'hidden' });
  }
}
