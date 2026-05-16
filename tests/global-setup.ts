import fs from 'fs';
import { chromium, type FullConfig } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { getEnv } from './utils/env';
import { STORAGE_STATE_PATH } from './utils/paths';

async function globalSetup(_config: FullConfig) {
  if (fs.existsSync(STORAGE_STATE_PATH)) {
    return;
  }

  const browser = await chromium.launch();
  const page = await browser.newPage({
    baseURL: process.env.BASE_URL || 'https://practicesoftwaretesting.com',
  });

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(getEnv('USER_EMAIL'), getEnv('USER_PASSWORD'));
  await page.waitForURL(/\/account(\/profile)?/);

  await page.context().storageState({ path: STORAGE_STATE_PATH });
  await browser.close();
}

export default globalSetup;
