import { test, expect } from '@playwright/test';
import { CheckboxesPage } from '../pages/CheckBoxesPage';

test.describe('Checkboxes validation', () => {
  test('Both checkboxes should be checked', async ({ page }) => {
    const checkboxesPage = new CheckboxesPage(page);

    await checkboxesPage.navigate();

    await checkboxesPage.ensureFirstCheckboxChecked();
    await checkboxesPage.ensureSecondCheckboxChecked();

    await expect(checkboxesPage.firstCheckbox).toBeChecked();
    await expect(checkboxesPage.secondCheckbox).toBeChecked();
  });
});