import { test, expect } from '@playwright/test';
import { IFramePage } from '../../pages/IFramePage';

test.describe('E2 - iFrames', () => {

  test('E2.1 - Verify iframe editor is visible', async ({ page }) => {
    const iframePage = new IFramePage(page);

    await iframePage.navigate();

    await expect(iframePage.editor).toBeVisible();
  });


  test('E2.2 - Verify default text inside iframe', async ({ page }) => {
    const iframePage = new IFramePage(page);

    await iframePage.navigate();

    await expect(iframePage.editor).toHaveText('Your content goes here.');
  });


  test('E2.3 - Clear existing text and enter new text', async ({ page }) => {
    const iframePage = new IFramePage(page);

    await iframePage.navigate();

    await iframePage.clearEditor();

    await iframePage.enterText('Hello Playwright TypeScript');
  });


  test('E2.4 - Verify updated text inside iframe', async ({ page }) => {
    const iframePage = new IFramePage(page);

    await iframePage.navigate();

    await iframePage.clearEditor();

    await iframePage.enterText('Hello Playwright TypeScript');

    await expect(iframePage.editor).toHaveText(
      'Hello Playwright TypeScript'
    );
  });

});
//npx playwright test tests/internet/e2-iframe.spec.ts --project=chromium