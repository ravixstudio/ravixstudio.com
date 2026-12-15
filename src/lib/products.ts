export type ProductId = "keytone" | "keyquite" | "moneta";

export type Product = {
	id: ProductId;
	index: string;
	name: string;
	tagline: string;
	description: string;
	platform: string;
	status: "live" | "coming-soon";
	href: string;
	cta: string;
	secondaryHref: string;
	secondaryCta: string;
	external: boolean;
	accent: string;
	surface: string;
};

export const products: Product[] = [
	{
		id: "keytone",
		index: "01 / PRODUCT",
		name: "KeyTone",
		tagline: "Real mechanical switches on your Mac.",
		description:
			"Ten recorded switches with spatial stereo audio and automatic mute during calls. Built natively in Swift and CoreAudio.",
		platform: "macOS 14+ · Free for now",
		status: "live",
		href: "https://keytone.ravixstudio.com/",
		cta: "Download for Mac",
		secondaryHref: "https://keytone.ravixstudio.com/#listen",
		secondaryCta: "Try playground",
		external: true,
		accent: "#b94728",
		surface: "#ebe5d8",
	},
	{
		id: "keyquite",
		index: "02 / PRODUCT",
		name: "KeyQuite",
		tagline: "Type on calls. Heard by no one.",
		description:
			"Silences your microphone in 3 milliseconds the moment you start typing, and restores your exact volume when you pause. Works in Zoom, Meet, and Teams.",
		platform: "macOS 14+ · $4.99, 14-day free trial",
		status: "live",
		href: "https://keyquite.ravixstudio.com/",
		cta: "Download for Mac",
		secondaryHref: "https://keyquite.ravixstudio.com/#how",
		secondaryCta: "How it works",
		external: true,
		accent: "#2d5284",
		surface: "#e4ebf5",
	},
	{
		id: "moneta",
		index: "03 / SAAS",
		name: "Moneta",
		tagline: "Collect payments faster without awkward follow-ups.",
		description:
			"Expected-income tracking and polite automated reminders over Email, SMS, and WhatsApp — built for freelancers, indie makers, and small agencies.",
		platform: "Web & iOS · Coming soon",
		status: "coming-soon",
		href: "https://moneta.ravixstudio.com/demo",
		cta: "Try interactive demo",
		secondaryHref: "https://moneta.ravixstudio.com/",
		secondaryCta: "Join waitlist",
		external: true,
		accent: "#0e5c3f",
		surface: "#ebe7dc",
	},
];
