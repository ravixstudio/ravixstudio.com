import type { Metadata } from "next";
import { DM_Mono, DM_Sans, Instrument_Serif } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const dmSans = DM_Sans({
	variable: "--font-dm-sans",
	subsets: ["latin"],
});

const dmMono = DM_Mono({
	variable: "--font-dm-mono",
	subsets: ["latin"],
	weight: ["300", "400", "500"],
});

const instrumentSerif = Instrument_Serif({
	variable: "--font-instrument-serif",
	subsets: ["latin"],
	weight: ["400"],
	style: ["normal", "italic"],
});

export const metadata: Metadata = {
	metadataBase: new URL(siteUrl),
	title: "Ravix Studio",
	description:
		"Software that removes friction — practical products, open-source engineering, and hands-on technical consultancy.",
	appleWebApp: {
		title: "Ravix Studio",
	},
	openGraph: {
		title: "Ravix Studio",
		description:
			"Software that removes friction — practical products, open-source engineering, and hands-on technical consultancy.",
		siteName: "Ravix Studio",
		images: [
			{
				url: "/og.png",
				width: 1200,
				height: 630,
				alt: "Ravix Studio - Software that removes friction",
			},
		],
		locale: "en_US",
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: "Ravix Studio",
		description:
			"Software that removes friction — practical products, open-source engineering, and hands-on technical consultancy.",
		images: ["/og.png"],
		creator: "@ravixstudio",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

	return (
		<html lang="en">
			<body
				className={`${dmSans.variable} ${dmMono.variable} ${instrumentSerif.variable} antialiased overflow-x-hidden`}
			>
				{children}
			</body>
			{gaId && <GoogleAnalytics gaId={gaId} />}
		</html>
	);
}
