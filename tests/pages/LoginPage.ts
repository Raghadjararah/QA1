import { type Locator, type Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly emailError: Locator;
  readonly passwordError: Locator;
  readonly alert: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.locator('[data-test="email"], #email, input[type="email"]');
    this.passwordInput = page.locator('[data-test="password"], #password, input[type="password"]');
    this.submitButton = page.locator('[data-test="login-submit"]').or(page.getByRole('button', { name: /login/i }));
    this.emailError = page.locator('#email-error, [data-test="email-error"]');
    this.passwordError = page.locator('#password-error, [data-test="password-error"]');
    this.alert = page.locator('.alert-danger');
  }

  async goto() {
    await this.page.goto('/auth/login');
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
}
