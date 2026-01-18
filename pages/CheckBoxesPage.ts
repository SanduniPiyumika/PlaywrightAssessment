import { Page, Locator } from '@playwright/test';

export class CheckboxesPage {
  readonly page: Page;
  readonly firstCheckbox: Locator;
  readonly secondCheckbox: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstCheckbox = page.locator('input[type="checkbox"]').nth(0);
    this.secondCheckbox = page.locator('input[type="checkbox"]').nth(1);
  }

  async navigate(): Promise<void> {
    await this.page.goto('https://the-internet.herokuapp.com/checkboxes');
  }

  async ensureFirstCheckboxChecked(): Promise<void> {
    if (!(await this.firstCheckbox.isChecked())) {
      await this.firstCheckbox.check();
    }
  }

  async ensureSecondCheckboxChecked(): Promise<void> {
    if (!(await this.secondCheckbox.isChecked())) {
      await this.secondCheckbox.check();
    }
  }

  async areBothChecked(): Promise<boolean> {
    const first = await this.firstCheckbox.isChecked();
    const second = await this.secondCheckbox.isChecked();
    return first && second;
  }
}