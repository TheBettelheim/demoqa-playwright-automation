import { test, expect } from '@playwright/test';
import { TextBoxPage } from '../src/pages/TextBoxPage';
import { textBoxUser } from '../src/fixtures/testData';

test.describe('Text Box', () => {
  test('should submit form and display entered data in output', async ({ page }) => {
    const textBoxPage = new TextBoxPage(page);

    await textBoxPage.open();
    await textBoxPage.fillForm(textBoxUser);
    await textBoxPage.submit();

    await expect(textBoxPage.outputBox).toBeVisible();
    await expect(textBoxPage.outputBox).toContainText(`Name:${textBoxUser.fullName}`);
    await expect(textBoxPage.outputBox).toContainText(`Email:${textBoxUser.email}`);
    await expect(textBoxPage.outputBox).toContainText(`Current Address :${textBoxUser.currentAddress}`);
    await expect(textBoxPage.outputBox).toContainText(`Permananet Address :${textBoxUser.permanentAddress}`);
  });

  test('should reject invalid email format', async ({ page }) => {
    const textBoxPage = new TextBoxPage(page);

    await textBoxPage.open();
    await textBoxPage.emailInput.fill('not-an-email');
    await textBoxPage.submit();

    await expect(textBoxPage.emailInput).toHaveClass(/field-error/);
    await expect(textBoxPage.outputBox).toBeHidden();
  });
});