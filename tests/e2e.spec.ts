import { test, expect } from "@playwright/test";

test("the homepage identifies its owner and links to the services list", async ({
  page,
}) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("main")).toContainText("Hey there");
  await expect(page).toHaveTitle("Vladislav Ponomarev");
  await expect(
    page.getByRole("heading", { name: "Vladislav Ponomarev", exact: true }),
  ).toBeVisible();
  const services = page.getByRole("link", { name: "some services" });
  await expect(services).toHaveAttribute(
    "href",
    "https://github.com/Mayurifag/mayurifag.ru/blob/main/README.md#vps-applications",
  );
  await page.keyboard.press("Tab");
  await expect(services).toBeFocused();
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("PT Mono loads from the site", async ({ page }) => {
    await page.route("https://**", (route) => route.abort());
    await page.goto("/");
    const fonts = await page.evaluate(async () =>
      [...(await document.fonts.ready)]
        .filter((font) => font.status === "loaded")
        .map((font) => font.family),
    );
    expect(fonts).toContain("PT Mono");
  });
});
