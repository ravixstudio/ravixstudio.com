export type ServicePackage = {
	title: string;
	startingPrice: number;
	maxPrice?: number;
	description?: string;
	deliverables: readonly string[];
	timeline: string;
	revisions: string;
	notIncluded: readonly string[];
};

export const packages = [
	{
		title: "Marketing website",
		startingPrice: 2500,
		deliverables: [
			"A custom design for up to 3 pages",
			"A responsive build for phones and desktops",
			"Page titles, descriptions and social previews",
			"A contact form or a link to your booking tool",
			"Launch on your domain and a handover guide",
		],
		timeline: "About 3–4 weeks",
		revisions: "2 rounds of design revisions",
		notIncluded: ["Copywriting or ongoing content updates", "Domain, hosting or paid assets", "Ongoing maintenance"],
	},
	{
		title: "Mac app · MVP",
		startingPrice: 6000,
		description: "Build the first usable version of your Mac app around one core workflow.",
		deliverables: [
			"A short plan for one core workflow",
			"Designs for the main screens",
			"A native Swift app for macOS",
			"Testing on the agreed macOS versions",
			"A signed, notarized build and source code handover",
		],
		timeline: "About 6–8 weeks",
		revisions: "2 rounds of design revisions",
		notIncluded: ["Cloud sync or a custom backend", "Apple Developer fees", "Windows version or ongoing maintenance"],
	},
	{
		title: "iOS app refresh and scale",
		startingPrice: 8000,
		maxPrice: 10000,
		description: "For existing iOS apps. Move past generic, AI-looking design and get your product ready to grow.",
		deliverables: [
			"A review of your existing app and a prioritized plan",
			"Redesigns for up to two key flows and a set of reusable design components",
			"Updates to the agreed screens in your native iOS codebase",
			"Performance and stability fixes in the updated flows",
			"Analytics setup for those flows and TestFlight and App Store release support",
		],
		timeline: "About 8–10 weeks",
		revisions: "2 rounds of design revisions",
		notIncluded: ["A full app rewrite or backend rebuild", "New platforms or major new features", "Paid tools or ongoing maintenance"],
	},
] as const satisfies readonly ServicePackage[];
