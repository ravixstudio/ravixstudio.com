'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { RiArrowRightUpLine } from '@remixicon/react';
import { products, type Product } from '@/lib/products';

function KeyTonePreview() {
	return (
		<div
			aria-hidden='true'
			className='relative flex h-56 w-full flex-col justify-between overflow-hidden rounded-2xl border border-black/[0.06] bg-[#f4f1e8] p-5'
		>
			<div className='flex items-center justify-between text-[11px] font-mono text-[#6a685e]'>
				<span className='inline-flex items-center gap-1.5'>
					<span className='h-1.5 w-1.5 rounded-full bg-[#b94728]' />
					10 switches
				</span>
				<span className='rounded-full border border-black/10 bg-white/80 px-2.5 py-0.5 text-[10px] text-[#242823]'>
					Spatial audio
				</span>
			</div>

			<div className='relative my-auto flex items-center justify-center gap-3'>
				<div className='flex h-16 w-16 -rotate-6 items-center justify-center rounded-2xl border border-[#d6d0c1] bg-[#fcfbf7] text-lg font-medium text-[#242823] shadow-[0_6px_0_#d6d0c1,0_12px_20px_rgba(36,40,35,0.08)] transition-transform duration-300 group-hover:-translate-y-1'>
					K
				</div>
				<div className='flex h-20 w-20 rotate-3 items-center justify-center rounded-2xl border border-[#c35430] bg-[#e56d43] text-xl font-medium text-white shadow-[0_7px_0_#a53f1e,0_14px_24px_rgba(185,71,40,0.22)] transition-transform duration-300 group-hover:-translate-y-1.5'>
					↵
				</div>
				<div className='flex h-12 w-12 -rotate-3 items-center justify-center rounded-xl border border-[#2d382c] bg-[#455143] font-mono text-[10px] text-[#f6f4ee] shadow-[0_5px_0_#293228,0_10px_18px_rgba(36,40,35,0.14)] transition-transform duration-300 group-hover:-translate-y-1'>
					esc
				</div>
			</div>

			<div className='flex items-center justify-between font-mono text-[10px] text-[#6a685e]'>
				<span>Linen · Walnut · Onyx</span>
				<span>macOS menu bar</span>
			</div>
		</div>
	);
}

function KeyQuitePreview() {
	return (
		<div
			aria-hidden='true'
			className='relative flex h-56 w-full flex-col justify-between overflow-hidden rounded-2xl border border-black/[0.06] bg-gradient-to-b from-[#edf2f8] to-[#e4ecf5] p-5'
		>
			<div className='flex items-center justify-between text-[11px] font-mono text-[#4f627a]'>
				<span className='inline-flex items-center gap-1.5'>
					<span className='h-1.5 w-1.5 rounded-full bg-[#2d5284]' />
					3 ms to silence
				</span>
				<span className='rounded-full border border-[#2d5284]/15 bg-white/85 px-2.5 py-0.5 text-[10px] text-[#1f3452]'>
					Mic muted
				</span>
			</div>

			<div className='mx-auto w-full max-w-[230px] rounded-xl border border-black/10 bg-white/95 p-3 shadow-[0_14px_30px_rgba(25,44,72,0.10)] backdrop-blur transition-transform duration-300 group-hover:-translate-y-1'>
				<div className='space-y-1.5 text-[12px] font-medium text-[#172130]'>
					<div className='flex items-center justify-between rounded-md bg-[#2d5284]/[0.08] px-2 py-1 text-[#1f3b63]'>
						<span>✓ Mute while typing</span>
					</div>
					<div className='flex items-center justify-between px-2 py-0.5 text-[#37475e]'>
						<span>✓ Only during calls</span>
					</div>
					<div className='flex items-center justify-between border-t border-black/[0.06] px-2 pt-1.5 text-[11px] text-[#6c7b90]'>
						<span>Unmute delay</span>
						<span className='font-mono text-[#2d5284]'>0.6 s</span>
					</div>
				</div>
			</div>

			<div className='flex items-center justify-between font-mono text-[10px] text-[#4f627a]'>
				<span>Zoom · Meet · Teams</span>
				<span>Zero keystrokes saved</span>
			</div>
		</div>
	);
}

function MonetaPreview() {
	return (
		<div
			aria-hidden='true'
			className='relative flex h-56 w-full flex-col justify-between overflow-hidden rounded-2xl border border-black/[0.06] bg-[#f5f0e5] p-5'
		>
			<div className='flex items-center justify-between text-[11px] font-mono text-[#6a6252]'>
				<span className='inline-flex items-center gap-1.5'>
					<span className='h-1.5 w-1.5 rounded-full bg-[#0e5c3f]' />
					Receivables
				</span>
				<span className='rounded border border-[#0e5c3f]/40 bg-[#0e5c3f]/10 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#0e5c3f]'>
					PAID
				</span>
			</div>

			<div className='mx-auto w-full max-w-[240px] rounded-xl border border-[#ded6c3] bg-[#fefcf6] p-3 shadow-[0_14px_28px_rgba(23,20,16,0.08)] transition-transform duration-300 group-hover:-translate-y-1'>
				<div className='space-y-2 text-[12px]'>
					<div className='flex items-center justify-between border-b border-dashed border-[#e2dac7] pb-1.5'>
						<div>
							<p className='font-medium text-[#171410]'>Studio Kaya</p>
							<p className='font-mono text-[9px] text-[#0e5c3f]'>✓ PAID · MAY 05</p>
						</div>
						<span className='font-mono text-[11px] font-medium text-[#0e5c3f]'>₹62,000</span>
					</div>
					<div className='flex items-center justify-between'>
						<div>
							<p className='font-medium text-[#171410]'>Mehta &amp; Co.</p>
							<p className='font-mono text-[9px] text-[#b45309]'>DUE TOMORROW</p>
						</div>
						<span className='font-mono text-[11px] font-medium text-[#171410]'>₹22,500</span>
					</div>
				</div>
			</div>

			<div className='flex items-center justify-between font-mono text-[10px] text-[#6a6252]'>
				<span>Email · SMS · WhatsApp</span>
				<span>iOS first</span>
			</div>
		</div>
	);
}

function ProductPreview({ id }: { id: Product['id'] }) {
	if (id === 'keytone') return <KeyTonePreview />;
	if (id === 'keyquite') return <KeyQuitePreview />;
	return <MonetaPreview />;
}

export function Products() {
	const reduceMotion = useReducedMotion();

	return (
		<section
			id='products'
			aria-labelledby='products-heading'
			className='px-5 py-20 sm:px-8 sm:py-28'
		>
			<div className='mx-auto max-w-6xl'>
				<motion.div
					className='mb-14 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between'
					initial={reduceMotion ? false : { opacity: 0, y: 18 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.4 }}
					transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
				>
					<div className='max-w-xl'>
						<p className='font-mono text-xs uppercase tracking-[0.16em] text-[#66666b]'>
							Products
						</p>
						<h2
							id='products-heading'
							className='mt-3 text-3xl font-medium tracking-[-0.04em] text-[#0f0f10] sm:text-5xl'
						>
							Built to use every day.
						</h2>
					</div>
					<p className='max-w-sm text-base leading-relaxed text-[#66666b]'>
						Small, focused apps we design, ship, and use ourselves.
					</p>
				</motion.div>

				<ul className='grid gap-6 lg:grid-cols-3'>
					{products.map((product, index) => (
						<motion.li
							key={product.id}
							initial={reduceMotion ? false : { opacity: 0, y: 24 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.2 }}
							transition={{
								duration: 0.55,
								delay: reduceMotion ? 0 : index * 0.08,
								ease: [0.16, 1, 0.3, 1],
							}}
						>
							<a
								href={product.href}
								target='_blank'
								rel='noopener noreferrer'
								className='group flex h-full flex-col rounded-3xl border border-black/[0.08] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-black/[0.16] hover:shadow-[0_20px_40px_rgba(15,15,16,0.07)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f0f10]/40 sm:p-6'
							>
								<ProductPreview id={product.id} />

								<div className='mt-6 flex items-center justify-between gap-2'>
									<h3 className='text-2xl font-medium tracking-[-0.03em] text-[#0f0f10]'>
										{product.name}
									</h3>
									<span className='rounded-full border border-black/[0.08] bg-[#fafafa] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#55555b]'>
										{product.platform}
									</span>
								</div>

								<p className='mt-2 text-[15px] font-medium text-[#0f0f10]/85'>
									{product.tagline}
								</p>
								<p className='mt-2.5 flex-1 text-sm leading-relaxed text-[#66666b]'>
									{product.description}
								</p>

								<span className='mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#0f0f10] px-4 py-2.5 text-xs font-medium text-white transition-all duration-200 group-hover:bg-[#242428]'>
									{product.cta}
									<RiArrowRightUpLine
										aria-hidden='true'
										className='h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5'
									/>
								</span>
							</a>
						</motion.li>
					))}
				</ul>
			</div>
		</section>
	);
}
