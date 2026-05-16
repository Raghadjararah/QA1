import { test, expect } from '@playwright/test';
import { ProductListPage } from './pages/ProductListPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { STORAGE_STATE_PATH } from './utils/paths';

test.describe('Add to cart', () => {
  test.use({ storageState: STORAGE_STATE_PATH });

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('adds a product to the cart', async ({ page }) => {
    const productList = new ProductListPage(page);
    await productList.openFirstProduct();

    const productDetail = new ProductDetailPage(page);
    const productName = await productDetail.getTitle();
    await productDetail.addToCart();

    const cartPage = new CartPage(page);
    await expect(cartPage.cartBadge).toBeVisible();

    await cartPage.open();
    await expect(page.locator('[data-test="product-title"]', { hasText: productName })).toBeVisible();
  });
});
