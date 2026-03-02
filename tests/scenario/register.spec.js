import { test, expect } from '@playwright/test';
import { data, locator, registerKeyword } from '../data/import';

test.describe('Register page', () => {
  test.beforeEach(async ({ page }) => {   
    await page.goto(`https://intproj24.sit.kmutt.ac.th/ssa2/register`);
    await page.waitForTimeout(3000);

  });

  test('TS001 check element on Account Register on buyer', async ({ page }) => {
  await registerKeyword.checkRegisterElement(page)
  });

  test('TS002 check input all field and create account', async ({ page }) => {
  await registerKeyword.checkInputRegister(page, 
    data.name, 
    data.emailRegister, 
    data.password, 
    data.fullName)
  await page.locator(locator.submitBtn).click()
  });

});