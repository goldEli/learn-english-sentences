import { test, expect } from "@playwright/test";

test.describe("Review attempt history", () => {
  test("filters attempts and replays audio", async ({ page }) => {
    await page.goto("/review");

    await expect(page.getByRole("heading", { name: /attempt history/i })).toBeVisible();

    await page.getByLabel(/minimum accuracy/i).fill("80");
    await page.getByRole("button", { name: /apply filters/i }).click();

    await page.getByRole("button", { name: /replay attempt/i }).first().click();
    await expect(page.getByTestId("attempt-detail"))
      .toBeVisible();
  });
});
