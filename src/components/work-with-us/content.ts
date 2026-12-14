export const studioEmail = "hey@ravixstudio.com";

export const services = [
	{ id: "mac", title: "Mac apps", description: "Native Mac apps that feel at home on the desktop, from focused menu-bar tools to standalone apps." },
	{ id: "ios", title: "iOS apps", description: "We help improve the design and code of an iPhone app that’s already live." },
	{ id: "website", title: "Marketing websites", description: "Premium websites that explain your product clearly and give people a good reason to try it." },
] as const;

export const projectTypes = [
	...services.map(({ id, title }) => ({ id, title })),
	{ id: "ios-audit", title: "iOS app audit" },
	{ id: "other", title: "Something else" },
];

export const projects = [
	{
		name: "KeyTone",
		platform: "macOS utility",
		description: "Real mechanical keyboard sounds as you type on your Mac.",
		built: "A native Swift app with low-latency audio, plus a website where you can try the sounds.",
		href: "https://keytone.ravixstudio.com/",
		alt: "KeyTone’s open Mac menu, showing sound choices and playback settings",
		image: "/work-with-us/keytone.webp",
		imageTone: "keytone",
		width: 408,
		height: 827,
	},
	{
		name: "KeyQuite",
		platform: "macOS utility",
		description: "Mutes your mic while you type on a call and turns it back on when you stop.",
		built: "A native Swift menu-bar app with automatic mic controls and a simple product site.",
		href: "https://keyquite.ravixstudio.com/",
		alt: "KeyQuite’s Mac menu, with Mute while typing and Only during calls selected",
		image: "/work-with-us/keyquite.webp",
		imageTone: "keyquite",
		width: 542,
		height: 445,
	},
	{
		name: "Moneta",
		platform: "iOS app · Coming soon",
		description: "Helps freelancers see what they’re owed and follow up on late payments.",
		built: "An iPhone-first app built with React Native and Expo, with a backend for payment tracking and reminders.",
		href: "https://moneta.ravixstudio.com/",
		alt: "Moneta’s Today payment queue populated with sample data",
		image: "/work-with-us/moneta.webp",
		imageTone: "moneta",
		width: 780,
		height: 1328,
	},
] as const;

export const processSteps = [
	{ title: "Tell us about your project.", description: "Share who it’s for and what you’d like to build or improve." },
	{ title: "Agree on a plan.", description: "We’ll define the scope, timeline, and price before we start." },
	{ title: "Build and ship it.", description: "You’ll see progress as we go. We’ll help you launch and hand over the work." },
];
