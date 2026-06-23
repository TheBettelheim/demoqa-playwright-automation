import { test, expect } from '@playwright/test';
import { CheckBoxPage } from '../src/pages/CheckBoxPage';
import { checkboxLabels } from '../src/fixtures/testData';

test.describe('Check Box', () => {
  test('should select nested checkboxes and show result', async ({ page }) => {
    const checkBoxPage = new CheckBoxPage(page);

    await checkBoxPage.open();
    await checkBoxPage.expandTreeItem('Home');
    await checkBoxPage.expandTreeItem(checkboxLabels.downloads);
    await checkBoxPage.selectCheckboxes([
      checkboxLabels.wordFile,
      checkboxLabels.excelFile,
    ]);

    await expect(checkBoxPage.resultBox).toBeVisible();
    await expect(checkBoxPage.resultBox).toContainText('wordFile');
    await expect(checkBoxPage.resultBox).toContainText('excelFile');
    await expect(checkBoxPage.resultBox).toContainText('downloads');
  });

  test('should select parent checkbox Home', async ({ page }) => {
    const checkBoxPage = new CheckBoxPage(page);

    await checkBoxPage.open();
    await checkBoxPage.selectTreeItem('Home');

    await expect(checkBoxPage.resultBox).toBeVisible();
    await expect(checkBoxPage.resultBox).toContainText('home');
  });
});