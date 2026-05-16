import { type Locator, type Page } from '@playwright/test';

export class ProductDetailPage {
  readonly page: Page;
  readonly title: Locator;
  readonly addToCartButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.getByRole('heading', { level: 1 });
    this.addToCartButton = page.getByRole('button', { name: /add to cart/i });
  }

  async getTitle(): Promise<string> {
    return (await this.title.innerText()).trim();
  }

  async addToCart() {
    await this.addToCartButton.click();
  }
}
