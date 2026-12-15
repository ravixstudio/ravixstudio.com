import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/layout/legal-page";
import { siteUrl } from "@/lib/site";

const title = "Pricing | Ravix Studio";
const description =
	"Simple one-time pricing for Ravix Studio apps: KeyTone, KeyQuite, PhaseSlate, and Moneta.";
const url = `${siteUrl}/pricing`;

export const metadata: Metadata = {
	title,
	description,
	alternates: { canonical: url },
	openGraph: { title, description, url, type: "website", siteName: "Ravix Studio" },
	twitter: { card: "summary", title, description },
};

const apps = [
	{
		name: "KeyTone",
		platform: "macOS 14+",
		price: "Free",
		billing: "Free to download and use",
		details:
			"Mechanical keyboard sound engine for Mac with 10 recorded switches and spatial audio.",
		href: "https://keytone.ravixstudio.com/",
		cta: "Visit KeyTone ↗",
		external: true,
	},
	{
		name: "KeyQuite",
		platform: "macOS 14+",
		price: "$4.99",
		billing: "One-time purchase · 14-day free trial",
		details:
			"Mutes your Mac microphone while you type on calls. People who already installed the free version keep it free.",
		href: "https://keyquite.ravixstudio.com/",
		cta: "Visit KeyQuite ↗",
		external: true,
	},
	{
		name: "PhaseSlate",
		platform: "macOS · Coming soon",
		price: "$9.99",
		billing: "One-time purchase · 14-day free trial",
		details:
			"Menu-bar workshop and meeting agenda timer for Mac. Currently in development.",
		href: null,
		cta: "Coming soon",
		external: false,
	},
	{
		name: "Moneta",
		platform: "iOS · Coming soon",
		price: "Coming soon",
		billing: "iOS waitlist",
		details:
			"Invoice and payment tracking app for freelancers and small teams. Join the waitlist for early access.",
		href: "https://moneta.ravixstudio.com/",
		cta: "Join waitlist ↗",
		external: true,
	},
];

export default function PricingPage() {
	return (
		<LegalPage
			eyebrow="Pricing"
			titleLead="Simple"
			titleAccent="pricing."
			subtitle="Straightforward pricing for Ravix Studio apps — our macOS utilities are sold as one-time purchases with a 14-day free trial."
			updated="15 December 2026"
		>
			<div className="grid gap-4 sm:grid-cols-2">
				{apps.map((app) => (
					<div
						key={app.name}
						className="flex flex-col justify-between rounded-[18px] border border-[#141413]/10 bg-[#f6f4ef]/60 p-5"
					>
						<div>
							<div className="flex items-baseline justify-between gap-3">
								<h2 className="!mb-0 text-[19px] font-semibold text-[#141413]">
									{app.name}
								</h2>
								<span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#5c5b56]">
									{app.platform}
								</span>
							</div>
							<p className="mt-3 text-[28px] font-semibold tracking-[-0.03em] text-[#141413]">
								{app.price}
							</p>
							<p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#5c5b56]">
								{app.billing}
							</p>
							<p className="mt-3 text-[14px] leading-relaxed text-[#3a3936]">
								{app.details}
							</p>
						</div>

						<div className="mt-5">
							{app.href ? (
								<a
									href={app.href}
									target={app.external ? "_blank" : undefined}
									rel={app.external ? "noopener noreferrer" : undefined}
									className="inline-flex h-9 items-center rounded-full border border-[#141413]/15 bg-white px-4 text-[13px] font-medium text-[#141413] !no-underline transition-colors hover:bg-[#141413] hover:text-[#f6f4ef]"
								>
									{app.cta}
								</a>
							) : (
								<span className="inline-flex h-9 items-center rounded-full border border-[#141413]/10 bg-white/70 px-4 font-mono text-[11px] uppercase tracking-[0.1em] text-[#7a7872]">
									{app.cta}
								</span>
							)}
						</div>
					</div>
				))}
			</div>

			<section>
				<h2>Payments &amp; taxes</h2>
				<p>
					All paid app purchases are processed by{" "}
					<strong>Dodo Payments</strong>, which acts as our Merchant of Record.
					Prices are listed in US Dollars (USD). Applicable local taxes (such as
					VAT or GST) may be calculated and added at checkout by Dodo Payments.
				</p>
				<p className="mt-3">
					See our <Link href="/terms">Terms &amp; Conditions</Link>,{" "}
					<Link href="/refunds">Refund Policy</Link>, and{" "}
					<Link href="/privacy">Privacy Policy</Link> for full details.
				</p>
			</section>

			<section>
				<h2>Client work &amp; consultancy</h2>
				<p>
					Looking to hire Ravix Studio for a product build, website, or
					technical consultancy? Visit our{" "}
					<Link href="/work-with-us">Work with us</Link> page for project
					packages and the enquiry form.
				</p>
			</section>

			<section>
				<h2>Questions</h2>
				<p>
					Ravix Studio is an independent software studio based in India. Email
					us at{" "}
					<a href="mailto:hey@ravixstudio.com">hey@ravixstudio.com</a> if you
					have any questions about pricing or licences.
				</p>
			</section>
		</LegalPage>
	);
}
