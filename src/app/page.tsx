'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
	RiArrowDownLine,
	RiArrowRightUpLine,
	RiCheckLine,
	RiDiscordFill,
	RiErrorWarningLine,
	RiMailAddLine,
	RiTwitterXFill,
} from '@remixicon/react';
import { Products } from '@/components/sections/products';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const BUTTON_LABELS = ['Join newsletter', 'Subscribing...', 'Subscribed'];

const PRINCIPLES = [
	{
		num: '01',
		title: 'Native first',
		body: 'Small, fast apps built directly for macOS and iOS instead of heavy browser wrappers.',
	},
	{
		num: '02',
		title: 'Private by default',
		body: 'Zero keystrokes stored, no noisy popups, and clear controls over what stays on your device.',
	},
	{
		num: '03',
		title: 'Signed and cared for',
		body: 'Every Mac release is Developer ID-signed and notarized by Apple, with quiet updates.',
	},
];

function RavixMark({ className = 'h-7 w-7' }: { className?: string }) {
	return (
		<svg
			viewBox='0 0 42 42'
			fill='none'
			xmlns='http://www.w3.org/2000/svg'
			className={className}
			aria-hidden='true'
		>
			<rect x='2' y='2' width='36' height='36' rx='18' fill='#0f0f10' />
			<path
				d='M2 13.5V7.5H20.5C25.7 7.5 30 11.8 30 17V18.3C30 21.9 27.5 25 24 25.8C23.2 26 22.9 26.9 23.4 27.5L35 42H26.8L13.6 26.5C11.9 24.4 13.4 21.3 16 21.3H18.5C20.6 21.3 22.4 19.6 22.4 17.4C22.4 15.3 20.6 13.5 18.5 13.5H2Z'
				fill='#fafafa'
			/>
			<circle cx='3.5' cy='26.5' r='2.6' fill='#EAB308' />
			<circle cx='31' cy='4' r='3.2' fill='#3B82F6' />
			<circle cx='37.5' cy='28.5' r='4.3' fill='#EF4444' />
		</svg>
	);
}

export default function Home() {
	const currentYear = new Date().getFullYear();
	const reduceMotion = useReducedMotion();
	const [email, setEmail] = useState('');
	const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
	const [message, setMessage] = useState('');

	const buttonLabel =
		status === 'loading'
			? 'Subscribing...'
			: status === 'success'
				? 'Subscribed'
				: 'Join newsletter';

	const handleNewsletterSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!email || status === 'loading') return;

		setStatus('loading');
		setMessage('');

		try {
			const response = await fetch('/api/newsletter', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ email }),
			});
			const data = await response.json().catch(() => ({}));

			if (response.ok) {
				setStatus('success');
				setMessage(
					typeof data.message === 'string'
						? data.message
						: 'Check your inbox to confirm your subscription.',
				);
				setEmail('');
			} else {
				setStatus('error');
				setMessage(
					response.status === 403 || response.status === 429
						? 'Too many attempts. Please try again in a few minutes.'
						: typeof data.error === 'string'
							? data.error
							: 'Something went wrong. Please try again.',
				);
			}
		} catch {
			setStatus('error');
			setMessage('Failed to subscribe. Please try again.');
		}
	};

	const fadeUp = (delay = 0) => ({
		initial: reduceMotion ? false : { opacity: 0, y: 18 },
		animate: { opacity: 1, y: 0 },
		transition: { duration: 0.6, delay: reduceMotion ? 0 : delay, ease: [0.16, 1, 0.3, 1] as const },
	});

	return (
		<div className='min-h-screen bg-[#fafafa] text-[#0f0f10] selection:bg-[#0f0f10] selection:text-white'>
			<a
				href='#main'
				className='sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#0f0f10] focus:px-4 focus:py-2 focus:text-sm focus:text-white'
			>
				Skip to content
			</a>

			{/* Floating minimal navigation */}
			<header className='sticky top-0 z-40 px-4 pt-4 sm:px-6'>
				<nav
					aria-label='Main navigation'
					className='mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border border-black/[0.08] bg-white/85 px-4 shadow-[0_6px_24px_rgba(15,15,16,0.04)] backdrop-blur-md sm:px-5'
				>
					<Link
						href='/'
						className='inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.02em] text-[#0f0f10]'
					>
						<RavixMark className='h-7 w-7' />
						<span>Ravix Studio</span>
					</Link>

					<div className='hidden items-center gap-7 text-sm text-[#66666b] sm:flex'>
						<a href='#products' className='transition-colors hover:text-[#0f0f10]'>
							Products
						</a>
						<Link href='/writing' className='transition-colors hover:text-[#0f0f10]'>
							Writing
						</Link>
						<a href='#newsletter' className='transition-colors hover:text-[#0f0f10]'>
							Newsletter
						</a>
					</div>

					<a
						href='#products'
						className='inline-flex items-center gap-1.5 rounded-full bg-[#0f0f10] px-4 py-2 text-xs font-medium text-white transition-all hover:bg-[#26262a] active:scale-[0.98] sm:text-[13px]'
					>
						Explore apps
						<RiArrowDownLine className='h-3.5 w-3.5' aria-hidden='true' />
					</a>
				</nav>
			</header>

			<main id='main'>
				{/* Hero */}
				<section className='px-5 pb-16 pt-20 sm:px-8 sm:pb-24 sm:pt-28 lg:pt-36'>
					<div className='mx-auto flex max-w-4xl flex-col items-center text-center'>
						<motion.div
							{...fadeUp(0.04)}
							className='inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white px-3.5 py-1.5 text-xs font-medium text-[#55555b] shadow-[0_1px_2px_rgba(0,0,0,0.03)]'
						>
							<span className='flex items-center gap-1' aria-hidden='true'>
								<span className='h-1.5 w-1.5 rounded-full bg-[#3B82F6]' />
								<span className='h-1.5 w-1.5 rounded-full bg-[#EF4444]' />
								<span className='h-1.5 w-1.5 rounded-full bg-[#EAB308]' />
							</span>
							Independent software studio
						</motion.div>

						<motion.h1
							{...fadeUp(0.1)}
							className='mt-8 text-[44px] font-medium leading-[1.03] tracking-[-0.045em] text-[#0f0f10] sm:text-[64px] lg:text-[80px]'
						>
							Small apps that feel{' '}
							<span className='text-[#71717a]'>right at home.</span>
						</motion.h1>

						<motion.p
							{...fadeUp(0.18)}
							className='mt-7 max-w-xl text-base leading-relaxed text-[#66666b] sm:text-xl sm:leading-relaxed'
						>
							We design and build focused tools for your Mac and phone. Fast,
							private, and made to stay out of your way.
						</motion.p>

						<motion.div
							{...fadeUp(0.24)}
							className='mt-10 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row'
						>
							<a
								href='#products'
								className='inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0f0f10] px-7 py-3.5 text-sm font-medium text-white shadow-[0_10px_24px_rgba(15,15,16,0.16)] transition-all hover:-translate-y-0.5 hover:bg-[#232328] sm:w-auto'
							>
								See our apps
								<RiArrowDownLine className='h-4 w-4' aria-hidden='true' />
							</a>
							<Link
								href='/writing'
								className='inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-black/[0.1] bg-white px-7 py-3.5 text-sm font-medium text-[#0f0f10] transition-all hover:-translate-y-0.5 hover:border-black/20 hover:bg-[#f5f5f5] sm:w-auto'
							>
								Engineering notes
								<RiArrowRightUpLine className='h-4 w-4 text-[#66666b]' aria-hidden='true' />
							</Link>
						</motion.div>

						<motion.div
							{...fadeUp(0.32)}
							className='mt-10 flex flex-wrap items-center justify-center gap-2.5 text-xs text-[#66666b]'
						>
							<span className='rounded-full border border-black/[0.07] bg-white px-3.5 py-1.5'>
								KeyTone for Mac
							</span>
							<span className='rounded-full border border-black/[0.07] bg-white px-3.5 py-1.5'>
								KeyQuite for Mac
							</span>
							<span className='rounded-full border border-black/[0.07] bg-white px-3.5 py-1.5'>
								Moneta for iOS
							</span>
						</motion.div>
					</div>
				</section>

				{/* Products */}
				<Products />

				{/* Craft principles */}
				<section className='border-t border-black/[0.07] px-5 py-20 sm:px-8 sm:py-28'>
					<div className='mx-auto max-w-6xl'>
						<motion.div
							className='max-w-xl'
							initial={reduceMotion ? false : { opacity: 0, y: 18 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.4 }}
							transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
						>
							<p className='font-mono text-xs uppercase tracking-[0.16em] text-[#66666b]'>
								How we build
							</p>
							<h2 className='mt-3 text-3xl font-medium tracking-[-0.04em] text-[#0f0f10] sm:text-4xl'>
								Fewer features. Better details.
							</h2>
						</motion.div>

						<div className='mt-12 grid gap-8 md:grid-cols-3'>
							{PRINCIPLES.map((item, i) => (
								<motion.div
									key={item.num}
									className='border-t border-black/[0.08] pt-6'
									initial={reduceMotion ? false : { opacity: 0, y: 18 }}
									whileInView={{ opacity: 1, y: 0 }}
									viewport={{ once: true, amount: 0.3 }}
									transition={{
										duration: 0.5,
										delay: reduceMotion ? 0 : i * 0.08,
										ease: [0.16, 1, 0.3, 1],
									}}
								>
									<span className='font-mono text-xs text-[#71717a]'>{item.num}</span>
									<h3 className='mt-3 text-lg font-medium tracking-[-0.02em] text-[#0f0f10]'>
										{item.title}
									</h3>
									<p className='mt-2 text-sm leading-relaxed text-[#66666b]'>
										{item.body}
									</p>
								</motion.div>
							))}
						</div>
					</div>
				</section>

				{/* Newsletter */}
				<section
					id='newsletter'
					className='scroll-mt-24 px-5 pb-20 sm:px-8 sm:pb-28'
				>
					<motion.div
						className='relative mx-auto max-w-6xl overflow-hidden rounded-[28px] bg-[#0f0f10] px-6 py-12 text-white shadow-[0_24px_60px_rgba(15,15,16,0.14)] sm:px-12 sm:py-16'
						initial={reduceMotion ? false : { opacity: 0, y: 24 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.25 }}
						transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
					>
						<div className='grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]'>
							<div>
								<p className='font-mono text-xs uppercase tracking-[0.16em] text-neutral-400'>
									Newsletter
								</p>
								<h2 className='mt-3 text-3xl font-medium tracking-[-0.04em] text-white sm:text-4xl'>
									Hear when the next app drops.
								</h2>
								<p className='mt-3 max-w-md text-sm leading-relaxed text-neutral-400 sm:text-base'>
									Short notes on new releases and what we are building next. No spam, ever.
								</p>
							</div>

							<form onSubmit={handleNewsletterSubmit} className='w-full'>
								<div className='flex flex-col gap-3 sm:flex-row'>
									<label htmlFor='newsletter-email' className='sr-only'>
										Email address
									</label>
									<input
										id='newsletter-email'
										type='email'
										required
										placeholder='you@example.com'
										value={email}
										onChange={e => {
											setEmail(e.target.value);
											if (status === 'error') {
												setStatus('idle');
												setMessage('');
											}
										}}
										disabled={status === 'loading' || status === 'success'}
										className='w-full rounded-full border border-white/15 bg-white/[0.07] px-5 py-3.5 text-sm text-white placeholder:text-neutral-500 focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white/20 disabled:cursor-not-allowed disabled:opacity-50'
									/>
									<button
										type='submit'
										disabled={status === 'loading' || status === 'success'}
										className='inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-[#0f0f10] transition hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-60'
									>
										{status === 'success' ? (
											<RiCheckLine className='h-4 w-4' aria-hidden='true' />
										) : (
											<RiMailAddLine className='h-4 w-4' aria-hidden='true' />
										)}
										<span className='grid justify-items-center'>
											{BUTTON_LABELS.map(label => (
												<span
													key={label}
													aria-hidden={label !== buttonLabel}
													className={`col-start-1 row-start-1 ${label === buttonLabel ? '' : 'invisible'}`}
												>
													{label}
												</span>
											))}
										</span>
									</button>
								</div>

								<AnimatePresence>
									{message && (
										<motion.p
											initial={reduceMotion ? false : { opacity: 0, y: -6 }}
											animate={{ opacity: 1, y: 0 }}
											exit={{ opacity: 0, y: -6 }}
											className={`mt-3 flex items-center gap-2 text-xs sm:text-sm ${
												status === 'success' ? 'text-emerald-400' : 'text-red-400'
											}`}
										>
											{status === 'success' ? (
												<RiCheckLine className='h-4 w-4 shrink-0' />
											) : (
												<RiErrorWarningLine className='h-4 w-4 shrink-0' />
											)}
											{message}
										</motion.p>
									)}
								</AnimatePresence>
							</form>
						</div>
					</motion.div>
				</section>
			</main>

			{/* Footer */}
			<footer className='border-t border-black/[0.07] px-5 py-12 sm:px-8'>
				<div className='mx-auto flex max-w-6xl flex-col gap-8 sm:flex-row sm:items-center sm:justify-between'>
					<div className='flex items-center gap-2.5'>
						<RavixMark className='h-6 w-6' />
						<span className='text-sm font-medium text-[#0f0f10]'>Ravix Studio</span>
						<span className='text-xs text-[#71717a]'>· © {currentYear}</span>
					</div>

					<nav aria-label='Footer' className='flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#66666b]'>
						<a href='https://keytone.ravixstudio.com/' target='_blank' rel='noopener noreferrer' className='hover:text-[#0f0f10]'>
							KeyTone
						</a>
						<a href='https://keyquite.ravixstudio.com/' target='_blank' rel='noopener noreferrer' className='hover:text-[#0f0f10]'>
							KeyQuite
						</a>
						<a href='https://moneta.ravixstudio.com/' target='_blank' rel='noopener noreferrer' className='hover:text-[#0f0f10]'>
							Moneta
						</a>
						<Link href='/writing' className='hover:text-[#0f0f10]'>
							Writing
						</Link>
						<a
							href='https://discord.gg/PkX5csktKG'
							target='_blank'
							rel='noopener noreferrer'
							className='inline-flex items-center gap-1 hover:text-[#0f0f10]'
						>
							<RiDiscordFill className='h-3.5 w-3.5' aria-hidden='true' />
							Discord
						</a>
						<a
							href='https://x.com/ravixstudio'
							target='_blank'
							rel='noopener noreferrer'
							className='inline-flex items-center gap-1 hover:text-[#0f0f10]'
						>
							<RiTwitterXFill className='h-3.5 w-3.5' aria-hidden='true' />
							@ravixstudio
						</a>
						<a href='mailto:hey@ravixstudio.com' className='hover:text-[#0f0f10]'>
							hey@ravixstudio.com
						</a>
					</nav>
				</div>
			</footer>
		</div>
	);
}
