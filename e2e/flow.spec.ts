import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('register, keyboard only', async ({ page }) => {
  await page.goto('/');
  const next = async (name: string | RegExp) => {
    const target = page.getByRole('button', { name, exact: typeof name === 'string' });
    for (let i = 0; i < 40 && !(await target.first().evaluate(el => el === document.activeElement)); i++) {
      await page.keyboard.press('Tab');
    }
    await expect(target.first()).toBeFocused();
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
