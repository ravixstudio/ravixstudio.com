"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { HeroCollage } from "@/components/sections/hero-collage";
import { ProductsSection } from "@/components/sections/products";
import { packages, type ServicePackage } from "@/app/work-with-us/packages";

function formatPackagePrice(pkg: ServicePackage) {
	const fmt = (n: number) => `$${n.toLocaleString("en-US")}`;
	return pkg.maxPrice
		? `${fmt(pkg.startingPrice)}–${fmt(pkg.maxPrice)}`
		: `From ${fmt(pkg.startingPrice)}`;
}

const PILLARS = [
	{
		num: "01 / PRODUCTS & SAAS",
		title: "Practical digital products",
		body: "Focused Mac utilities and SaaS tools built only when a problem is well understood — simple, reliable, and easy to adopt without unnecessary features.",
		footer: "KeyTone · KeyQuite · Moneta →",
		href: "#products",
		external: false,
	},
	{
		num: "02 / OPEN SOURCE",
		title: "Built in the open",
		body: "Maintainable open-source software with transparent decisions, clear documentation, and predictable behavior — treated as a core responsibility, never an afterthought.",
		footer: "GitHub & Community →",
		href: "https://github.com/ravixstudio",
		external: true,
	},
	{
		num: "03 / CONSULTANCY",
		title: "Technical partnership",
		body: "We partner with early-stage startups and SMEs to design, build, and scale production systems — owning technical execution so founders can focus on growth.",
		footer: "See packages & scope →",
		href: "/work-with-us",
		external: false,
	},
];

const VALUES = [
	{
		title: "Clarity",
		body: "Simple, understandable systems over clever complexity.",
	},
	{
		title: "Quality",
		body: "Production-ready engineering standards in every release.",
	},
	{
		title: "Openness",
		body: "Shared knowledge, public repos, and transparent work.",
	},
	{
		title: "Practicality",
		body: "Solving real operational problems over theoretical ones.",
	},
];

export default function Home() {
	const reduceMotion = useReducedMotion();
	const [email, setEmail] = useState("");
	const [status, setStatus] = useState<
		"idle" | "loading" | "success" | "error"
	>("idle");
	const [message, setMessage] = useState("");

	const fadeUp = (delay = 0) =>
		reduceMotion
			? {
					initial: false as const,
					animate: { opacity: 1, y: 0 },
					transition: { duration: 0 },
				}
			: {
					initial: { opacity: 0, y: 16 },
					whileInView: { opacity: 1, y: 0 },
					viewport: { once: true, amount: 0.2 },
					transition: {
						duration: 0.55,
						delay,
						ease: [0.16, 1, 0.3, 1] as const,
					},
				};

	const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		if (!email) return;
		setStatus("loading");
		setMessage("");

		try {
			const response = await fetch("/api/newsletter", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ email }),
			});
			const data = await response.json();
			if (response.ok) {
				setStatus("success");
				setMessage(
					data.message || "You're subscribed. We'll write when we ship.",
				);
				setEmail("");
			} else {
				setStatus("error");
				setMessage(data.error || "Something went wrong. Please try again.");
			}
		} catch {
			setStatus("error");
			setMessage("Unable to subscribe right now. Please try again.");
		}
	};

	return (
		<div className="min-h-screen overflow-x-clip bg-[#f6f4ef] text-[#141413]">
			<a
				href="#main"
				className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#141413] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#f6f4ef]"
			>
				Skip to content
			</a>
			{/* Sticky Navigation */}
			<header className="sticky top-0 z-40 border-b border-[#141413]/8 bg-[#f6f4ef]/88 backdrop-blur-md">
				<div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6 sm:px-8">
					<Link
						href="/"
						className="inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.02em] text-[#141413]"
					>
						<span className="inline-flex gap-1" aria-hidden="true">
							<span className="h-1.5 w-1.5 rounded-full bg-[#b94728]" />
							<span className="h-1.5 w-1.5 rounded-full bg-[#2d5284]" />
							<span className="h-1.5 w-1.5 rounded-full bg-[#0e5c3f]" />
						</span>
						Ravix Studio
					</Link>

					<nav
						aria-label="Primary"
						className="hidden items-center gap-7 text-[14px] text-[#5c5b56] md:flex"
					>
						<a
							href="#products"
							className="transition-colors hover:text-[#141413]"
						>
							Products
						</a>
						<a
							href="#agenda"
							className="transition-colors hover:text-[#141413]"
						>
							Open Source
						</a>
						<a
							href="#consultancy"
							className="transition-colors hover:text-[#141413]"
						>
							Consultancy
						</a>
						<Link
							href="/writing"
							className="transition-colors hover:text-[#141413]"
						>
							Writing
						</Link>
					</nav>

					<Link
						href="/work-with-us"
						className="inline-flex h-9 items-center rounded-full bg-[#141413] px-4 text-[13px] font-medium text-[#f6f4ef] transition-colors hover:bg-[#2a2a28]"
					>
						Work with us →
					</Link>
				</div>
			</header>

			<main id="main">
				{/* Hero */}
				<section className="mx-auto max-w-[1200px] px-6 pt-14 pb-16 sm:px-8 lg:pt-20 lg:pb-24">
					<div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
						<div>
							<motion.p
								{...fadeUp(0)}
								className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.13em] text-[#5c5b56]"
							>
								<span className="h-1.5 w-1.5 rounded-full bg-[#b94728]" />
								Products · Open Source · Technical Consultancy
							</motion.p>

							<motion.h1
								{...fadeUp(0.06)}
								className="mt-5 text-[48px] font-medium leading-[0.98] tracking-[-0.045em] text-[#141413] sm:text-[64px] lg:text-[74px]"
							>
								Software that
								<br />
								removes{" "}
								<span className="font-serif text-[1.08em] font-normal italic tracking-[-0.02em] text-[#3a3936]">
									friction.
								</span>
							</motion.h1>

							<motion.p
								{...fadeUp(0.12)}
								className="mt-6 max-w-[46ch] text-[16.5px] leading-[1.65] text-[#5c5b56] sm:text-[17.5px]"
							>
								Many good ideas struggle because building and maintaining
								technology is complex and fragmented. Ravix Studio designs,
								builds, and supports practical digital systems — through our own
								products, open-source engineering, and hands-on technical
								consultancy.
							</motion.p>

							<motion.div
								{...fadeUp(0.18)}
								className="mt-8 flex flex-wrap items-center gap-3"
							>
								<a
									href="#products"
									className="inline-flex h-11 items-center gap-2 rounded-full bg-[#141413] px-5 text-[14px] font-medium text-[#f6f4ef] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#292927]"
								>
									Explore our products ↓
								</a>
								<Link
									href="/work-with-us"
									className="inline-flex h-11 items-center rounded-full border border-[#141413]/14 bg-white/80 px-5 text-[14px] font-medium text-[#141413] transition-colors hover:bg-white"
								>
									Partner with us
								</Link>
							</motion.div>
						</div>

						<HeroCollage />
					</div>
				</section>

				{/* Agenda & Reinforcing Engine */}
				<section
					id="agenda"
					className="border-y border-[#141413]/9 bg-[#f6f4ef] py-16 lg:py-24"
				>
					<div className="mx-auto max-w-[1200px] px-6 sm:px-8">
						<div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
							<motion.div {...fadeUp(0)}>
								<p className="font-mono text-[11px] uppercase tracking-[0.13em] text-[#5c5b56]">
									How Ravix Studio works
								</p>
								<h2 className="mt-3 text-[34px] font-medium leading-[1.06] tracking-[-0.035em] text-[#141413] sm:text-[44px]">
									Three aligned fronts.
									<br />
									One reinforcing engine.
								</h2>
							</motion.div>
							<motion.p
								{...fadeUp(0.08)}
								className="text-[15.5px] leading-[1.68] text-[#5c5b56]"
							>
								None of these areas exist in isolation. Open source raises our
								engineering bar, products fund long-term independence, and
								consultancy keeps us grounded in real business problems.
							</motion.p>
						</div>

						<div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
							{PILLARS.map((pillar, i) => (
								<motion.div
									key={pillar.num}
									{...fadeUp(0.06 * i)}
									className="flex flex-col justify-between rounded-[22px] border border-[#141413]/9 bg-white p-7 shadow-[0_8px_24px_rgba(20,20,19,0.03)]"
								>
									<div>
										<span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5c5b56]">
											{pillar.num}
										</span>
										<h3 className="mt-3 text-[21px] font-medium tracking-[-0.025em] text-[#141413]">
											{pillar.title}
										</h3>
										<p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#5c5b56]">
											{pillar.body}
										</p>
									</div>
									{pillar.href.startsWith("/") ? (
										<Link
											href={pillar.href}
											className="mt-6 inline-block font-mono text-[11.5px] font-medium text-[#141413] underline-offset-4 hover:underline"
										>
											{pillar.footer}
										</Link>
									) : (
										<a
											href={pillar.href}
											target={pillar.external ? "_blank" : undefined}
											rel={pillar.external ? "noopener noreferrer" : undefined}
											className="mt-6 inline-block font-mono text-[11.5px] font-medium text-[#141413] underline-offset-4 hover:underline"
										>
											{pillar.footer}
										</a>
									)}
								</motion.div>
							))}
						</div>
					</div>
				</section>

				{/* Product Exhibition Chapters */}
				<ProductsSection />

				{/* Values & Technical Consultancy */}
				<section
					id="consultancy"
					className="border-t border-[#141413]/9 py-16 lg:py-24"
				>
					<div className="mx-auto max-w-[1200px] px-6 sm:px-8">
						<div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
							<motion.div {...fadeUp(0)}>
								<p className="font-mono text-[11px] uppercase tracking-[0.13em] text-[#5c5b56]">
									Studio values &amp; consultancy
								</p>
								<h2 className="mt-3 text-[34px] font-medium leading-[1.06] tracking-[-0.035em] text-[#141413] sm:text-[42px]">
									Usefulness, sustainability, and trust.
								</h2>
								<p className="mt-4 max-w-[44ch] text-[15.5px] leading-[1.68] text-[#5c5b56]">
									Based in India, partnering with startups and product teams
									worldwide. Need a dependable technical partner for your product
									or open-source stack?
								</p>
								<div className="mt-7 flex flex-wrap items-center gap-4">
									<Link
										href="/work-with-us"
										className="inline-flex h-11 items-center gap-2 rounded-full bg-[#141413] px-5 text-[14px] font-medium text-[#f6f4ef] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#292927]"
									>
										Start a conversation →
									</Link>
									<a
										href="mailto:hey@ravixstudio.com"
										className="font-mono text-[12px] text-[#5c5b56] underline underline-offset-4 transition-colors hover:text-[#141413]"
									>
										or hey@ravixstudio.com
									</a>
								</div>
							</motion.div>

							<div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
								{VALUES.map((item, i) => (
									<motion.div
										key={item.title}
										{...fadeUp(0.05 * i)}
										className="rounded-[18px] border border-[#141413]/9 bg-white p-6"
									>
										<h3 className="text-[16px] font-semibold tracking-[-0.015em] text-[#141413]">
											{item.title}
										</h3>
										<p className="mt-1.5 text-[14px] leading-[1.58] text-[#5c5b56]">
											{item.body}
										</p>
									</motion.div>
								))}
							</div>
						</div>

						{/* Consultancy packages preview */}
						<motion.div
							{...fadeUp(0.1)}
							className="mt-12 rounded-[24px] border border-[#141413]/9 bg-white p-6 sm:p-8"
						>
							<div className="flex flex-col justify-between gap-4 border-b border-[#141413]/8 pb-6 sm:flex-row sm:items-end">
								<div>
									<p className="font-mono text-[11px] uppercase tracking-[0.13em] text-[#5c5b56]">
										Client services · Packages
									</p>
									<h3 className="mt-2 text-[24px] font-medium tracking-[-0.03em] text-[#141413] sm:text-[28px]">
										A clear place to start.
									</h3>
									<p className="mt-1.5 text-[14px] text-[#5c5b56]">
										Prices are estimates — we&apos;ll talk through your project
										and agree on the exact price together before work begins.
									</p>
								</div>
								<Link
									href="/work-with-us"
									className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-[#141413] px-5 text-[13.5px] font-medium text-[#f6f4ef] transition-colors hover:bg-[#292927]"
								>
									View packages &amp; enquire →
								</Link>
							</div>

							<div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
								{packages.map((pkg) => (
									<Link
										key={pkg.title}
										href="/work-with-us"
										className="group flex flex-col justify-between rounded-[18px] border border-[#141413]/9 bg-[#f6f4ef]/60 p-5 transition-colors hover:border-[#141413]/20 hover:bg-[#f6f4ef]"
									>
										<div>
											<p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#5c5b56]">
												{pkg.timeline}
											</p>
											<h4 className="mt-2 text-[17px] font-semibold tracking-[-0.02em] text-[#141413] group-hover:underline">
												{pkg.title}
											</h4>
										</div>
										<p className="mt-4 font-mono text-[18px] font-medium tracking-[-0.02em] text-[#141413]">
											{formatPackagePrice(pkg)}
										</p>
									</Link>
								))}
							</div>
						</motion.div>
					</div>
				</section>
			</main>

			{/* Dark Charcoal Dispatch Footer */}
			<footer id="dispatch" className="bg-[#141413] text-[#f6f4ef]">
				<div className="mx-auto max-w-[1200px] px-6 py-16 sm:px-8 lg:py-20">
					<div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1fr_auto]">
						<div>
							<h2 className="text-[36px] font-medium leading-[1.06] tracking-[-0.035em] sm:text-[46px]">
								Notes when we ship
								<br />
								something{" "}
								<span className="font-serif font-normal italic text-[#d5d2c8]">
									useful.
								</span>
							</h2>
							<p className="mt-3 max-w-[42ch] text-[14.5px] leading-relaxed text-[#a6a49d]">
								Release notes, open-source updates, and engineering writeups —
								never spam.
							</p>
						</div>

						<div className="w-full lg:w-auto">
							<form
								onSubmit={handleSubmit}
								className="flex flex-col gap-2.5 sm:flex-row"
							>
								<label htmlFor="dispatch-email" className="sr-only">
									Email address
								</label>
								<input
									id="dispatch-email"
									type="email"
									required
									value={email}
									onChange={(e) => setEmail(e.target.value)}
									placeholder="you@domain.com"
									disabled={status === "loading"}
									className="h-12 w-full rounded-full border border-white/15 bg-white/8 px-5 text-[14px] text-[#f6f4ef] placeholder:text-[#8f8d87] focus:border-white/40 focus:outline-none sm:w-[270px]"
								/>
								<button
									type="submit"
									disabled={status === "loading"}
									className="h-12 shrink-0 cursor-pointer rounded-full bg-[#f6f4ef] px-6 text-[14px] font-semibold text-[#141413] transition-colors hover:bg-white disabled:opacity-60"
								>
									{status === "loading" ? "Subscribing…" : "Subscribe"}
								</button>
							</form>
							{message && (
								<p
									role="status"
									className={`mt-2.5 text-[13px] ${
										status === "error" ? "text-red-300" : "text-emerald-300"
									}`}
								>
									{message}
								</p>
							)}
						</div>
					</div>

					<div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 font-mono text-[11px] uppercase tracking-[0.11em] text-[#8f8d87] sm:flex-row sm:items-center">
						<span>© {new Date().getFullYear()} Ravix Studio</span>
						<div className="flex flex-wrap items-center gap-4">
							<a href="#products" className="hover:text-[#f6f4ef]">
								Products
							</a>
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
							<a
								href="mailto:hey@ravixstudio.com"
								className="hover:text-[#f6f4ef]"
							>
								hey@ravixstudio.com
							</a>
						</div>
					</div>
				</div>
			</footer>
		</div>
	);
}
