import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class LoginPage extends BasePage {
  readonly path = '/web/index.php/auth/login';

  private readonly usernameInput = this.page.getByPlaceholder('Username');
  private readonly passwordInput = this.page.getByPlaceholder('Password');
  private readonly loginButton = this.page.getByRole('button', { name: 'Login' });

  constructor(page: Page) {
    super(page);

    this.dashboardMenuOption = page.locator('aside.oxd-sidepanel > nav.oxd-navbar-nav > div.oxd-sidepanel-body:nth-of-type(2) > ul.oxd-main-menu > li.oxd-main-menu-item-wrapper:nth-of-type(8)');
  }

  async signIn(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    await this.page.waitForURL(/dashboard/);
  }

  private readonly dashboardMenuOption: Locator;

  async open(): Promise<void> {
    await this.page.goto(this.path);
  }

  async toBeOnDashboard(): Promise<void> {
    await expect(this.page).toHaveURL(/\/dashboard\/index/);
  }

  getDashboardMenuOption(): Locator {
    return this.dashboardMenuOption;
  }
}
