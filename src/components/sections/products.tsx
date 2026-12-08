'use client';
import { motion } from 'framer-motion';
import { RiArrowDownLine, RiArrowRightUpLine } from '@remixicon/react';
import { products } from '@/lib/products';
import { cn } from '@/lib/utils';
import type { MouseEvent } from 'react';

const SCROLL_DURATION_MS = 1100;

function easeInOutCubic(t: number) {
	return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function scrollToSection(event: MouseEvent<HTMLAnchorElement>, hash: string) {
	const target = document.querySelector<HTMLElement>(hash);
	if (!target) return;
	event.preventDefault();
	history.pushState(null, '', hash);

	const targetTop =
		target.getBoundingClientRect().top +
		window.scrollY -
		parseFloat(getComputedStyle(target).scrollMarginTop || '0');
	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
		window.scrollTo(0, targetTop);
		return;
	}

	const startTop = window.scrollY;
	const start = performance.now();
	const step = (now: number) => {
		const progress = Math.min((now - start) / SCROLL_DURATION_MS, 1);
		window.scrollTo(
			0,
			startTop + (targetTop - startTop) * easeInOutCubic(progress),
		);
		if (progress < 1) requestAnimationFrame(step);
	};
	requestAnimationFrame(step);
}

export function Products() {
	return (
		<section
			id='products'
			aria-labelledby='products-heading'
			className='relative px-4 sm:px-5 pb-16 sm:pb-20 md:pb-24'
		>
			<div className='mx-auto max-w-5xl'>
				<motion.div
					className='mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-end sm:justify-between'
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.6 }}
					transition={{ duration: 0.6, ease: 'easeOut' }}
				>
					<div>
						<p className='font-mono text-xs uppercase tracking-[0.18em] text-neutral-400'>
							{'//'} products
						</p>
						<h2
							id='products-heading'
							className='mt-3 text-2xl sm:text-3xl md:text-4xl font-sans font-medium leading-tight -tracking-[1.5%]'
						>
							What we are building
						</h2>
					</div>
					<p className='max-w-sm text-sm sm:text-base text-neutral-400 leading-6'>
						Small, focused apps we design,
						build and ship ourselves.
					</p>
				</motion.div>

				<ul className='grid gap-4 md:grid-cols-3'>
					{products.map((product, index) => {
						const live = product.status === 'live';
						const Arrow = product.external
							? RiArrowRightUpLine
							: RiArrowDownLine;
						return (
							<motion.li
								key={product.name}
								initial={{ opacity: 0, y: 30 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true, amount: 0.3 }}
								transition={{
									duration: 0.6,
									delay: 0.1 * index,
									ease: 'easeOut',
								}}
							>
								<a
									href={product.href}
									{...(product.external
										? {
												target: '_blank',
												rel: 'noopener',
											}
										: {
												onClick: (event: MouseEvent<HTMLAnchorElement>) =>
													scrollToSection(
														event,
														product.href,
													),
											})}
									className='group flex h-full flex-col rounded-2xl sm:rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-5 sm:p-6 transition duration-300 hover:border-white/30 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40'
								>
									<div className='flex items-center justify-between gap-3'>
										<span
											className={cn(
												'inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] sm:text-xs uppercase tracking-[0.15em]',
												live
													? 'border-blue-400/30 bg-blue-500/10 text-blue-200'
													: 'border-white/10 bg-white/5 text-neutral-300',
											)}
										>
											<span
												aria-hidden='true'
												className={cn(
													'h-1.5 w-1.5 rounded-full',
													live
														? 'bg-blue-300'
														: 'bg-neutral-500',
												)}
											/>
											{product.status}
										</span>
										<span className='font-mono text-[10px] sm:text-xs uppercase tracking-[0.12em] text-neutral-500'>
											{product.platform}
										</span>
									</div>

									<h3 className='mt-6 text-2xl sm:text-[28px] font-sans font-medium -tracking-[1.5%]'>
										{product.name}
									</h3>
									<p className='mt-1 text-sm text-blue-200/90'>
										{product.tagline}
									</p>
									<p className='mt-4 flex-1 text-sm sm:text-base leading-6 text-neutral-300'>
										{product.description}
									</p>

									<span className='mt-6 inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm uppercase tracking-[0.12em] text-white'>
										{product.cta}
										<Arrow
											aria-hidden='true'
											className={cn(
												'h-4 w-4 transition-transform duration-300',
												product.external
													? 'group-hover:-translate-y-0.5 group-hover:translate-x-0.5'
													: 'group-hover:translate-y-0.5',
											)}
										/>
									</span>
								</a>
							</motion.li>
						);
					})}
				</ul>
			</div>
		</section>
	);
}
