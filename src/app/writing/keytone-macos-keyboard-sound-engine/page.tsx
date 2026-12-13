import type { Metadata } from "next";
import Link from "next/link";
import { keytoneArticle as article } from "@/lib/keytone-article";

const title = `${article.title} — without Accessibility permissions`;

export const metadata: Metadata = {
	title: `${title} | Ravix Studio`,
	description: article.description,
	alternates: { canonical: article.path },
	openGraph: {
		title,
		description: article.description,
		type: "article",
		url: article.path,
		siteName: "Ravix Studio",
		authors: ["Ravix Studio"],
		images: ["/og.png"],
	},
	twitter: {
		card: "summary_large_image",
		title,
		description: article.description,
		images: ["/og.png"],
	},
};

export default function KeyToneArticle() {
	return (
		<article>
			<div className="mb-8">
				<Link
					href="/writing"
					className="font-mono text-[11px] uppercase tracking-[0.13em] text-[#5c5b56] transition-colors hover:text-[#141413]"
				>
					← All writing
				</Link>
			</div>

			<header className="max-w-4xl border-b border-[#141413]/9 pb-9 sm:pb-12">
				<p className="font-mono text-[11px] uppercase tracking-[0.13em] text-[#5c5b56]">
					Engineering / KeyTone
				</p>
				<h1 className="mt-4 text-[clamp(2.35rem,5.4vw,4.35rem)] font-medium leading-[1.03] tracking-[-0.04em] text-[#141413]">
					{article.title}.{" "}
					<em className="font-serif font-normal italic text-[#5c5b56]">
						{article.subtitle}
					</em>
				</h1>
				<p className="mt-6 max-w-[65ch] text-[17.5px] leading-[1.7] text-[#5c5b56]">
					{article.lead}
				</p>
				<p className="mt-6 font-mono text-[11px] uppercase tracking-[0.13em] text-[#5c5b56]">
					By Ravix Studio
				</p>
			</header>

			<div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,43rem)_minmax(0,1fr)] lg:gap-14">
				<nav
					aria-label="On this page"
					className="rounded-[22px] border border-[#141413]/9 bg-white p-6 shadow-[0_8px_24px_rgba(20,20,19,0.03)] lg:sticky lg:top-24 lg:col-start-2 lg:row-start-1"
				>
					<p className="font-mono text-[11px] uppercase tracking-[0.13em] text-[#5c5b56]">
						On this page
					</p>
					<ol className="mt-3.5 space-y-2 text-[14px] leading-relaxed text-[#5c5b56]">
						{article.sections.map((section) => (
							<li key={section.id}>
								<a
									className="transition-colors hover:text-[#141413] hover:underline"
									href={`#${section.id}`}
								>
									{section.heading}
								</a>
							</li>
						))}
					</ol>
				</nav>

				<div className="min-w-0 lg:col-start-1 lg:row-start-1">
					{article.sections.map((section) => (
						<section
							className="mb-12 scroll-mt-24"
							id={section.id}
							key={section.id}
						>
							<h2 className="mb-4 text-[clamp(1.6rem,3vw,2.2rem)] font-medium leading-[1.15] tracking-[-0.03em] text-[#141413]">
								{section.heading}
							</h2>
							<div className="space-y-4 text-[16px] leading-[1.75] text-[#3f3e3a]">
								{section.blocks.map((block, i) =>
									typeof block === "string" ? (
										<p key={i}>{block}</p>
									) : (
										<pre
											className="overflow-x-auto rounded-[18px] border border-[#141413]/12 bg-[#141413] p-5 font-mono text-[12.5px] leading-relaxed text-[#f6f4ef]"
											tabIndex={0}
											key={i}
										>
											<code>{block.swift}</code>
										</pre>
									),
								)}
							</div>
							{"source" in section && (
								<p className="mt-4 font-mono text-[11px] leading-relaxed text-[#5c5b56]">
									{section.source}
								</p>
							)}
						</section>
					))}

					<footer className="rounded-[22px] border border-[#141413]/9 bg-white p-6 leading-relaxed text-[#5c5b56] sm:p-7">
						<p className="text-[15.5px] leading-[1.7] text-[#3f3e3a]">
							{article.closing}
						</p>
						<ul className="mt-5 flex flex-wrap gap-3">
							{article.links.map((link) => (
								<li key={link.url}>
									<a
										href={link.url}
										className={
											link.primary
												? "inline-flex h-10 items-center rounded-full bg-[#141413] px-5 text-[13.5px] font-medium text-[#f6f4ef] transition-colors hover:bg-[#292927]"
												: "inline-flex h-10 items-center rounded-full border border-[#141413]/14 bg-[#f6f4ef]/60 px-4 text-[13.5px] font-medium text-[#141413] transition-colors hover:bg-[#f6f4ef]"
										}
									>
										{link.label}
									</a>
								</li>
							))}
						</ul>
					</footer>
				</div>
			</div>
		</article>
	);
}
