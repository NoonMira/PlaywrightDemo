import { expect } from '@playwright/test';
import { locator, data } from '../data/import';

const fields = [
    data.name,
    data.email,
    data.password,
    data.fullName,
]

export async function checkRegisterElement(page) {
 for (const element of fields) {
          await expect(page.getByLabel(element)).toBeVisible()
    }
}

export async function checkInputRegister(page, nickName, email, password, fullName) {
   await page.getByLabel(data.name).fill(nickName)
   await page.getByLabel(data.email).fill(email)
   await page.getByLabel(data.password).fill(password)
   await page.getByLabel(data.fullName).fill(fullName)
}