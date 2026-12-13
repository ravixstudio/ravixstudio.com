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

export function HeroCollage() {
	const containerRef = useRef<HTMLDivElement>(null);
	const reduceMotion = useReducedMotion();

	const { scrollYProgress } = useScroll({
		target: containerRef,
		offset: ["start start", "end start"],
	});

	const smoothProgress = useSpring(scrollYProgress, {
		stiffness: 110,
		damping: 26,
		mass: 0.4,
	});

	// Scroll-driven card parallax
	const ktCardY = useTransform(smoothProgress, [0, 1], [0, -34]);
	const ktCardRotate = useTransform(smoothProgress, [0, 1], [-1, -3.5]);

	const kqCardY = useTransform(smoothProgress, [0, 1], [0, -64]);
	const kqCardX = useTransform(smoothProgress, [0, 1], [0, 10]);
	const kqCardRotate = useTransform(smoothProgress, [0, 1], [1.2, 3.2]);

	const mnCardY = useTransform(smoothProgress, [0, 1], [0, -18]);
	const mnCardX = useTransform(smoothProgress, [0, 1], [0, -8]);
	const mnCardRotate = useTransform(smoothProgress, [0, 1], [0.4, -1.4]);

	// Scroll-driven floating app icons (orionedits.com-inspired scroll icon drift)
	const ktIconY = useTransform(smoothProgress, [0, 1], [0, -68]);
	const ktIconX = useTransform(smoothProgress, [0, 1], [0, -12]);
	const ktIconRotate = useTransform(smoothProgress, [0, 1], [-6, -18]);

	const kqIconY = useTransform(smoothProgress, [0, 1], [0, -80]);
	const kqIconX = useTransform(smoothProgress, [0, 1], [0, 12]);
	const kqIconRotate = useTransform(smoothProgress, [0, 1], [6, 18]);

	const mnIconY = useTransform(smoothProgress, [0, 1], [0, 38]);
	const mnIconX = useTransform(smoothProgress, [0, 1], [0, -10]);
	const mnIconRotate = useTransform(smoothProgress, [0, 1], [-5, 10]);

	return (
		<div
			ref={containerRef}
			className="relative mx-auto h-[380px] w-full max-w-[580px] sm:h-[460px] lg:h-[490px]"
			aria-label="Ravix Studio product showcase collage"
		>
			{/* Floating KeyTone App Icon */}
			<motion.div
				style={
					reduceMotion
						? undefined
						: { y: ktIconY, x: ktIconX, rotate: ktIconRotate }
				}
				initial={reduceMotion ? false : { opacity: 0, scale: 0.85, y: 12 }}
				animate={{ opacity: 1, scale: 1, y: 0 }}
				transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
				className="pointer-events-none absolute -top-4 -left-2 z-20 flex items-center gap-2 rounded-2xl border border-[#141413]/10 bg-white/95 p-1.5 pr-3 shadow-[0_14px_32px_rgba(20,20,19,0.12)] backdrop-blur-md sm:-left-5"
			>
				<Image
					src="/showcase/keytone-icon.png"
					alt=""
					width={36}
					height={36}
					className="h-9 w-9 rounded-[10px] shadow-sm"
				/>
				<div className="leading-tight">
					<p className="text-[11px] font-semibold tracking-tight text-[#141413]">
						KeyTone
					</p>
					<p className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#5c5b56]">
						macOS
					</p>
				</div>
			</motion.div>

			{/* Floating KeyQuite App Icon */}
			<motion.div
				style={
					reduceMotion
						? undefined
						: { y: kqIconY, x: kqIconX, rotate: kqIconRotate }
				}
				initial={reduceMotion ? false : { opacity: 0, scale: 0.85, y: 12 }}
				animate={{ opacity: 1, scale: 1, y: 0 }}
				transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
				className="pointer-events-none absolute -top-3 right-1 z-20 flex items-center gap-2 rounded-2xl border border-[#141413]/10 bg-white/95 p-1.5 pr-3 shadow-[0_14px_32px_rgba(20,20,19,0.12)] backdrop-blur-md sm:-right-3"
			>
				<Image
					src="/showcase/keyquite-icon.png"
					alt=""
					width={36}
					height={36}
					className="h-9 w-9 rounded-[10px] shadow-sm"
				/>
				<div className="leading-tight">
					<p className="text-[11px] font-semibold tracking-tight text-[#141413]">
						KeyQuite
					</p>
					<p className="font-mono text-[9.5px] tracking-[0.04em] text-[#2d5284]">
						3ms mute
					</p>
				</div>
			</motion.div>

			{/* Floating Moneta App Icon */}
			<motion.div
				style={
					reduceMotion
						? undefined
						: { y: mnIconY, x: mnIconX, rotate: mnIconRotate }
				}
				initial={reduceMotion ? false : { opacity: 0, scale: 0.85, y: 12 }}
				animate={{ opacity: 1, scale: 1, y: 0 }}
				transition={{ duration: 0.65, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
				className="pointer-events-none absolute bottom-4 left-[22%] z-20 flex items-center gap-2 rounded-2xl border border-[#0e5c3f]/20 bg-white/95 p-1.5 pr-3 shadow-[0_14px_32px_rgba(20,20,19,0.11)] backdrop-blur-md sm:bottom-5 sm:left-[26%]"
			>
				<Image
					src="/showcase/moneta-icon.png"
					alt=""
					width={36}
					height={36}
					className="h-9 w-9 rounded-[10px] shadow-sm"
				/>
				<div className="leading-tight">
					<p className="text-[11px] font-semibold tracking-tight text-[#141413]">
						Moneta
					</p>
					<p className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#0e5c3f]">
						Coming soon
					</p>
				</div>
			</motion.div>

			{/* Card 1: KeyTone */}
			<motion.div
				style={
					reduceMotion
						? undefined
						: { y: ktCardY, rotate: ktCardRotate }
				}
				initial={reduceMotion ? false : { opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
				className="absolute top-3 left-0 z-10 w-[59%] overflow-hidden rounded-[22px] border border-[#141413]/10 bg-white p-2 shadow-[0_28px_68px_rgba(20,20,19,0.13)]"
			>
				<Image
					src="/showcase/keytone-hero.png"
					alt="KeyTone mechanical keyboard app for macOS"
					width={720}
					height={640}
					priority
					className="h-auto w-full rounded-[15px] object-cover"
				/>
			</motion.div>

			{/* Card 2: KeyQuite */}
			<motion.div
				style={
					reduceMotion
						? undefined
						: { y: kqCardY, x: kqCardX, rotate: kqCardRotate }
				}
				initial={reduceMotion ? false : { opacity: 0, y: 24 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
				className="absolute top-6 right-0 z-10 w-[52%] overflow-hidden rounded-[22px] border border-[#141413]/10 bg-white p-1.5 shadow-[0_28px_68px_rgba(20,20,19,0.14)]"
			>
				<Image
					src="/showcase/keyquite-showcase.png"
					alt="KeyQuite macOS menu bar auto-mute during calls"
					width={1120}
					height={700}
					priority
					className="h-auto w-full rounded-[15px] object-cover"
				/>
			</motion.div>

			{/* Card 3: Moneta (Coming Soon) */}
			<motion.div
				style={
					reduceMotion
						? undefined
						: { y: mnCardY, x: mnCardX, rotate: mnCardRotate }
				}
				initial={reduceMotion ? false : { opacity: 0, y: 28 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
				className="absolute right-3 bottom-1 z-10 w-[62%] overflow-hidden rounded-[22px] border border-[#141413]/10 bg-white p-1.5 shadow-[0_30px_72px_rgba(20,20,19,0.14)] sm:right-4"
			>
				<div className="relative">
					<Image
						src="/showcase/moneta-showcase.png"
						alt="Moneta payment tracking and polite follow-up preview"
						width={1120}
						height={700}
						className="h-auto w-full rounded-[15px] object-cover"
					/>
					<span className="absolute top-2.5 right-2.5 rounded-full border border-[#0e5c3f]/25 bg-white/92 px-2.5 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.09em] text-[#0e5c3f] shadow-sm backdrop-blur-sm">
						Coming soon
					</span>
				</div>
			</motion.div>
		</div>
	);
}
