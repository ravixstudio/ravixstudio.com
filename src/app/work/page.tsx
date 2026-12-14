import { RiArrowRightLine } from "@remixicon/react";
import type { Metadata } from "next";
import Link from "next/link";
import { StudioFooter, StudioHeader } from "@/components/layout/studio-shell";
import { WorkGrid } from "@/components/sections/selected-work";
import { siteUrl } from "@/lib/site";

const title = "Selected work | Ravix Studio";
const description = "Explore three original website concepts by Ravix Studio: a loose-leaf tea shop, a treasury platform, and a twelve-room inn near Comporta.";
const url = siteUrl + "/work";

export const metadata: Metadata = {
	title,
	description,
	alternates: { canonical: url },
	openGraph: { title, description, url, type: "website", siteName: "Ravix Studio" },
	twitter: { card: "summary", title, description },
};

export default function WorkPage() {
	return (
		<div className="flex min-h-screen flex-col bg-background text-foreground">
			<a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:text-background">
				Skip to content
			</a>
			<StudioHeader />
			<main id="main" tabIndex={-1} className="mx-auto w-full max-w-[1200px] flex-1 px-6 pt-14 pb-16 sm:px-8 lg:pt-20 lg:pb-24">
				<div className="mb-9 max-w-2xl sm:mb-12">
					<p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.13em] text-[var(--muted)]">
						<span className="size-1.5 rounded-full bg-[#b94728]" aria-hidden="true" />
						Website portfolio
					</p>
					<h1 className="mt-4 text-[48px] font-medium leading-none tracking-[-0.045em] sm:text-[68px]">
						Selected <em className="font-serif text-[1.08em] font-normal text-[#3a3936]">work.</em>
					</h1>
					<p className="mt-5 max-w-[51ch] text-base leading-relaxed text-[var(--muted)] sm:text-lg">
						A tea shop, a treasury platform, and a twelve-room inn. These are concept sites we imagined, designed, and built in-house, not client commissions.
					</p>
				</div>
				<WorkGrid heading="h2" />
				<div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-foreground/9 pt-7">
					<p className="text-base text-[var(--muted)]">Have a website in mind?</p>
					<Link href="/work-with-us#website-path" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-foreground/14 bg-white/80 px-4 text-sm font-medium hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground">
						See our website package <RiArrowRightLine size={16} aria-hidden="true" />
					</Link>
				</div>
			</main>
			<StudioFooter />
		</div>
	);
}
