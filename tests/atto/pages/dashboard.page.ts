import { BasePage } from "./base.page";
import { Locator, Page } from "@playwright/test";

export class DashboardPage extends BasePage {
  protected readonly path = '/dashboard';

  constructor(page: Page) {
    super(page);
  }

  public get dashboardLink(): Locator {
    return this.page.getByRole('link', { name: 'Dashboard' });
  }
}