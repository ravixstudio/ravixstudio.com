export type Product = {
	name: string;
	tagline: string;
	description: string;
	platform: string;
	status: "live" | "coming soon";
	href: string;
	cta: string;
	external: boolean;
};

export const products: Product[] = [
	{
		name: "KeyTone",
		tagline: "The tone of your keys",
		description:
			"A macOS menu-bar app that plays real mechanical keyboard recordings as you type. 10 switches, a sound for every key, spatial audio.",
		platform: "macOS · free for now",
		status: "live",
		href: "https://keytone.ravixstudio.com/",
		cta: "get keytone",
		external: true,
	},
	{
		name: "KeyQuite",
		tagline: "Your keys, kept quiet",
		description:
			"Mutes your microphone the moment you start typing and restores it when you stop. Works with Zoom, Meet, Teams and every other call app.",
		platform: "macOS · free",
		status: "live",
		href: "https://keyquite.ravixstudio.com/",
		cta: "get keyquite",
		external: true,
	},
	{
		name: "Moneta",
		tagline: "Get paid without chasing",
		description:
			"Tracks the money clients owe you, flags what is due or overdue, and drafts polite follow-ups for freelancers and small studios.",
		platform: "iOS first",
		status: "coming soon",
		href: "#newsletter",
		cta: "get notified",
		external: false,
	},
];
