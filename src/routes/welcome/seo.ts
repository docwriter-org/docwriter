export const SITE_URL = 'https://docwriter.org';
export const CANONICAL_URL = 'https://docwriter.org/welcome';
export const OG_IMAGE_URL = 'https://docwriter.org/og-image.png';
export const DOCS_URL = 'https://docs.docwriter.org';
export const OVERLEAF_GUIDE_URL = 'https://docs.docwriter.org/guides/overleaf';
export const REPO_URL = 'https://github.com/docwriter-org/docwriter';
export const LAB_NAME = 'Full Stack Data Lab';
export const LAB_URL = 'https://fsdatalab.github.io/';
export const WINE_LAB_NAME = 'WInE Lab';
export const WINE_LAB_URL = 'https://www.cs.cmu.edu/~sherryw/group.html';

export const PAGE_TITLE = 'DocWriter: human-first AI writing editor';
export const ONE_LINER = 'DocWriter is a human-first editor designed for writing with AI agents.';
export const LONGER_DESCRIPTION_BODY =
	"Most AI writing tools are built around the agent. DocWriter is built around you: its interface helps you keep track of what agents are doing and steer them easily. You work on your own schedule, reviewing agent comments and edits when you're ready instead of waiting on the agent.";
export const LONGER_DESCRIPTION = `${ONE_LINER} ${LONGER_DESCRIPTION_BODY}`;
export const DISAMBIGUATION = 'Not DocuWriter.ai or docwriter.io.';

export const LAB_ORGANIZATIONS = [
	{
		'@type': 'Organization',
		name: LAB_NAME,
		url: LAB_URL
	},
	{
		'@type': 'Organization',
		name: `${WINE_LAB_NAME} at CMU`,
		url: WINE_LAB_URL
	}
] as const;

export const SOFTWARE_APPLICATION_JSON_LD = {
	'@context': 'https://schema.org',
	'@type': 'SoftwareApplication',
	name: 'DocWriter',
	description: ONE_LINER,
	url: SITE_URL,
	codeRepository: REPO_URL,
	license: 'https://opensource.org/licenses/MIT',
	applicationCategory: 'ProductivityApplication',
	operatingSystem: 'macOS, Linux, Windows',
	offers: {
		'@type': 'Offer',
		price: '0',
		priceCurrency: 'USD'
	},
	author: LAB_ORGANIZATIONS,
	creator: LAB_ORGANIZATIONS,
	publisher: LAB_ORGANIZATIONS
} as const;

export function serializeJsonLd(data: unknown): string {
	return JSON.stringify(data).replace(/</g, '\\u003c');
}
