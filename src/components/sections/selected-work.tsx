import { RiArrowRightLine, RiArrowRightUpLine } from "@remixicon/react";
import Link from "next/link";
import type { ReactNode } from "react";
import { WorkPreview } from "./work-preview";

const projects = [
	{
		slug: "oastwell",
		name: "Oastwell",
		type: "D2C shop",
		description: "A loose-leaf tea shop inspired by a Kent hop kiln.",
		highlights: ["Rotatable 3D tea tins", "Interactive tea-steeping demo"],
		alt: "Oastwell’s lime-green storefront with a large orange tea tin",
		url: "https://oastwell.ravixstudio.com",
	},
	{
		slug: "veld",
		name: "Veld",
		type: "SaaS",
		description: "A European fintech platform for treasury teams.",
		highlights: ["Live 3D liquidity ribbon", "Interactive cash-flow simulation"],
		alt: "Veld’s electric-blue homepage with a chrome liquidity ribbon",
		url: "https://veld.ravixstudio.com",
	},
	{
		slug: "albarrada",
		name: "Albarrada",
		type: "Hospitality",
		description: "A 12-room inn in a former rice mill near Comporta.",
		highlights: ["Interactive water route", "Editorial room and kitchen pages"],
		alt: "Albarrada’s lavender homepage with a photo of flooded rice paddies",
		url: "https://albarrada.ravixstudio.com",
	},
];

const headingLabel = "font-mono text-[11px] uppercase tracking-[0.13em] text-[var(--muted)]";
const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground";

export function WorkGrid({ heading: Heading = "h3" }: { heading?: "h2" | "h3" }) {
	return (
		<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
			{projects.map(({ slug, name, type, description, highlights, alt, url }) => (
				<article key={slug} className="flex min-w-0 flex-col overflow-hidden rounded-[22px] border border-foreground/9 bg-white">
					<WorkPreview slug={slug} name={name} alt={alt} />
					<div className="flex flex-1 flex-col items-start p-5 sm:p-6">
						<p className={headingLabel}>{type}</p>
						<Heading className="mt-1 text-[26px] font-medium leading-tight tracking-[-0.03em]">{name}</Heading>
						<p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{description}</p>
						<ul className="mt-4 list-disc space-y-1 pl-4 text-sm marker:text-[#b94728]">
							{highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
						</ul>
						<div className="mt-auto pt-5">
							<p className="text-xs text-[var(--muted)]">Concept project by Ravix Studio</p>
							<a href={url} target="_blank" rel="noopener noreferrer" className={`mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-foreground px-4 text-sm font-medium text-background hover:bg-[#292927] ${focusRing}`}>
								View live site <span className="sr-only"> for {name} (opens in a new tab)</span>
								<RiArrowRightUpLine size={16} aria-hidden="true" />
							</a>
						</div>
					</div>
				</article>
			))}
		</div>
	);
}

export function SelectedWork({ children }: { children: ReactNode }) {
	return (
		<section aria-labelledby="selected-work-title" className="border-t border-foreground/9 py-14 lg:py-24">
			<header id="work" tabIndex={-1} className="mb-8 flex flex-wrap items-end justify-between gap-4">
				<div>
					<p className={headingLabel}>Website portfolio</p>
					<h2 id="selected-work-title" className="mt-3 text-[34px] font-medium leading-[1.06] tracking-[-0.035em] sm:text-[42px]">Selected work</h2>
					<p className="mt-3 max-w-[53ch] text-[15.5px] leading-relaxed text-[var(--muted)]">{children}</p>
				</div>
				<Link href="/work" className={`inline-flex min-h-11 items-center gap-2 rounded-full border border-foreground/14 bg-white/80 px-4 text-sm font-medium hover:bg-white ${focusRing}`}>
					View portfolio <RiArrowRightLine size={16} aria-hidden="true" />
				</Link>
			</header>
			<WorkGrid />
		</section>
	);
}
