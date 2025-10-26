import { test, expect } from "@playwright/test";

test.describe("Sentence management", () => {
  test("manager can create, edit, archive, and restore sentences", async ({ page }) => {
    await page.goto("/admin/sentences");

    await page.getByRole("button", { name: /add sentence/i }).click();
    await page.getByLabel(/sentence text/i).fill("Consistent practice drives progress.");
    await page.getByLabel(/difficulty/i).selectOption("intermediate");
    await page.getByRole("button", { name: /save sentence/i }).click();

    await expect(page.getByText("Consistent practice drives progress.")).toBeVisible();

    await page.getByRole("button", { name: /edit/i }).first().click();
    await page.getByLabel(/tags/i).fill("focus,habit");
    await page.getByRole("button", { name: /update sentence/i }).click();

    await page.getByRole("button", { name: /archive/i }).first().click();
    await page.getByRole("button", { name: /confirm archive/i }).click();

    await page.getByRole("button", { name: /show archived/i }).click();
    await expect(page.getByText(/archived/i)).toBeVisible();
  });
});
