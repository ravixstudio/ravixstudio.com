import type { Metadata } from "next";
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
	twitter: { card: "summary_large_image", title, description: article.description, images: ["/og.png"] },
};

export default function KeyToneArticle() {
	return (
		<article>
			<header className="max-w-4xl border-b border-white/15 pb-9 sm:pb-12">
				<p className="font-mono text-[11px] tracking-[0.13em] text-neutral-400 uppercase">Engineering / KeyTone</p>
				<h1 className="mt-5 text-[clamp(2.5rem,6.2vw,5.5rem)] leading-[1.02] font-medium tracking-[-0.065em]">
					{article.title}.{" "}
					<em className="font-light text-blue-300">{article.subtitle}</em>
				</h1>
				<p className="mt-6 max-w-[65ch] text-lg leading-relaxed text-neutral-300">{article.lead}</p>
				<p className="mt-6 font-mono text-[11px] tracking-[0.13em] text-neutral-400 uppercase">By Ravix Studio</p>
			</header>
			<div className="mt-9 grid items-start gap-10 lg:grid-cols-[minmax(0,43rem)_minmax(0,1fr)] lg:gap-14">
				<nav aria-label="On this page" className="rounded-xl border border-white/15 p-5 lg:sticky lg:top-8 lg:col-start-2 lg:row-start-1">
					<p className="font-mono text-[11px] tracking-[0.13em] text-blue-300 uppercase">On this page</p>
					<ol className="mt-3 space-y-2 text-sm leading-relaxed text-neutral-300">
						{article.sections.map((section) => (
							<li key={section.id}>
								<a className="hover:text-white hover:underline" href={`#${section.id}`}>{section.heading}</a>
							</li>
						))}
					</ol>
				</nav>
				<div className="min-w-0 lg:col-start-1 lg:row-start-1">
					{article.sections.map((section) => (
						<section className="mb-11 scroll-mt-6" id={section.id} key={section.id}>
							<h2 className="mb-4 text-[clamp(1.75rem,3.4vw,2.5rem)] leading-tight font-medium tracking-[-0.05em]">{section.heading}</h2>
							<div className="space-y-4 text-base leading-[1.7] text-neutral-300">
								{section.blocks.map((block, i) => (
									typeof block === "string" ? <p key={i}>{block}</p> : (
										<pre className="overflow-x-auto rounded-xl border border-white/15 bg-white/5 p-4 font-mono text-xs leading-relaxed text-blue-100" tabIndex={0} key={i}>
											<code>{block.swift}</code>
										</pre>
									)
								))}
							</div>
							{"source" in section && (
								<p className="mt-4 font-mono text-[11px] leading-relaxed text-neutral-400">{section.source}</p>
							)}
						</section>
					))}
					<footer className="border-t border-white/15 pt-7 leading-relaxed text-neutral-300">
						<p>{article.closing}</p>
						<ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
							{article.links.map((link) => (
								<li key={link.url}>
									<a
										href={link.url}
										className={`underline underline-offset-4 hover:text-white ${link.primary ? "font-medium text-blue-300" : "text-neutral-300"}`}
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
