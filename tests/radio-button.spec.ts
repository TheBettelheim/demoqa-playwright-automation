import { test, expect } from '@playwright/test';
import { RadioButtonPage } from '../src/pages/RadioButtonPage';

test.describe('Radio Button', () => {
  test('should select Yes and display confirmation', async ({ page }) => {
    const radioButtonPage = new RadioButtonPage(page);

    await radioButtonPage.open();
    await radioButtonPage.selectYes();

    await expect(radioButtonPage.resultText).toBeVisible();
    await expect(radioButtonPage.resultText).toHaveText('Yes');
  });

  test('should select Impressive and display confirmation', async ({ page }) => {
    const radioButtonPage = new RadioButtonPage(page);

    await radioButtonPage.open();
    await radioButtonPage.selectImpressive();

    await expect(radioButtonPage.resultText).toBeVisible();
    await expect(radioButtonPage.resultText).toHaveText('Impressive');
  });

  test('should keep No radio disabled', async ({ page }) => {
    const radioButtonPage = new RadioButtonPage(page);

    await radioButtonPage.open();

    await expect(radioButtonPage.noRadio).toHaveClass(/disabled/);
  });
});