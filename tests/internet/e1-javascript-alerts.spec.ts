import { test, expect } from '@playwright/test';
import { JavaScriptAlertsPage } from '../../pages/JavaScriptAlertsPage';

test.describe('E1 - JavaScript Alerts', () => {

  test('E1.1 - Handle JavaScript Alert', async ({ page }) => {
    const alertsPage = new JavaScriptAlertsPage(page);

    await alertsPage.navigate();

    page.once('dialog', async (dialog) => {
      expect(dialog.type()).toBe('alert');
      expect(dialog.message()).toBe('I am a JS Alert');
      await dialog.accept();
    });

    await alertsPage.clickJSAlert();

    await expect(alertsPage.resultText).toHaveText(
      'You successfully clicked an alert'
    );
  });


  test('E1.2 - Accept JavaScript Confirm', async ({ page }) => {
    const alertsPage = new JavaScriptAlertsPage(page);

    await alertsPage.navigate();

    page.once('dialog', async (dialog) => {
      expect(dialog.type()).toBe('confirm');
      expect(dialog.message()).toBe('I am a JS Confirm');
      await dialog.accept();
    });

    await alertsPage.clickJSConfirm();

    await expect(alertsPage.resultText).toHaveText(
      'You clicked: Ok'
    );
  });


  test('E1.3 - Dismiss JavaScript Confirm', async ({ page }) => {
    const alertsPage = new JavaScriptAlertsPage(page);

    await alertsPage.navigate();

    page.once('dialog', async (dialog) => {
      expect(dialog.type()).toBe('confirm');
      expect(dialog.message()).toBe('I am a JS Confirm');
      await dialog.dismiss();
    });

    await alertsPage.clickJSConfirm();

    await expect(alertsPage.resultText).toHaveText(
      'You clicked: Cancel'
    );
  });


  test('E1.4 - Handle JavaScript Prompt', async ({ page }) => {
    const alertsPage = new JavaScriptAlertsPage(page);

    await alertsPage.navigate();

    page.once('dialog', async (dialog) => {
      expect(dialog.type()).toBe('prompt');
      expect(dialog.message()).toBe('I am a JS prompt');
      await dialog.accept('Hello Playwright');
    });

    await alertsPage.clickJSPrompt();

    await expect(alertsPage.resultText).toHaveText(
      'You entered: Hello Playwright'
    );
  });

});
//npx playwright test tests/internet/e1-javascript-alerts.spec.ts --project=chromium