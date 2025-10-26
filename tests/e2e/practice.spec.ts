import { test, expect } from "@playwright/test";

test.describe("Guided dictation session", () => {
  test("plays audio, highlights errors, and persists attempts", async ({ page }) => {
    await page.goto("/practice");

    await page.getByRole("button", { name: /play sentence/i }).click();
    await page.keyboard.press("Meta+R");

    await page.getByLabel(/type what you heard/i).fill("Sample transcript");
    await page.getByRole("button", { name: /check answer/i }).click();

    await expect(page.getByTestId("diff-view"))
      .toBeVisible();

    await page.reload();
    await expect(page.getByTestId("attempt-summary"))
      .toContainText(/last accuracy/i);
  });
});
