export type ProductId = "keytone" | "keyquite" | "moneta";

export type Product = {
	id: ProductId;
	name: string;
	tagline: string;
	description: string;
	platform: string;
	status: "live" | "waitlist";
	href: string;
	cta: string;
	external: boolean;
	accent: string;
	surface: string;
};

export const products: Product[] = [
	{
		id: "keytone",
		name: "KeyTone",
		tagline: "Real mechanical keyboard sounds on your Mac.",
		description:
			"Ten recorded switches, a distinct sound for Space, Enter and Backspace, and spatial audio — all from one tiny menu-bar app.",
		platform: "macOS 14+ · Free for now",
		status: "live",
		href: "https://keytone.ravixstudio.com/",
		cta: "Download for Mac",
		external: true,
		accent: "#b94728",
		surface: "#f6f4ee",
	},
	{
		id: "keyquite",
		name: "KeyQuite",
		tagline: "Auto-mute your Mac mic the moment you type.",
		description:
			"Silences your microphone in 3 ms while you take notes on Zoom, Meet, Teams or Discord, and restores it as soon as you pause.",
		platform: "macOS 14+ · Free",
		status: "live",
		href: "https://keyquite.ravixstudio.com/",
		cta: "Download for Mac",
		external: true,
		accent: "#2d5284",
		surface: "#eef3f8",
	},
	{
		id: "moneta",
		name: "Moneta",
		tagline: "Get paid on time without the awkward follow-up.",
		description:
			"Tracks every client due date and sends polite reminders over Email, SMS and WhatsApp so you spend less time chasing invoices.",
		platform: "iOS first · Waitlist open",
		status: "waitlist",
		href: "https://moneta.ravixstudio.com/",
		cta: "Visit Moneta",
		external: true,
		accent: "#0e5c3f",
		surface: "#f6f2e9",
	},
];
