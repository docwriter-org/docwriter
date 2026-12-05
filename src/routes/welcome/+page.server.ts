export interface LandingProject {
	repo: string;
	label: string;
	stars: number | null;
}

const PROJECTS: ReadonlyArray<Omit<LandingProject, 'stars'>> = [
	{ repo: 'docwriter-org/docwriter', label: 'DocWriter' },
	{ repo: 'docwriter-org/plain-writing-skill', label: 'Plain writing skill' }
];

// Do not fetch GitHub star counts at prerender build time: baked numbers go
// stale between deploys. The page fetches live star counts on the client.
export const load = () => ({
	projects: PROJECTS.map((project): LandingProject => ({ ...project, stars: null }))
});
