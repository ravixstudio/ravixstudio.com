import type { Metadata } from "next";
import Link from "next/link";
import { keytoneArticle } from "@/lib/keytone-article";

const title = "Writing | Ravix Studio";
const description =
	"Engineering notes from Ravix Studio on how we design, build, and ship software.";

export const metadata: Metadata = {
	title,
	description,
	alternates: {
		canonical: "/writing",
		types: { "application/rss+xml": "/writing/rss.xml" },
	},
	openGraph: {
		title,
		description,
		type: "website",
		url: "/writing",
		siteName: "Ravix Studio",
		images: ["/og.png"],
	},
	twitter: {
		card: "summary_large_image",
		title,
		description,
		images: ["/og.png"],
	},
};

export default function WritingIndex() {
	return (
		<>
			<header className="max-w-2xl">
				<p className="font-mono text-[11px] uppercase tracking-[0.13em] text-[#5c5b56]">
					Ravix Studio / Writing
				</p>
				<h1 className="mt-4 text-[clamp(2.85rem,6.5vw,4.75rem)] font-medium leading-[1.01] tracking-[-0.04em] text-[#141413]">
					Notes from{" "}
					<em className="font-serif font-normal italic text-[#5c5b56]">
						the build.
					</em>
				</h1>
				<p className="mt-5 max-w-[48ch] text-[16.5px] leading-[1.68] text-[#5c5b56]">
					{description}
				</p>
			</header>

			<section aria-label="Articles" className="mt-12 sm:mt-14">
				<Link
					href={keytoneArticle.path}
					className="group grid gap-4 rounded-[24px] border border-[#141413]/9 bg-white p-7 shadow-[0_8px_24px_rgba(20,20,19,0.03)] transition-colors hover:border-[#141413]/20 sm:grid-cols-[10rem_1fr_auto] sm:gap-6 sm:p-9"
				>
					<p className="pt-1 font-mono text-[11px] uppercase tracking-[0.13em] text-[#5c5b56]">
						Engineering / 01
					</p>
					<div>
						<h2 className="max-w-2xl text-[clamp(1.45rem,3.4vw,2.15rem)] font-medium leading-[1.14] tracking-[-0.03em] text-[#141413] group-hover:underline">
							{keytoneArticle.title}. {keytoneArticle.subtitle}
						</h2>
						<p className="mt-3 max-w-xl text-[15px] leading-[1.68] text-[#5c5b56]">
							{keytoneArticle.description}
						</p>
					</div>
					<span
						aria-hidden="true"
						className="text-xl leading-none text-[#141413] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
					>
						↗
					</span>
				</Link>
			</section>
		</>
	);
}
