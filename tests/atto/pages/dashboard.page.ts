import { BasePage } from "./base.page";
import { Page, Locator } from "@playwright/test";

export class DashboardPage extends BasePage {
  protected readonly path = '/dashboard/index';

  private readonly dashboardLink: Locator;

  constructor(page: Page) {
    super(page);
    this.dashboardLink = page.locator('aside.oxd-sidepanel > nav.oxd-navbar-nav > div.oxd-sidepanel-body:nth-of-type(2) > ul.oxd-main-menu > li.oxd-main-menu-item-wrapper:nth-of-type(8)');
  }

  isDashboardLinkVisible(): Locator {
    return this.dashboardLink;
  }
}
