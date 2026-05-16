import { test, expect } from '@playwright/test';
import { ProductListPage } from './pages/ProductListPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { STORAGE_STATE_PATH } from './utils/paths';

test.describe('Remove from cart', () => {
  test.use({ storageState: STORAGE_STATE_PATH });

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('removes a product from the cart', async ({ page }) => {
    const productList = new ProductListPage(page);
    await productList.openFirstProduct();

    const productDetail = new ProductDetailPage(page);
    await productDetail.addToCart();

    const cartPage = new CartPage(page);
    await cartPage.open();

    await cartPage.removeFirstItem();

    const emptyMessage = page.getByText(/your cart is empty/i);
    if (await emptyMessage.count()) {
      await expect(emptyMessage).toBeVisible();
    } else {
      await expect(page.locator('[data-test="product-title"]')).toHaveCount(0);
    }
  });
});
