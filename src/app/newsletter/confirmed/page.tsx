import type { Metadata } from "next";
import Link from "next/link";
import { products } from "@/lib/products";

export const metadata: Metadata = {
	title: "Subscribed | Ravix Studio",
	robots: { index: false },
};

export default function NewsletterConfirmed() {
	return (
		<main className="flex min-h-screen items-center justify-center bg-black px-5 py-16 text-white">
			<div className="w-full max-w-xl">
				<p className="font-mono text-[11px] tracking-[0.13em] text-neutral-400 uppercase">
					Ravix Studio / Newsletter
				</p>
				<h1 className="mt-5 text-[clamp(2.5rem,7vw,4rem)] leading-[1.02] font-medium tracking-[-0.05em]">
					You&apos;re <em className="font-light text-blue-300">subscribed.</em>
				</h1>
				<p className="mt-6 leading-relaxed text-neutral-300">
					Thanks for confirming. We&apos;ll email you when we ship something new, plus notes on how we build it.
				</p>
				<ul className="mt-10 border-y border-white/15">
					{products.map((product) => (
						<li key={product.name} className="flex items-baseline justify-between gap-4 border-b border-white/10 py-4 last:border-b-0">
							<span className="font-medium">{product.name}</span>
							{product.external ? (
								<a
									href={product.href}
									target="_blank"
									rel="noopener"
									className="font-mono text-sm text-blue-300 hover:underline focus-visible:underline focus-visible:outline-none"
								>
									{product.cta} ↗
								</a>
							) : (
								<span className="font-mono text-sm text-neutral-400">{product.status}</span>
							)}
						</li>
					))}
				</ul>
				<Link
					href="/"
					className="mt-10 inline-block font-mono text-sm text-neutral-300 hover:text-white hover:underline focus-visible:underline focus-visible:outline-none"
				>
					← back to ravixstudio.com
				</Link>
			</div>
		</main>
	);
}
