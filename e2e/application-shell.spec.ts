import { expect, test } from "@playwright/test";

test("renders API connectivity", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: "Jobless Jetpack" }),
  ).toBeVisible();
  await expect(page.getByText("API connected")).toBeVisible();
  await expect(page.getByText("jobless-jetpack-api · 0.0.0")).toBeVisible();
});
