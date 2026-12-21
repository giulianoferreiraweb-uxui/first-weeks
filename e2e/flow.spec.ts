import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { tabTo } from './keyboard';

test('register, keyboard only', async ({ page }) => {
  await page.goto('/');
  const next = async (name: string | RegExp) => {
    await tabTo(page, page.getByRole('button', { name, exact: typeof name === 'string' }).first());
    await page.keyboard.press('Enter');
  };
  await next('I have it');
  await next('I filled it in');
  await next('Book');
  await expect(page.getByText('Appointment booked in time. You are fine.')).toBeVisible();
});

test('no accessibility violations, colour contrast included', async ({ page }) => {
  await page.goto('/');
  expect((await new AxeBuilder({ page }).analyze()).violations.map(v => v.id)).toEqual([]);
  await page.getByRole('button', { name: 'DE', exact: true }).click();
  expect((await new AxeBuilder({ page }).analyze()).violations.map(v => v.id)).toEqual([]);
});

test('nothing overflows sideways', async ({ page }) => {
  await page.goto('/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
});
