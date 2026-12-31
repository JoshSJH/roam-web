import { expect, test } from "@playwright/test";

const routes = [
  {
    path: "/",
    label: "Home",
    title: "A kinder tomorrow",
    heading: "Every dog deserves a second chance.",
    ids: ["01", "02", "03", "04"],
  },
  {
    path: "/about",
    label: "About",
    title: "About VSF",
    heading: "A little kindness. A world of possibility.",
    ids: ["05", "06"],
  },
  {
    path: "/adopt",
    label: "Adopt",
    title: "Adopt",
    heading: "A place in your home. A place in your heart.",
    ids: ["07"],
  },
  {
    path: "/cats",
    label: "Cats",
    title: "Our cat welfare partner",
    heading: "Different paws. The same compassion.",
    ids: ["08", "09"],
  },
  {
    path: "/contact",
    label: "Contact",
    title: "Contact",
    heading: "A question. An idea. A simple hello.",
    ids: [],
  },
  {
    path: "/donate",
    label: "Donate",
    title: "Donate",
    heading: "A little support. A lot of heart.",
    ids: ["10"],
  },
];

for (const route of routes) {
  test(`${route.label}: direct route, metadata, logos, image slots and current navigation`, async ({
    page,
  }, testInfo) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(route.path);
    await expect(page).toHaveTitle(`Vimaan Suan Foundation — ${route.title}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      route.heading,
    );
    expect(
      await page.locator('meta[name="description"]').getAttribute("content"),
    ).toBeTruthy();
    expect(
      await page
        .locator("[data-image-id]")
        .evaluateAll((els) =>
          els.map((el) => el.getAttribute("data-image-id")),
        ),
    ).toEqual(route.ids);
    for (const id of route.ids)
      await expect(page.getByText(`INSERT IMAGE HERE — ${id}`)).toBeVisible();
    const logos = await page.locator(".brand img").evaluateAll((els) =>
      els.map((el) => {
        const img = el as HTMLImageElement;
        const box = img.getBoundingClientRect();
        return (
          img.complete && img.naturalWidth === 150 && box.width === box.height
        );
      }),
    );
    expect(logos).toEqual([true, true]);
    if (testInfo.project.name === "mobile")
      await page.getByRole("button", { name: "Open navigation" }).click();
    await expect(
      page
        .getByRole("navigation", { name: "Main navigation" })
        .getByRole("link", { name: route.label, exact: true }),
    ).toHaveAttribute("aria-current", "page");
    expect(errors).toEqual([]);
  });
}

test("homepage calls to action link to the completed pages", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Support VSF", exact: true }).click();
  await expect(page).toHaveURL(/\/donate$/);
  await expect(page.locator("main")).toBeFocused();
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await page.getByRole("link", { name: "Find out about adoption" }).click();
  await expect(page).toHaveURL(/\/adopt$/);
});

test("navigation supports mobile menu, Escape, page changes and plain Donate styling", async ({
  page,
}, testInfo) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  if (testInfo.project.name === "mobile") {
    const toggle = page.getByRole("button", { name: "Open navigation" });
    await expect(nav).not.toBeVisible();
    await toggle.click();
    await expect(
      page.getByRole("button", { name: "Close navigation" }),
    ).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(toggle).toBeFocused();
    await toggle.click();
  }
  const style = (el: HTMLElement) => {
    const css = getComputedStyle(el);
    return [css.color, css.backgroundColor, css.fontSize, css.fontWeight];
  };
  expect(
    await nav
      .getByRole("link", { name: "Donate", exact: true })
      .evaluate(style),
  ).toEqual(
    await nav.getByRole("link", { name: "About", exact: true }).evaluate(style),
  );
  await nav.getByRole("link", { name: "About", exact: true }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.locator("main")).toBeFocused();
  if (testInfo.project.name === "mobile") await expect(nav).not.toBeVisible();
  await page
    .getByRole("navigation", { name: "Footer navigation" })
    .getByRole("link", { name: "Cats", exact: true })
    .click();
  await expect(page).toHaveURL(/\/cats$/);
});

test("all pages fit narrow phones, tablets and desktops", async ({ page }) => {
  for (const route of routes) {
    await page.goto(route.path);
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `${route.path} at ${width}px`,
      ).toBe(true);
    }
  }
});

test("contact form validates accessibly and never submits or stores sample details", async ({
  page,
}) => {
  const submissions: string[] = [];
  page.on("request", (req) => {
    if (!["GET", "HEAD"].includes(req.method())) submissions.push(req.url());
  });
  await page.goto("/contact");
  const form = page.getByRole("form", { name: "Demo contact form" });
  await form.getByRole("button", { name: "Check fields" }).click();
  await expect(form.getByLabel("Full name *", { exact: true })).toBeFocused();
  await expect(form.getByLabel("Full name *", { exact: true })).toHaveAttribute(
    "aria-invalid",
    "true",
  );
  await expect(form.getByRole("status")).toContainText("highlighted fields");
  await form.getByLabel("Full name *", { exact: true }).fill("Sample Visitor");
  await form
    .getByLabel("Email address *", { exact: true })
    .fill("invalid-email");
  await form
    .getByLabel("What would you like to discuss? *", { exact: true })
    .selectOption("General enquiry");
  await form
    .getByLabel("Your message *", { exact: true })
    .fill("Sample message for prototype testing.");
  await form.getByRole("button", { name: "Check fields" }).click();
  await expect(
    form.getByText("Enter a valid email address, such as name@example.com."),
  ).toBeVisible();
  await form
    .getByLabel("Email address *", { exact: true })
    .fill("sample@example.com");
  await form.getByRole("button", { name: "Check fields" }).click();
  await expect(form.getByRole("status")).toHaveText(
    "Field check complete. This is a demo; nothing has been sent or saved.",
  );
  await expect(
    form.getByRole("button", { name: "Sending unavailable" }),
  ).toBeDisabled();
  await form.getByLabel("Full name *", { exact: true }).press("Enter");
  await expect(page).toHaveURL(/\/contact$/);
  expect(submissions).toEqual([]);
  expect(
    await page.evaluate(() => [localStorage.length, sessionStorage.length]),
  ).toEqual([0, 0]);
});

test("adoption enquiry requires a phone number only for phone or WhatsApp contact", async ({
  page,
}) => {
  const submissions: string[] = [];
  page.on("request", (req) => {
    if (!["GET", "HEAD"].includes(req.method())) submissions.push(req.url());
  });
  await page.goto("/adopt");
  const form = page.getByRole("form", { name: "Demo adoption enquiry" });
  await form.getByLabel("Full name *", { exact: true }).fill("Sample Adopter");
  await form
    .getByLabel("Email address *", { exact: true })
    .fill("sample@example.com");
  await form.getByRole("button", { name: "Check fields" }).click();
  await expect(form.getByRole("status")).toContainText(
    "nothing has been sent or saved",
  );
  await form
    .getByLabel("Preferred contact method *", { exact: true })
    .selectOption("whatsapp");
  const phone = form.getByLabel("Phone or WhatsApp number *", { exact: true });
  await form.getByRole("button", { name: "Check fields" }).click();
  await expect(phone).toBeFocused();
  await expect(phone).toHaveAttribute("aria-invalid", "true");
  await phone.fill("+1 202 555 0100");
  await form.getByRole("button", { name: "Check fields" }).click();
  await expect(form.getByRole("status")).toContainText(
    "nothing has been sent or saved",
  );
  await expect(
    form.getByRole("button", { name: "Sending unavailable" }),
  ).toBeDisabled();
  expect(submissions).toEqual([]);
  expect(
    await page.evaluate(() => [localStorage.length, sessionStorage.length]),
  ).toEqual([0, 0]);
});

test("USD donation controls validate custom amounts and never charge or create a subscription", async ({
  page,
}) => {
  const submissions: string[] = [];
  page.on("request", (req) => {
    if (!["GET", "HEAD"].includes(req.method())) submissions.push(req.url());
  });
  await page.goto("/donate");
  const summary = page.locator(".donation-summary");
  await expect(
    page.getByRole("radio", { name: "$25", exact: true }),
  ).toBeChecked();
  await expect(summary).toContainText("$25.00");
  for (const amount of ["10", "25", "50", "100"]) {
    await page.getByRole("radio", { name: `$${amount}`, exact: true }).check();
    await expect(summary).toContainText(`$${amount}.00`);
  }
  await page.getByRole("radio", { name: "Monthly", exact: true }).check();
  await expect(summary).toContainText("/ month");
  await expect(summary).toContainText("no subscription will be created");
  await page.getByRole("radio", { name: "Choose a custom amount" }).check();
  const custom = page.getByRole("spinbutton", { name: "Custom amount (USD)" });
  for (const invalid of ["", "0", "-5", "2.555"]) {
    await custom.fill(invalid);
    await expect(custom).toHaveAttribute("aria-invalid", "true");
    await expect(summary).toContainText("Choose an amount");
  }
  await custom.fill("42.50");
  await expect(custom).not.toHaveAttribute("aria-invalid", "true");
  await expect(summary).toContainText("$42.50");
  await expect(
    page.getByRole("button", { name: "Payment unavailable in demo mode" }),
  ).toBeDisabled();
  await expect(
    page.getByText("Payment processing is unavailable.", { exact: false }),
  ).toBeVisible();
  expect(submissions).toEqual([]);
  expect(
    await page.evaluate(() => [localStorage.length, sessionStorage.length]),
  ).toEqual([0, 0]);
});

test("keyboard users can skip navigation and unknown routes provide a return link", async ({
  page,
}) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  await page.goto("/not-a-page");
  await expect(page).toHaveTitle(/Page not found/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Let’s find your way back.",
  );
  await page.getByRole("link", { name: "Return to the homepage" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Every dog",
  );
});
