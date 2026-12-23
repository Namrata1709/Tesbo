import { BasePage } from "./base.page";
import { Page } from "@playwright/test";

export class DashboardPage extends BasePage {
  protected readonly path = '/dashboard';

  constructor(page: Page) {
    super(page);
  }

  async currentUrl() {
    return this.page.url();
  }
}
