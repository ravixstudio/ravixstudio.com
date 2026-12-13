"use client";

import Image from "next/image";
import { useRef } from "react";
import {
	motion,
	useReducedMotion,
	useScroll,
	useSpring,
	useTransform,
} from "motion/react";
import { products, type Product } from "@/lib/products";

function ProductChapter({
	product,
	reversed,
}: {
	product: Product;
	reversed: boolean;
}) {
	const sectionRef = useRef<HTMLElement>(null);
	const reduceMotion = useReducedMotion();

	const { scrollYProgress } = useScroll({
		target: sectionRef,
		offset: ["start end", "end start"],
	});

	const smooth = useSpring(scrollYProgress, {
		stiffness: 110,
		damping: 26,
		mass: 0.4,
	});

	const iconY = useTransform(smooth, [0, 1], [14, -14]);
	const iconRotate = useTransform(
		smooth,
		[0, 1],
		reversed ? [8, -8] : [-8, 8],
	);
	const visualY = useTransform(smooth, [0, 1], [22, -22]);
	const secondaryLayerY = useTransform(smooth, [0, 1], [36, -34]);

	const copyBlock = (
		<div className="flex flex-col justify-center">
			<div className="flex flex-wrap items-center gap-2.5">
				<span className="font-mono text-[11px] uppercase tracking-[0.13em] text-[#5c5b56]">
					{product.index} · {product.platform}
				</span>
				{product.status === "coming-soon" && (
					<span className="inline-flex items-center gap-1.5 rounded-full border border-[#0e5c3f]/25 bg-[#0e5c3f]/8 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.09em] text-[#0e5c3f]">
						<span className="h-1.5 w-1.5 rounded-full bg-[#0e5c3f]" />
						Coming soon
					</span>
				)}
			</div>

			<div className="mt-4 flex items-center gap-3.5">
				<motion.div
					style={reduceMotion ? undefined : { y: iconY, rotate: iconRotate }}
					className="shrink-0"
				>
					{product.id === "keytone" && (
						<Image
							src="/showcase/keytone-icon.png"
							alt="KeyTone icon"
							width={44}
							height={44}
							className="h-11 w-11 rounded-[12px] shadow-[0_8px_20px_rgba(20,20,19,0.14)]"
						/>
					)}
					{product.id === "keyquite" && (
						<Image
							src="/showcase/keyquite-icon.png"
							alt="KeyQuite icon"
							width={44}
							height={44}
							className="h-11 w-11 rounded-[12px] shadow-[0_8px_20px_rgba(20,20,19,0.14)]"
						/>
					)}
					{product.id === "moneta" && (
						<Image
							src="/showcase/moneta-icon.png"
							alt="Moneta icon"
							width={44}
							height={44}
							className="h-11 w-11 rounded-[12px] shadow-[0_8px_20px_rgba(20,20,19,0.14)]"
						/>
					)}
				</motion.div>
				<h3 className="text-[28px] font-semibold tracking-[-0.03em] text-[#141413]">
					{product.name}
				</h3>
			</div>

			<h4 className="mt-3.5 text-[32px] font-medium leading-[1.08] tracking-[-0.035em] text-[#141413] sm:text-[40px]">
				{product.tagline}
			</h4>

			<p className="mt-4 max-w-[44ch] text-[15.5px] leading-[1.68] text-[#5c5b56]">
				{product.description}
			</p>

			<div className="mt-7 flex flex-wrap items-center gap-3">
				<a
					href={product.href}
					target="_blank"
					rel="noopener noreferrer"
					className="inline-flex h-11 items-center gap-2 rounded-full bg-[#141413] px-5 text-[14px] font-medium text-[#f6f4ef] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#292927]"
				>
					{product.cta}
					<span aria-hidden="true">↗</span>
				</a>
				<a
					href={product.secondaryHref}
					target="_blank"
					rel="noopener noreferrer"
					className="inline-flex h-11 items-center rounded-full border border-[#141413]/14 bg-white/80 px-5 text-[14px] font-medium text-[#141413] transition-colors hover:bg-white"
				>
					{product.secondaryCta}
				</a>
			</div>
		</div>
	);

	const visualBlock = (
		<motion.div
			style={reduceMotion ? undefined : { y: visualY }}
			className="relative overflow-hidden rounded-[26px] border border-[#141413]/9 p-4 sm:p-6"
			aria-label={`${product.name} visual showcase`}
		>
			{/* Surface tint */}
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0"
				style={{
					background:
						product.id === "keytone"
							? "linear-gradient(145deg, #f0ece2 0%, #e4decf 100%)"
							: product.id === "keyquite"
								? "linear-gradient(145deg, #edf2fa 0%, #dde6f3 100%)"
								: "linear-gradient(145deg, #f2efe6 0%, #e5e1d4 100%)",
				}}
			/>

			{product.id === "keytone" && (
				<div className="relative grid grid-cols-1 items-center gap-4 sm:grid-cols-[1.06fr_0.94fr]">
					<Image
						src="/showcase/keytone-hero.png"
						alt="KeyTone mechanical keycaps visual"
						width={720}
						height={640}
						className="h-auto w-full rounded-[16px] shadow-[0_22px_48px_rgba(20,20,19,0.14)]"
					/>
					<motion.div
						style={reduceMotion ? undefined : { y: secondaryLayerY }}
						className="overflow-hidden rounded-[16px] shadow-[0_22px_48px_rgba(20,20,19,0.14)]"
					>
						<Image
							src="/showcase/keytone-playground.png"
							alt="KeyTone interactive sound playground"
							width={720}
							height={520}
							className="h-auto w-full rounded-[16px]"
						/>
					</motion.div>
				</div>
			)}

			{product.id === "keyquite" && (
				<div className="relative">
					<Image
						src="/showcase/keyquite-showcase.png"
						alt="KeyQuite macOS menu bar auto-mute during calls"
						width={1120}
						height={700}
						className="h-auto w-full rounded-[16px] shadow-[0_22px_48px_rgba(20,20,19,0.14)]"
					/>
				</div>
			)}

			{product.id === "moneta" && (
				<div className="relative">
					<Image
						src="/showcase/moneta-showcase.png"
						alt="Moneta payment dashboard, polite follow-up draft, and ledger summary preview"
						width={1120}
						height={700}
						className="h-auto w-full rounded-[16px] shadow-[0_22px_48px_rgba(20,20,19,0.14)]"
					/>
					<div className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-[#0e5c3f]/25 bg-white/92 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.09em] text-[#0e5c3f] shadow-sm backdrop-blur-sm">
						<span className="h-1.5 w-1.5 rounded-full bg-[#0e5c3f]" />
						Preview · Coming soon
					</div>
				</div>
			)}
		</motion.div>
	);

	return (
		<article
			ref={sectionRef}
			className="grid grid-cols-1 items-center gap-10 border-t border-[#141413]/9 py-16 first:border-t-0 first:pt-0 lg:grid-cols-12 lg:gap-12 lg:py-20"
		>
			{reversed ? (
				<>
					<div className="order-2 lg:order-1 lg:col-span-7">{visualBlock}</div>
					<div className="order-1 lg:order-2 lg:col-span-5">{copyBlock}</div>
				</>
			) : (
				<>
					<div className="lg:col-span-5">{copyBlock}</div>
					<div className="lg:col-span-7">{visualBlock}</div>
				</>
			)}
		</article>
	);
}

export function ProductsSection() {
	return (
		<section id="products" aria-label="Ravix Studio products" className="mx-auto max-w-[1200px] px-6 py-10 sm:px-8 lg:py-16">
			{products.map((product, index) => (
				<ProductChapter
					key={product.id}
					product={product}
					reversed={index % 2 === 1}
				/>
			))}
		</section>
	);
}
