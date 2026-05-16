import { type Locator, type Page } from '@playwright/test';

export class ProductListPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('/');
  }

  async selectSort(value: string) {
    const sortByTestId = this.page.locator('[data-test="sort"]');
    if (await sortByTestId.count()) {
      await sortByTestId.selectOption(value);
      return;
    }
    await this.page.getByRole('combobox', { name: /sort/i }).selectOption(value);
  }

  async openFirstProduct(): Promise<string> {
    const nameLocator = this.productNameLocator();
    if (await nameLocator.count()) {
      const name = (await nameLocator.first().innerText()).trim();
      await nameLocator.first().click();
      return name;
    }

    const link = this.page.locator('a:has(h5)').first();
    const name = (await link.locator('h5').innerText()).trim();
    await link.click();
    return name;
  }

  async getVisibleProductNames(limit = 6): Promise<string[]> {
    let nameLocator = this.productNameLocator();
    if ((await nameLocator.count()) === 0) {
      nameLocator = this.page.locator('a:has(h5) h5');
    }

    const count = Math.min(limit, await nameLocator.count());
    const names: string[] = [];
    for (let i = 0; i < count; i += 1) {
      names.push((await nameLocator.nth(i).innerText()).trim());
    }
    return names;
  }

  async getVisibleProductPrices(limit = 6): Promise<number[]> {
    const priceLocator = await this.productPriceLocator();
    const count = Math.min(limit, await priceLocator.count());
    const prices: number[] = [];
    for (let i = 0; i < count; i += 1) {
      const raw = (await priceLocator.nth(i).innerText()).trim();
      prices.push(parsePrice(raw));
    }
    return prices;
  }

  private productNameLocator(): Locator {
    return this.page.locator('[data-test="product-name"]');
  }

  private async productPriceLocator(): Promise<Locator> {
    const byTestId = this.page.locator('[data-test="product-price"], [data-test="product-discount-price"]');
    if (await byTestId.count()) {
      return byTestId;
    }
    return this.page.locator('a:has(h5) >> text=/\$\d/');
  }
}

function parsePrice(text: string): number {
  const cleaned = text.replace(/[^0-9.]/g, '');
  return Number.parseFloat(cleaned);
}
