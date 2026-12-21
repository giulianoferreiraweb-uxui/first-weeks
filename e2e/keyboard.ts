import { expect, type Locator, type Page } from '@playwright/test';

// Moves focus with Tab only, the way someone without a mouse would, until it reaches the target.
export async function tabTo(page: Page, target: Locator, max = 40) {
  for (let i = 0; i < max; i++) {
    if (await target.evaluate(el => el === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  await expect(target).toBeFocused();
}
