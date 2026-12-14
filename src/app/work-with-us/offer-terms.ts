export const handoverTerms = [
	{
		title: "Copy and assets",
		text: "You supply the copy and assets. We lightly edit the copy for length and clarity. Need it written from scratch? We can quote that separately.",
	},
	{
		title: "Website updates",
		text: "There’s no editing dashboard in this package. We hand over the site code and a short guide, and can help with small text changes during the first 30 days after launch.",
	},
	{
		title: "Ownership",
		text: "On final payment, you own the code and design files we create for you. Your domain, Apple Developer and App Store accounts, and analytics stay yours. We work in your accounts or transfer what we set up at handover.",
	},
	{
		title: "After launch",
		text: "For 30 days after launch, we fix bugs in the work we delivered. New features and ongoing maintenance aren’t included.",
	},
] as const;

export const iosAudit = {
	title: "iOS app audit",
	price: "$750 USD · about 1 week",
	scope: "We review your live iOS app: the design, key flows, performance and stability, and App Store listing. You get a written report with prioritized fixes and a 45-minute walkthrough call.",
	credit: "If you book the refresh within 30 days of receiving the report, we credit the $750 toward it.",
} as const;
