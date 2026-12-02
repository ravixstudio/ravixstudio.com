import Link from "next/link";
import { LogoFullLight } from "@/components/icons";

export default function WritingLayout({ children }: { children: React.ReactNode }) {
	return (
		<div className="min-h-screen bg-[#0a0a0a] font-sans text-[#f7f7f4]">
			<header className="border-b border-white/15">
				<nav aria-label="Studio" className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-6 py-5 sm:px-10">
					<Link href="/" aria-label="Ravix Studio home">
						<LogoFullLight className="h-8 w-auto" />
					</Link>
					<Link href="/writing" className="font-mono text-[11px] tracking-[0.13em] uppercase underline decoration-white/40 underline-offset-4 hover:decoration-white">
						Writing
					</Link>
				</nav>
			</header>
			<main className="mx-auto max-w-[1200px] px-6 pt-14 pb-20 sm:px-10 sm:pt-20">
				{children}
			</main>
			<footer className="border-t border-white/15">
				<div className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-6 py-6 font-mono text-[11px] tracking-[0.13em] text-neutral-400 uppercase sm:px-10">
					<Link href="/" className="hover:text-white">Ravix Studio</Link>
					<a href="/writing/rss.xml" className="underline underline-offset-4 hover:text-white">RSS</a>
				</div>
			</footer>
		</div>
	);
}
