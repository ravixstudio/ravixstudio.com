export type ServicePackage = {
	id: string;
	title: string;
	startingPrice: number;
	maxPrice?: number;
	priceLabel?: string;
	description?: string;
	deliverables: readonly string[];
	timeline: string;
	revisions: string;
	notIncluded: readonly string[];
	done?: string;
};

const packages = [
	{
		id: "website",
		title: "Marketing website",
		startingPrice: 2500,
		description: "This estimate covers a marketing website. We also build full web apps, from the front end to the back end and hosting setup. We quote web apps separately based on what they need to do.",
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
	},
	{
		id: "mac-mvp",
		title: "Mac app · MVP",
		startingPrice: 6000,
		description: "We design, build, test, and ship the first usable version of your native Mac app around one core workflow. We can quote a back end or cloud sync separately if your app needs it.",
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
	},
	{
		id: "ios-refresh",
		title: "Refresh an existing iOS app",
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
	},
	{
		id: "web-mobile-mvp",
		title: "Web + mobile app · MVP",
		startingPrice: 12000,
		priceLabel: "Proposed starting estimate",
		description: "Start with one core workflow on the web and on mobile. We use React Native or Capacitor.js for the mobile app, depending on what it needs to do. Both apps use one shared back end so there’s one source of truth for your data.",
		deliverables: [
			"A short plan and screen designs for one core workflow",
			"A responsive web app for that workflow",
			"A mobile app for the agreed platform",
			"A shared API and database, with hosting set up in your account",
			"Web launch, a mobile test build and source code handover",
		],
		timeline: "About 10–14 weeks",
		revisions: "2 rounds of design revisions",
		notIncluded: ["A second mobile platform or store submission unless agreed", "Extra workflows, integrations or data migration", "Hosting, developer account fees or ongoing maintenance"],
	},
] as const satisfies readonly ServicePackage[];

const [website, mac, ios, webMobile] = packages;

export const buyerPaths = [
	{
		id: "website-path",
		title: "You just want a website",
		description: "We build full websites and web apps: the front end, back end and infrastructure they run on.",
		packages: [website],
	},
	{
		id: "app-path",
		title: "You just want an app",
		description: "We build native iOS and Mac apps. Start with a first Mac app or refresh an iOS app that’s already live. Ask for a custom quote for a new iOS app.",
		packages: [mac, ios],
	},
	{
		id: "web-mobile-path",
		title: "You want both a web app and a mobile app",
		description: "Two apps, one shared back end. We build for the web and use React Native or Capacitor.js for mobile, with one source of truth for your data.",
		packages: [webMobile],
	},
] as const;
