import { projects } from "@/components/work-with-us/content";

export type ServicePackage = {
	id: string;
	title: string;
	buyerSituation: string;
	startingPrice: number;
	maxPrice?: number;
	description?: string;
	deliverables: readonly string[];
	timeline: string;
	revisions: string;
	notIncluded: readonly string[];
	done?: string;
	proof: {
		text: string;
		linkLabel: string;
		href: string;
		image: string;
		alt: string;
		width: number;
		height: number;
		related?: { href: string; label: string };
	};
};

export const packages = [
	{
		id: "website",
		title: "Marketing website",
		buyerSituation: "Launch a marketing website",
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
		notIncluded: ["Copywriting or an editing dashboard", "Domain, hosting or paid assets", "Ongoing maintenance"],
		proof: {
			...projects[0],
			text: "We built KeyTone’s product site so visitors can hear the sounds before downloading the app.",
			linkLabel: "Visit the KeyTone product site",
			image: "/work-with-us/keytone-site.webp",
			alt: "The KeyTone product website",
			width: 1000,
			height: 640,
		},
	},
	{
		id: "mac-mvp",
		title: "Mac app · MVP",
		buyerSituation: "Build the first version of your Mac app",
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
		done: "You get a signed, notarized app for direct download and the source code. Mac App Store distribution is available on request.",
		proof: {
			...projects[1],
			text: "We built two native Mac menu-bar apps: KeyQuite mutes your mic while you type on a call, and KeyTone plays mechanical keyboard sounds.",
			linkLabel: "See KeyQuite",
			related: { href: projects[0].href, label: "See KeyTone" },
		},
	},
	{
		id: "ios-refresh",
		title: "Refresh an existing iOS app",
		buyerSituation: "Improve an iOS app that’s already live",
		startingPrice: 8000,
		maxPrice: 10000,
		description: "Make up to two important flows clearer and easier to maintain in your existing native iOS codebase. A flow is one task from start to finish, like signing up or completing a purchase.",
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
		done: "The agreed flows are shipped to TestFlight or submitted to the App Store, with analytics events in place and the code handed over. App Store release depends on Apple’s review.",
		proof: {
			...projects[2],
			text: "Moneta is our iPhone-first app, built with React Native and Expo. It’s coming soon and is not a native iOS refresh.",
			linkLabel: "See Moneta",
		},
	},
] as const satisfies readonly ServicePackage[];
