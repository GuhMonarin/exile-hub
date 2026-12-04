import { expect, test } from "@playwright/test";

test("diagnostic page shows disclaimer and registry count", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Exile Hub" })).toBeVisible();
  await expect(page.getByTestId("disclaimer")).toHaveText(
    "This product isn't affiliated with or endorsed by Grinding Gear Games in any way.",
  );
  await expect(page.getByTestId("tool-count")).not.toHaveText("0");
});
