import { test, expect } from '@playwright/test';
import { DynamicControlsPage } from '../../pages/DynamicControlsPage';

test.describe('E4 - Dynamic Controls', () => {

  test('E4.1 - Remove existing checkbox', async ({ page }) => {

    const controlsPage = new DynamicControlsPage(page);

    await controlsPage.navigate();

    await expect(controlsPage.checkbox).toBeVisible();

    await controlsPage.clickRemoveAddButton();

    await controlsPage.waitForLoadingToFinish();

    await expect(controlsPage.checkbox).toHaveCount(0);

    await expect(controlsPage.message).toHaveText("It's gone!");
  });


  test('E4.2 - Add checkbox again', async ({ page }) => {

    const controlsPage = new DynamicControlsPage(page);

    await controlsPage.navigate();

    await controlsPage.clickRemoveAddButton();

    await controlsPage.waitForLoadingToFinish();

    await expect(controlsPage.checkbox).toHaveCount(0);

    await controlsPage.clickRemoveAddButton();

    await controlsPage.waitForLoadingToFinish();

    await expect(controlsPage.checkbox).toBeVisible();

    await expect(controlsPage.message).toHaveText("It's back!");
  });


  test('E4.3 - Enable disabled input field', async ({ page }) => {

    const controlsPage = new DynamicControlsPage(page);

    await controlsPage.navigate();

    await expect(controlsPage.inputField).toBeDisabled();

    await controlsPage.clickEnableDisableButton();

    await controlsPage.waitForLoadingToFinish();

    await expect(controlsPage.inputField).toBeEnabled();

    await expect(controlsPage.message).toHaveText("It's enabled!");
  });


  test('E4.4 - Disable enabled input field', async ({ page }) => {

    const controlsPage = new DynamicControlsPage(page);

    await controlsPage.navigate();

    await controlsPage.clickEnableDisableButton();

    await controlsPage.waitForLoadingToFinish();

    await expect(controlsPage.inputField).toBeEnabled();

    await controlsPage.clickEnableDisableButton();

    await controlsPage.waitForLoadingToFinish();

    await expect(controlsPage.inputField).toBeDisabled();

    await expect(controlsPage.message).toHaveText("It's disabled!");
  });

});
//npx playwright test tests/internet/e4-dynamic-controls.spec.ts --project=chromium