import { test, expect } from '@playwright/test';
import { ButtonsPage } from '../src/pages/ButtonsPage';

test.describe('Buttons', () => {
  test('should handle double click action', async ({ page }) => {
    const buttonsPage = new ButtonsPage(page);

    await buttonsPage.open();
    await buttonsPage.doubleClick();

    await expect(page.locator('#doubleClickMessage')).toHaveText('You have done a double click');
  });

  test('should handle right click action', async ({ page }) => {
    const buttonsPage = new ButtonsPage(page);

    await buttonsPage.open();
    await buttonsPage.rightClick();

    await expect(page.locator('#rightClickMessage')).toHaveText('You have done a right click');
  });

  test('should handle single click action', async ({ page }) => {
    const buttonsPage = new ButtonsPage(page);

    await buttonsPage.open();
    await buttonsPage.singleClick();

    await expect(page.locator('#dynamicClickMessage')).toHaveText('You have done a dynamic click');
  });
});