import type { Metadata } from "next";
import Link from "next/link";
import { StudioFooter, StudioHeader } from "@/components/layout/studio-shell";
import { products } from "@/lib/products";

export const metadata: Metadata = {
	title: "Subscribed | Ravix Studio",
	robots: { index: false },
};

export default function NewsletterConfirmed() {
	return (
		<div className="flex min-h-screen flex-col overflow-x-clip bg-[#f6f4ef] font-sans text-[#141413] selection:bg-[#141413] selection:text-[#f6f4ef]">
			<StudioHeader />
			<main className="mx-auto flex w-full max-w-[1200px] flex-1 items-center justify-center px-6 py-16 sm:px-8 sm:py-24">
				<div className="w-full max-w-xl rounded-[28px] border border-[#141413]/9 bg-white p-8 shadow-[0_8px_28px_rgba(20,20,19,0.04)] sm:p-10">
					<p className="font-mono text-[11px] uppercase tracking-[0.13em] text-[#5c5b56]">
						Ravix Studio / Newsletter
					</p>
					<h1 className="mt-4 text-[clamp(2.35rem,6vw,3.5rem)] font-medium leading-[1.03] tracking-[-0.04em] text-[#141413]">
						You&apos;re{" "}
						<em className="font-serif font-normal italic text-[#5c5b56]">
							subscribed.
						</em>
					</h1>
					<p className="mt-5 text-[15.5px] leading-[1.68] text-[#5c5b56]">
						Thanks for confirming. We&apos;ll email you when we ship something
						new, plus notes on how we build it.
					</p>
					<ul className="mt-8 border-y border-[#141413]/9">
						{products.map((product) => (
							<li
								key={product.name}
								className="flex items-baseline justify-between gap-4 border-b border-[#141413]/8 py-4 last:border-b-0"
							>
								<span className="font-medium text-[#141413]">
									{product.name}
								</span>
								{product.external ? (
									<a
										href={product.href}
										target="_blank"
										rel="noopener noreferrer"
										className="font-mono text-[13px] font-medium text-[#141413] underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
									>
										{product.cta} ↗
									</a>
								) : (
									<span className="font-mono text-[13px] text-[#5c5b56]">
										{product.status}
									</span>
								)}
							</li>
						))}
					</ul>
					<Link
						href="/"
						className="mt-8 inline-flex h-10 items-center rounded-full bg-[#141413] px-5 text-[13.5px] font-medium text-[#f6f4ef] transition-colors hover:bg-[#292927]"
					>
						← Back to ravixstudio.com
					</Link>
				</div>
			</main>
			<StudioFooter />
		</div>
	);
}
