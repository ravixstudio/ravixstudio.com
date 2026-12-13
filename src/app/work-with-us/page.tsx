import { RiArrowDownLine, RiArrowRightUpLine } from "@remixicon/react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { processSteps, projects, services, studioEmail } from "@/components/work-with-us/content";
import { EnquiryForm } from "@/components/work-with-us/enquiry-form";
import { HeroMotion } from "@/components/work-with-us/hero-motion";
import { clientReviews } from "@/components/work-with-us/reviews";
import { siteUrl } from "@/lib/site";
import { ClientReviews } from "./client-reviews";
import { PackageCard } from "./package-card";
import { packages } from "./packages";
import styles from "./page.module.css";

const title = "Work with us | Ravix Studio";
const description = "Ravix Studio builds Mac apps, iOS apps and premium marketing websites for founders. See what we’ve built and tell us about your project.";
const pagePath = "/work-with-us";
const ogImage = "/work-with-us/og.png";

export const metadata: Metadata = {
	title,
	description,
	alternates: { canonical: siteUrl + pagePath },
	openGraph: {
		title,
		description,
		url: siteUrl + pagePath,
		siteName: "Ravix Studio",
		type: "website",
		images: [{ url: ogImage, width: 1200, height: 630, alt: "Work with us at Ravix Studio" }],
	},
	twitter: { card: "summary_large_image", title, description, images: [ogImage] },
};

function StudioBrand() {
	return (
		<Link className={styles.brand} href="/">
			<svg viewBox="0 0 42 42" fill="none" aria-hidden="true">
				<rect x="2" y="2" width="36" height="36" rx="18" fill="#0f0f10" />
				<path d="M2 13.5V7.5H20.5C25.7 7.5 30 11.8 30 17V18.3C30 21.9 27.5 25 24 25.8C23.2 26 22.9 26.9 23.4 27.5L35 42H26.8L13.6 26.5C11.9 24.4 13.4 21.3 16 21.3H18.5C20.6 21.3 22.4 19.6 22.4 17.4C22.4 15.3 20.6 13.5 18.5 13.5H2Z" fill="#fafafa" />
				<circle cx="3.5" cy="26.5" r="2.6" fill="#EAB308" />
				<circle cx="31" cy="4" r="3.2" fill="#3B82F6" />
				<circle cx="37.5" cy="28.5" r="4.3" fill="#EF4444" />
			</svg>
			Ravix Studio
		</Link>
	);
}

function SectionHeading({ id, label, title, children }: {
	id: string;
	label: string;
	title: string;
	children?: ReactNode;
}) {
	return (
		<div className={styles.sectionHeading}>
			<p className={styles.label}>{label}</p>
			<h2 id={id}>{title}</h2>
			{children}
		</div>
	);
}

export default function WorkWithUsPage() {
	const showEnquiryForm = process.env.VERCEL_ENV !== "production" || process.env.WORK_WITH_US_LAUNCH === "true";
	const mailto = "mailto:" + studioEmail;

	return (
		<div className={styles.page}>
			<Link className={styles.skipLink} href="#main">Skip to content</Link>
			<header className={styles.header}>
				<nav className={styles.wrap} aria-label="Work with us">
					<StudioBrand />
					<div className={styles.navLinks}>
						<Link href="#work">Our work</Link>
						<Link href="/writing">Writing</Link>
					</div>
					<Link className={styles.headerLink} href="#contact">Let’s talk <RiArrowRightUpLine aria-hidden="true" /></Link>
				</nav>
			</header>

			<main id="main" className={`${styles.wrap} focus:outline-none`} tabIndex={-1}>
				<section className={styles.hero} aria-labelledby="hero-title">
					<HeroMotion>
						<p className={styles.eyebrow}><span className={styles.dots} aria-hidden="true"><i /><i /><i /></span> Work with us</p>
						<h1 id="hero-title">Let’s build <span>your next thing.</span></h1>
						<p className={styles.lede}>We build Mac apps, iOS apps and premium marketing websites for founders.</p>
						<div className={styles.actions}>
							<Link className={styles.primary} href="#contact">Tell us about your project <RiArrowRightUpLine aria-hidden="true" /></Link>
							<Link className={styles.secondary} href="#work">See our work <RiArrowDownLine aria-hidden="true" /></Link>
						</div>
					</HeroMotion>
				</section>

				<section className={styles.section} aria-labelledby="services-title">
					<SectionHeading id="services-title" label="01 / Services" title="What we build." />
					<div className={styles.grid}>
						{services.map((service, index) => (
							<article className={styles.card} key={service.id}>
								<p className={styles.index}>0{index + 1}</p>
								<h3>{service.title}</h3>
								<p>{service.description}</p>
							</article>
						))}
					</div>
				</section>

				<section id="work" className={`${styles.section} focus:outline-none`} aria-labelledby="work-title" tabIndex={-1}>
					<SectionHeading id="work-title" label="02 / Case studies" title="What we’ve built.">
						<p>These are our own products. Here’s a look at what went into them.</p>
					</SectionHeading>
					<div className={styles.workList}>
						{projects.map((project) => (
							<article className={styles.project} key={project.name}>
								<div className={`${styles.projectImage} ${styles[project.imageTone]}`}>
									<Image src={project.image} alt={project.alt} width={project.width} height={project.height} unoptimized />
								</div>
								<div className={styles.projectCopy}>
									<p className={styles.label}>{project.platform}</p>
									<h3>{project.name}</h3>
									<p>{project.description}</p>
									<p className={styles.built}>{project.built}</p>
									<a href={project.href} className={styles.textLink}>Visit {project.name} <RiArrowRightUpLine aria-hidden="true" /></a>
								</div>
							</article>
						))}
					</div>
				</section>

				<section className={styles.section} aria-labelledby="packages-title">
					<SectionHeading id="packages-title" label="03 / Packages" title="A place to start.">
						<p>These prices are estimates. We’ll talk through your project and agree on the exact price together before work begins.</p>
					</SectionHeading>
					<div className={styles.grid}>
						{packages.map((pkg) => (
							<PackageCard key={pkg.title} details={pkg} />
						))}
					</div>
					<section className={styles.packageOptions} aria-labelledby="package-options-title">
						<div>
							<h3 id="package-options-title">Need a different scope?</h3>
							<p>These aren’t minimums or a fixed menu. Each package shows what’s included at that price. Ask for a custom quote, or tell us you’d like to book a call about your product.</p>
						</div>
						<Link className={styles.textLink} href="#contact">Let’s talk <RiArrowRightUpLine aria-hidden="true" /></Link>
					</section>
				</section>

				<ClientReviews reviews={clientReviews} />

				<section className={styles.section} aria-labelledby="process-title">
					<SectionHeading id="process-title" label="04 / Process" title="How it works." />
					<ol className={styles.steps}>
						{processSteps.map((step, index) => (
							<li key={step.title}>
								<span className={styles.index} aria-hidden="true">0{index + 1}</span>
								<h3>{step.title}</h3>
								<p>{step.description}</p>
							</li>
						))}
					</ol>
				</section>

				<section id="contact" className={`${styles.section} focus:outline-none`} aria-labelledby="contact-title" tabIndex={-1}>
					<div className={styles.contact}>
						<SectionHeading id="contact-title" label="05 / Contact" title="Let’s talk.">
							<p>Tell us what you have in mind, even if it’s still taking shape.</p>
						</SectionHeading>
						{showEnquiryForm ? <EnquiryForm /> : (
							<a href={mailto} className={styles.textLink}>Say hi: {studioEmail} <RiArrowRightUpLine aria-hidden="true" /></a>
						)}
					</div>
				</section>
			</main>

			<footer className={styles.footer}>
				<div className={styles.wrap}>
					<StudioBrand />
					<nav aria-label="Footer">
						<Link href="/writing">Writing</Link>
						<a href={mailto}>{studioEmail}</a>
					</nav>
				</div>
			</footer>
		</div>
	);
}
