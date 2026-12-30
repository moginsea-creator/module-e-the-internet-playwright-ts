import { Page, Locator } from '@playwright/test';

export class JavaScriptAlertsPage {
  readonly page: Page;
  readonly jsAlertButton: Locator;
  readonly jsConfirmButton: Locator;
  readonly jsPromptButton: Locator;
  readonly resultText: Locator;

  constructor(page: Page) {
    this.page = page;

    this.jsAlertButton = page.getByRole('button', {
      name: 'Click for JS Alert',
    });

    this.jsConfirmButton = page.getByRole('button', {
      name: 'Click for JS Confirm',
    });

    this.jsPromptButton = page.getByRole('button', {
      name: 'Click for JS Prompt',
    });

    // CSS ID is used because the result container has no accessible role or test ID.
    this.resultText = page.locator('#result');
  }

  async navigate() {
    await this.page.goto('/javascript_alerts');
  }

  async clickJSAlert() {
    await this.jsAlertButton.dispatchEvent('click');
  }

  async clickJSConfirm() {
    await this.jsConfirmButton.dispatchEvent('click');
  }

  async clickJSPrompt() {
    await this.jsPromptButton.dispatchEvent('click');
  }
}