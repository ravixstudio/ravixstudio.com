import Link from "next/link";
import { RavixMark } from "@/components/icons/ravix-mark";

type StudioHeaderProps = {
	ctaHref?: string;
	ctaLabel?: string;
	homeAnchors?: boolean;
};

export function StudioHeader({
	ctaHref = "/work-with-us",
	ctaLabel = "Work with us →",
	homeAnchors = false,
}: StudioHeaderProps) {
	const productsHref = homeAnchors ? "#products" : "/#products";
	const consultancyHref = homeAnchors ? "#consultancy" : "/#consultancy";

	return (
		<header className="sticky top-0 z-40 border-b border-[#141413]/8 bg-[#f6f4ef]/88 backdrop-blur-md">
			<div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6 sm:px-8">
				<Link
					href="/"
					className="inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.02em] text-[#141413]"
				>
					<RavixMark className="h-7 w-7 shrink-0" />
					Ravix Studio
				</Link>

				<nav
					aria-label="Primary"
					className="hidden items-center gap-7 text-[14px] text-[#5c5b56] md:flex"
				>
					<Link
						href={productsHref}
						className="transition-colors hover:text-[#141413]"
					>
						Products
					</Link>
					<a
						href="https://github.com/ravixstudio"
						target="_blank"
						rel="noopener noreferrer"
						className="transition-colors hover:text-[#141413]"
					>
						Open Source
					</a>
					<Link
						href={consultancyHref}
						className="transition-colors hover:text-[#141413]"
					>
						Consultancy
					</Link>
					<Link
						href="/writing"
						className="transition-colors hover:text-[#141413]"
					>
						Writing
					</Link>
				</nav>

				<Link
					href={ctaHref}
					className="inline-flex h-9 items-center rounded-full bg-[#141413] px-4 text-[13px] font-medium text-[#f6f4ef] transition-colors hover:bg-[#2a2a28]"
				>
					{ctaLabel}
				</Link>
			</div>
		</header>
	);
}

type StudioFooterProps = {
	showRss?: boolean;
};

export function StudioFooter({ showRss = false }: StudioFooterProps) {
	return (
		<footer className="bg-[#141413] text-[#f6f4ef]">
			<div className="mx-auto max-w-[1200px] px-6 py-10 sm:px-8">
				<div className="flex flex-col items-start justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.11em] text-[#8f8d87] sm:flex-row sm:items-center">
					<Link href="/" className="inline-flex items-center gap-2.5 hover:text-[#f6f4ef]">
						<RavixMark className="h-6 w-6 shrink-0" onDark />
						© {new Date().getFullYear()} Ravix Studio
					</Link>
					<nav
						aria-label="Footer"
						className="flex flex-wrap items-center gap-4"
					>
						<Link href="/#products" className="hover:text-[#f6f4ef]">
							Products
						</Link>
						<a
							href="https://github.com/ravixstudio"
							target="_blank"
							rel="noopener noreferrer"
							className="hover:text-[#f6f4ef]"
						>
							Open Source
						</a>
						<Link href="/work-with-us" className="hover:text-[#f6f4ef]">
							Work with us
						</Link>
						<Link href="/writing" className="hover:text-[#f6f4ef]">
							Writing
						</Link>
						{showRss && (
							<a href="/writing/rss.xml" className="hover:text-[#f6f4ef]">
								RSS
							</a>
						)}
						<Link href="/pricing" className="hover:text-[#f6f4ef]">
							Pricing
						</Link>
						<Link href="/terms" className="hover:text-[#f6f4ef]">
							Terms
						</Link>
						<Link href="/privacy" className="hover:text-[#f6f4ef]">
							Privacy
						</Link>
						<Link href="/refunds" className="hover:text-[#f6f4ef]">
							Refunds
						</Link>
						<a
							href="mailto:hey@ravixstudio.com"
							className="hover:text-[#f6f4ef]"
						>
							hey@ravixstudio.com
						</a>
					</nav>
				</div>
			</div>
		</footer>
	);
}
