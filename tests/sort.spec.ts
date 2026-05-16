import { test, expect } from '@playwright/test';
import { ProductListPage } from './pages/ProductListPage';

test.describe('Sort', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('sorts products by name A-Z', async ({ page }) => {
    const productList = new ProductListPage(page);

    await productList.selectSort('name,asc');

    const names = await productList.getVisibleProductNames();
    const sorted = [...names].sort((a, b) => a.localeCompare(b));
    expect(names).toEqual(sorted);
  });

  test('sorts products by price high to low', async ({ page }) => {
    const productList = new ProductListPage(page);

    await productList.selectSort('price,desc');

    const prices = await productList.getVisibleProductPrices();
    const sorted = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(sorted);
  });
});
