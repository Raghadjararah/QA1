import { type Locator, type Page } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartBadge = page.locator('[data-test="cart-quantity"], #lblCartCount');
  }

  async open() {
    const navCart = this.page.locator('[data-test="nav-cart"]');
    if (await navCart.count()) {
      await navCart.click();
      return;
    }
    await this.page.goto('/cart');
  }

  async getItemTitles(): Promise<string[]> {
    const titles = this.page.locator('[data-test="product-title"]');
    if (await titles.count()) {
      return titles.allTextContents();
    }
    const fallbackTitles = this.page.locator('tbody tr td');
    return fallbackTitles.allTextContents();
  }

  async removeFirstItem() {
    const removeButton = await this.firstRemoveButton();
    await removeButton.click();
  }

  async isEmpty(): Promise<boolean> {
    const titles = this.page.locator('[data-test="product-title"]');
    if (await titles.count()) {
      return (await titles.count()) === 0;
    }
    const emptyText = this.page.locator('text=/your cart is empty/i');
    return (await emptyText.count()) > 0;
  }

  private async firstRemoveButton(): Promise<Locator> {
    const byTestId = this.page.locator('[data-test="remove-item"]');
    if (await byTestId.count()) {
      return byTestId.first();
    }

    const byText = this.page.getByRole('link', { name: /remove/i });
    if (await byText.count()) {
      return byText.first();
    }

    const byIcon = this.page.locator('a:has(i.fa-trash), a:has(svg[data-icon="trash"])');
    if (await byIcon.count()) {
      return byIcon.first();
    }

    return this.page.locator('a').first();
  }
}
