import { Page, Locator } from '@playwright/test';

export class DynamicControlsPage {
  readonly page: Page;
  readonly checkbox: Locator;
  readonly inputField: Locator;
  readonly message: Locator;
  readonly loadingIndicator: Locator;

  constructor(page: Page) {
    this.page = page;

    this.checkbox = page.getByRole('checkbox');

    this.inputField = page.getByRole('textbox');

    this.message = page.locator('#message');

    this.loadingIndicator = page.locator('#loading');
  }

  async navigate() {
    await this.page.goto('/dynamic_controls');
  }

  async clickRemoveAddButton() {
    await this.page.getByRole('button', {
      name: /^(Remove|Add)$/,
    }).click();
  }

  async clickEnableDisableButton() {
    await this.page.getByRole('button', {
      name: /^(Enable|Disable)$/,
    }).click();
  }

  async waitForLoadingToFinish() {
    await this.loadingIndicator.waitFor({
      state: 'hidden',
      timeout: 15000,
    });
  }
}