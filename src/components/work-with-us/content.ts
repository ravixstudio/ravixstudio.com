export const studioEmail = "hey@ravixstudio.com";

export const projectTypes = [
	{ id: "website", title: "Website or web app" },
	{ id: "mac", title: "Mac apps" },
	{ id: "ios", title: "iOS apps" },
	{ id: "web-mobile", title: "Web + mobile app" },
	{ id: "ios-audit", title: "iOS app audit" },
	{ id: "other", title: "Something else" },
] as const;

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
		alt: "KeyQuite’s menu and audio waveform showing the mic muted while typing on a call",
		image: "/work-with-us/keyquite.webp",
		compactImage: "/work-with-us/keyquite-compact.webp",
		imageTone: "keyquite",
		width: 1600,
		height: 950,
	},
	{
		name: "Moneta",
		platform: "iOS app · Coming soon",
		description: "Helps freelancers see what they’re owed and follow up on late payments.",
		built: "An iPhone-first app built with React Native and Expo, with a backend for payment tracking and reminders.",
		href: "https://moneta.ravixstudio.com/",
		alt: "Moneta’s iPhone dashboard showing expected income, payments received and today’s queue",
		image: "/work-with-us/moneta.webp",
		compactImage: "/work-with-us/moneta-compact.webp",
		imageTone: "moneta",
		width: 1600,
		height: 950,
	},
] as const;

export const processSteps = [
	{ title: "Tell us about your project.", description: "Share who it’s for and what you’d like to build or improve." },
	{ title: "Agree on a plan.", description: "We’ll define the scope, timeline, and price before we start." },
	{ title: "Build and ship it.", description: "You’ll see progress as we go. We’ll help you launch and hand over the work." },
];
