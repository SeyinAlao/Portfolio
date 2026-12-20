import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const PAGES = ['/', '/work/oja', '/work/querycraft'];

async function expectNoAxeViolations(page: Page) {
	const { violations } = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
	expect(
		violations.map(({ id, nodes }) => `${id}: ${nodes.map((node) => node.target).join(', ')}`)
	).toEqual([]);
}

function watchPolicyErrors(page: Page): string[] {
	const errors: string[] = [];
	page.on('console', (message) => {
		if (message.type() === 'error' && /content security policy/i.test(message.text())) {
			errors.push(message.text());
		}
	});
	return errors;
}

for (const path of PAGES) {
	for (const colorScheme of ['light', 'dark'] as const) {
		test(`${path} meets WCAG 2.2 AA in ${colorScheme} mode`, async ({ page }) => {
			await page.emulateMedia({ colorScheme });
			await page.goto(path);
			await expectNoAxeViolations(page);
		});
	}

	test(`${path} loads without breaking the Content Security Policy`, async ({ page }) => {
		const errors = watchPolicyErrors(page);
		await page.goto(path);
		await page.waitForLoadState('networkidle');
		expect(errors).toEqual([]);
	});
}

test('the skip link moves focus past the navigation', async ({ page }) => {
	await page.goto('/');
	await page.keyboard.press('Tab');
	const skipLink = page.getByRole('link', { name: 'Skip to content' });
	await expect(skipLink).toBeFocused();
	await page.keyboard.press('Enter');
	await expect(page.locator('main')).toBeFocused();
});

test('every role shows its highlights without a click', async ({ page }) => {
	await page.goto('/');
	const experience = page.getByRole('region', { name: 'Experience' });
	await expect(experience.getByText(/Clinsight/)).toBeVisible();
	await expect(experience.getByText(/config-driven architecture/)).toBeVisible();
});

test('a case study opens from its card and links back to the work', async ({ page }) => {
	await page.goto('/');
	await page.getByRole('link', { name: 'Case study for Oja' }).click();
	await expect(page).toHaveURL(/\/work\/oja$/);
	await expect(page.getByRole('heading', { level: 1, name: 'Oja' })).toBeVisible();
	await page.getByRole('link', { name: 'Back to the work' }).first().click();
	await expect(page).toHaveURL(/\/#work-oja$/);
});

test('the photo viewer says which photo is showing and closes on Escape', async ({ page }) => {
	await page.goto('/');
	const folder = page.getByRole('button', { name: /^Open Lagos and around/ });
	await folder.click();
	const viewer = page.getByRole('dialog', { name: 'Lagos and around' });
	await expect(viewer).toBeVisible();
	await expect(viewer.getByText(/^Photo 1 of \d+$/)).toBeAttached();
	await page.keyboard.press('ArrowRight');
	await expect(viewer.getByText(/^Photo 2 of \d+$/)).toBeAttached();
	await page.keyboard.press('Escape');
	await expect(viewer).toBeHidden();
	await expect(folder).toBeFocused();
});

test('the phone menu offers the CV and closes back to its button', async ({ page, isMobile }) => {
	test.skip(!isMobile, 'The menu only exists below the desktop rail');
	await page.goto('/');
	const menuButton = page.getByRole('button', { name: 'Open menu' });
	await menuButton.click();
	const menu = page.getByRole('dialog', { name: 'Menu' });
	await expect(menu.getByRole('link', { name: 'Download CV (PDF)' })).toBeVisible();
	await page.keyboard.press('Escape');
	await expect(menu).toBeHidden();
	await expect(menuButton).toBeFocused();
});

test('the desktop rail offers the CV', async ({ page, isMobile }) => {
	test.skip(isMobile, 'The rail only shows on wide screens');
	await page.goto('/');
	await expect(
		page.getByRole('banner').getByRole('link', { name: 'Download CV (PDF)' })
	).toBeVisible();
});

test('the contact form sends a challenge token and loads within the policy', async ({ page }) => {
	const errors = watchPolicyErrors(page);
	let sent: Record<string, unknown> | undefined;
	await page.route('**/api/contact', async (route) => {
		sent = route.request().postDataJSON();
		await route.fulfill({ json: { ok: true } });
	});

	await page.goto('/#contact');
	await page.getByRole('button', { name: 'Write to me here' }).click();
	const sheet = page.getByRole('dialog', { name: 'Write to me' });
	await sheet.getByLabel('Your email').fill('ada@example.com');
	await sheet.getByLabel('Message').fill('I have a contract for you.');
	await sheet.getByRole('button', { name: 'Send message' }).click();

	await expect(sheet.getByRole('status')).toContainText('Thank you');
	expect(sent?.challengeToken).toEqual(expect.any(String));
	expect(errors).toEqual([]);
});

test('the picture lights start on and each cord switches its own off', async ({
	page,
	isMobile
}) => {
	test.skip(isMobile, 'The pull cords only exist with a fine pointer on wide screens');
	await page.goto('/');
	const ojaCord = page.getByRole('button', { name: 'Light over Oja' });
	const siteCord = page.getByRole('button', { name: 'Light over seyinalao.dev' });
	await expect(ojaCord).toHaveAttribute('aria-pressed', 'true');
	await expect(siteCord).toHaveAttribute('aria-pressed', 'true');

	await ojaCord.click();
	await expect(ojaCord).toHaveAttribute('aria-pressed', 'false');
	await expect(siteCord).toHaveAttribute('aria-pressed', 'true');
});
