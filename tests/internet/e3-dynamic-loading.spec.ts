import { test, expect } from '@playwright/test';
import { DynamicLoadingPage } from '../../pages/DynamicLoadingPage';

test.describe('E3 - Dynamic Loading', () => {

  test('E3.1 - Verify element hidden until loaded', async ({ page }) => {

    const dynamicPage = new DynamicLoadingPage(page);

    await dynamicPage.navigate();

    await dynamicPage.openExample1();

    await expect(dynamicPage.finishText).toBeHidden();

    await dynamicPage.clickStart();

    await dynamicPage.waitForLoadingToFinish();

    await expect(dynamicPage.finishText).toBeVisible();

    await expect(dynamicPage.finishText).toHaveText('Hello World!');
  });


  test('E3.2 - Verify element rendered after loading', async ({ page }) => {

    const dynamicPage = new DynamicLoadingPage(page);

    await dynamicPage.navigate();

    await dynamicPage.openExample2();

    await expect(dynamicPage.finishText).toBeHidden();

    await dynamicPage.clickStart();

    await dynamicPage.waitForLoadingToFinish();

    await expect(dynamicPage.finishText).toBeVisible();

    await expect(dynamicPage.finishText).toHaveText('Hello World!');
  });

});
//npx playwright test tests/internet/e3-dynamic-loading.spec.ts --project=chromium