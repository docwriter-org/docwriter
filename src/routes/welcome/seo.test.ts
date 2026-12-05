import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { load } from './+page.server';
import {
	CANONICAL_URL,
	DISAMBIGUATION,
	LAB_NAME,
	LAB_ORGANIZATIONS,
	LAB_URL,
	LONGER_DESCRIPTION,
	ONE_LINER,
	OVERLEAF_GUIDE_URL,
	PAGE_TITLE,
	REPO_URL,
	SITE_URL,
	SOFTWARE_APPLICATION_JSON_LD,
	WINE_LAB_NAME,
	WINE_LAB_URL,
	serializeJsonLd
} from './seo';

const root = resolve('.');
const readText = (relPath: string) => readFileSync(resolve(root, relPath), 'utf8');

const BOTH_LABS_MD = `A project by the [${LAB_NAME}](${LAB_URL}) and the [${WINE_LAB_NAME}](${WINE_LAB_URL}) at CMU`;

describe('DocWriter SEO and AEO metadata consistency', () => {
	it('keeps approved copy and both lab credits aligned across README, docs, package metadata, and llms.txt', () => {
		const pkg = JSON.parse(readText('package.json'));
		expect(pkg.description).toBe(ONE_LINER);
		expect(pkg.author).toBe(`${LAB_NAME} and ${WINE_LAB_NAME} at CMU`);
		expect(pkg.homepage).toBe(SITE_URL);

		const readme = readText('README.md');
		expect(readme).toContain(ONE_LINER);
		expect(readme).toContain(LONGER_DESCRIPTION);
		expect(readme).toContain(BOTH_LABS_MD);

		const docsConfig = JSON.parse(readText('docs/docs.json'));
		expect(docsConfig.description).toBe(ONE_LINER);
		expect(docsConfig.seo.organization.name).toBe(`${LAB_NAME} and ${WINE_LAB_NAME} at CMU`);
		expect(docsConfig.seo.organization.sameAs).toContain(LAB_URL);
		expect(docsConfig.seo.organization.sameAs).toContain(WINE_LAB_URL);
		expect(docsConfig.seo.trailingSlash).toBe(false);

		const footerLinks = docsConfig.footer.links.flatMap((group: { items: Array<{ href: string }> }) =>
			group.items.map((item) => item.href)
		);
		expect(footerLinks).toContain(LAB_URL);
		expect(footerLinks).toContain(WINE_LAB_URL);

		const docsIntro = readText('docs/introduction.mdx');
		expect(docsIntro).toContain(`description: "${ONE_LINER}"`);
		expect(docsIntro).toContain(LONGER_DESCRIPTION);
		expect(docsIntro).toContain(DISAMBIGUATION);
		expect(docsIntro).toContain(BOTH_LABS_MD);

		const llms = readText('static/llms.txt');
		expect(llms).toContain(`> ${ONE_LINER}`);
		expect(llms).toContain(LONGER_DESCRIPTION);
		expect(llms).toContain(DISAMBIGUATION);
		expect(llms).toContain(BOTH_LABS_MD);
		expect(llms).toContain(OVERLEAF_GUIDE_URL);
		for (const text of [readme, docsIntro, llms, LONGER_DESCRIPTION]) {
			expect(text).not.toContain('Most AI writing tools');
		}
		const markdownLinks = [...llms.matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1]);
		expect(markdownLinks.length).toBeGreaterThan(0);
		for (const href of markdownLinks) {
			expect(href).toMatch(/^https:\/\//);
		}
	});

	it('provides valid SoftwareApplication JSON-LD listing both labs as Organization entries', () => {
		expect(SOFTWARE_APPLICATION_JSON_LD['@type']).toBe('SoftwareApplication');
		expect(SOFTWARE_APPLICATION_JSON_LD.name).toBe('DocWriter');
		expect(SOFTWARE_APPLICATION_JSON_LD.description).toBe(ONE_LINER);
		expect(SOFTWARE_APPLICATION_JSON_LD.url).toBe(SITE_URL);
		expect(SOFTWARE_APPLICATION_JSON_LD.codeRepository).toBe(REPO_URL);
		expect(SOFTWARE_APPLICATION_JSON_LD.license).toBe('https://opensource.org/licenses/MIT');
		expect(SOFTWARE_APPLICATION_JSON_LD.author).toEqual(LAB_ORGANIZATIONS);
		expect(SOFTWARE_APPLICATION_JSON_LD.creator).toEqual(LAB_ORGANIZATIONS);
		expect(SOFTWARE_APPLICATION_JSON_LD.publisher).toEqual(LAB_ORGANIZATIONS);
		expect(LAB_ORGANIZATIONS).toEqual([
			{ '@type': 'Organization', name: LAB_NAME, url: LAB_URL },
			{ '@type': 'Organization', name: `${WINE_LAB_NAME} at CMU`, url: WINE_LAB_URL }
		]);

		const serialized = serializeJsonLd(SOFTWARE_APPLICATION_JSON_LD);
		expect(serialized).not.toContain('</script>');
		expect(JSON.parse(serialized)).toEqual(SOFTWARE_APPLICATION_JSON_LD);
	});

	it('exposes valid sitemap.xml and robots.txt for docwriter.org', () => {
		const robots = readText('static/robots.txt');
		expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);

		const sitemap = readText('static/sitemap.xml');
		expect(sitemap).toContain(`<loc>${CANONICAL_URL}</loc>`);
	});

	it('does not bake stale build-time star counts into prerendered page data', () => {
		const data = load();
		expect(data.projects.length).toBe(2);
		for (const project of data.projects) {
			expect(project.stars).toBeNull();
		}
	});

	it('does not duplicate the <title> tag in src/app.html', () => {
		const appHtml = readText('src/app.html');
		expect(appHtml).not.toContain('<title>');
		expect(PAGE_TITLE).toBe('DocWriter: human-first AI writing editor');
	});
});
