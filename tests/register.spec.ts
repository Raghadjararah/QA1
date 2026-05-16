import { test, expect } from '@playwright/test';
import { RegisterPage, type RegisterForm } from './pages/RegisterPage';
import { strongPassword, uniqueEmail } from './utils/random';

const baseForm: RegisterForm = {
  firstName: 'Test',
  lastName: 'Student',
  dob: '1998-01-01',
  country: 'Germany',
  postalCode: '10115',
  houseNumber: '10',
  street: 'Main Street',
  city: 'Berlin',
  state: 'Berlin',
  phone: '1234567890',
  email: 'placeholder@example.com',
  password: 'ValidPass01!'
};

test.describe('Register', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/auth/register');
  });

  test('registers a new user', async ({ page }) => {
    const registerPage = new RegisterPage(page);

    const formData = { ...baseForm, email: uniqueEmail('pst'), password: strongPassword() };
    await registerPage.fillForm(formData);
    await registerPage.submit();

    const loginForm = page.locator('[data-test="login-form"]');
    await page.waitForLoadState('domcontentloaded');

    const redirected = await page
      .waitForURL(/\/auth\/login/, { timeout: 10000 })
      .then(() => true)
      .catch(() => false);

    if (redirected) {
      return;
    }

    const loginVisible = await loginForm
      .waitFor({ state: 'visible', timeout: 5000 })
      .then(() => true)
      .catch(() => false);

    if (loginVisible) {
      return;
    }

    if (!page.isClosed()) {
      const errorMessages = await page
        .locator('.alert-danger, [data-test$="-error"]')
        .allTextContents();
      throw new Error(`Registration did not redirect to login. Errors: ${errorMessages.join(' | ')}`);
    }
    throw new Error('Registration did not redirect to login and page was closed.');
  });

  test('shows error for invalid email', async ({ page }) => {
    const registerPage = new RegisterPage(page);

    const formData = { ...baseForm, email: 'invalid-email' };
    await registerPage.fillForm(formData);
    await registerPage.submit();

    await expect(registerPage.emailError).toBeVisible();
  });

  test('shows error for weak password', async ({ page }) => {
    const registerPage = new RegisterPage(page);

    const formData = { ...baseForm, email: uniqueEmail('pst'), password: 'weakpass' };
    await registerPage.fillForm(formData);
    await registerPage.submit();

    await expect(registerPage.passwordError).toBeVisible();
  });
});
