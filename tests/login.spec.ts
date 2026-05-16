import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { getEnv } from './utils/env';

const email = getEnv('USER_EMAIL');
const password = getEnv('USER_PASSWORD');

test.describe('Login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/auth/login');
  });

  test('logs in with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(email, password);

    await expect(page).toHaveURL(/\/account(\/profile)?/);
  });

  test('rejects invalid password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(email, 'wrong-password');

    await expect(loginPage.passwordError.or(loginPage.alert)).toBeVisible();
  });
});
