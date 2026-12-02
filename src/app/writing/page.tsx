import type { Metadata } from "next";
import Link from "next/link";
import { keytoneArticle } from "@/lib/keytone-article";

const title = "Writing | Ravix Studio";
const description = "Engineering notes from Ravix Studio on how we design, build, and ship software.";

export const metadata: Metadata = {
	title,
	description,
	alternates: {
		canonical: "/writing",
		types: { "application/rss+xml": "/writing/rss.xml" },
	},
	openGraph: { title, description, type: "website", url: "/writing", siteName: "Ravix Studio", images: ["/og.png"] },
	twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};

export default function WritingIndex() {
	return (
		<>
			<header className="max-w-2xl">
				<p className="font-mono text-[11px] tracking-[0.13em] text-neutral-400 uppercase">Ravix Studio / Writing</p>
				<h1 className="mt-5 text-[clamp(3.25rem,8vw,5.5rem)] leading-[0.98] font-medium tracking-[-0.065em]">
					Notes from <em className="font-light text-blue-300">the build.</em>
				</h1>
				<p className="mt-6 max-w-md leading-relaxed text-neutral-300">{description}</p>
			</header>
			<section aria-label="Articles" className="mt-12 border-y border-white/15 sm:mt-16">
				<Link href={keytoneArticle.path} className="group grid gap-4 py-7 sm:grid-cols-[10rem_1fr_auto] sm:gap-6 sm:py-9">
					<p className="pt-1 font-mono text-[11px] tracking-[0.13em] text-blue-300 uppercase">Engineering / 01</p>
					<div>
						<h2 className="max-w-2xl text-[clamp(1.5rem,4vw,2.5rem)] leading-tight font-medium tracking-[-0.05em] group-hover:underline">
							{keytoneArticle.title}. {keytoneArticle.subtitle}
						</h2>
						<p className="mt-3 max-w-xl leading-relaxed text-neutral-300">{keytoneArticle.description}</p>
					</div>
					<span aria-hidden="true" className="text-2xl leading-none text-blue-300">↗</span>
				</Link>
			</section>
		</>
	);
}
