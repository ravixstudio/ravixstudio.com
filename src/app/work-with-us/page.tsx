import { RiArrowDownLine, RiArrowRightUpLine } from "@remixicon/react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { StudioFooter, StudioHeader } from "@/components/layout/studio-shell";
import { SelectedWork } from "@/components/sections/selected-work";
import { processSteps, projects, studioEmail } from "@/components/work-with-us/content";
import { EnquiryForm } from "@/components/work-with-us/enquiry-form";
import { HeroMotion } from "@/components/work-with-us/hero-motion";
import { clientReviews } from "@/components/work-with-us/reviews";
import { siteUrl } from "@/lib/site";
import { ClientReviews } from "./client-reviews";
import { handoverTerms, iosAudit } from "./offer-terms";
import { PackageCard } from "./package-card";
import { buyerPaths } from "./packages";
import styles from "./page.module.css";

const title = "Work with us | Ravix Studio";
const description = "Ravix Studio builds full websites, web apps, native iOS and Mac apps, and paired web and mobile apps with a shared back end.";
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
	const environment = process.env.VERCEL_ENV ?? process.env.SITE_ENV;
	const showEnquiryForm = environment !== "production" || process.env.WORK_WITH_US_LAUNCH === "true";
	const mailto = "mailto:" + studioEmail;

	return (
		<div className={styles.page}>
			<Link className={styles.skipLink} href="#main">Skip to content</Link>
			<StudioHeader ctaHref="#contact" ctaLabel="Let’s talk →" />

			<main id="main" className={`${styles.wrap} focus:outline-none`} tabIndex={-1}>
				<section className={styles.hero} aria-labelledby="hero-title">
					<HeroMotion>
						<p className={styles.eyebrow}><span className={styles.dots} aria-hidden="true"><i /><i /><i /></span> Work with us</p>
						<h1 id="hero-title">Let’s build <span>your next thing.</span></h1>
						<p className={styles.lede}>We build full websites and web apps, native iOS and Mac apps, or a web and mobile app that work together.</p>
						<div className={styles.actions}>
							<Link className={styles.primary} href="#contact">Tell us about your project <RiArrowRightUpLine aria-hidden="true" /></Link>
							<Link className={styles.secondary} href="#work">See our work <RiArrowDownLine aria-hidden="true" /></Link>
						</div>
					</HeroMotion>
				</section>

				<section className={styles.section} aria-labelledby="services-title">
					<SectionHeading id="services-title" label="01 / Services" title="What we build." />
					<div className={styles.grid}>
						{buyerPaths.map((path, index) => (
							<article className={styles.card} key={path.id}>
								<p className={styles.index}>0{index + 1}</p>
								<h3 id={`${path.id}-overview`}>{path.title}</h3>
								<p>{path.description}</p>
								<Link className={styles.textLink} href={`#${path.id}`} aria-describedby={`${path.id}-overview`}>See scope and pricing <RiArrowDownLine aria-hidden="true" /></Link>
							</article>
						))}
					</div>
				</section>

				<SelectedWork>
					Explore three concept sites to see how we approach design and development. Looking for a site of your own? Start with our{" "}
					<Link href="#website-path" className="font-medium text-foreground underline underline-offset-4">marketing website package</Link>.
				</SelectedWork>

				<section className={styles.section} aria-labelledby="work-title">
					<SectionHeading id="work-title" label="02 / Case studies" title="What we’ve built.">
						<p>These are our own products. Here’s a look at what went into them.</p>
					</SectionHeading>
					<div className={styles.workList}>
						{projects.map((project) => (
							<article className={styles.project} key={project.name}>
								<picture className={`${styles.projectImage} ${styles[project.imageTone]}`}>
									{"compactImage" in project && (
										<source
											media="(max-width: 540px), (min-width: 761px) and (max-width: 940px)"
											srcSet={project.compactImage}
											width={1080}
											height={1200}
										/>
									)}
									<Image src={project.image} alt={project.alt} width={project.width} height={project.height} unoptimized />
								</picture>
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
					<div className={styles.buyerPaths}>
						{buyerPaths.map((path) => (
							<section key={path.id} id={path.id} aria-labelledby={`${path.id}-title`} tabIndex={-1} className={`${styles.buyerPath} focus:outline-none`}>
								<h3 id={`${path.id}-title`}>{path.title}</h3>
								<p>{path.description}</p>
								<div className={styles.packageGrid}>
									{path.packages.map((pkg) => <PackageCard key={pkg.id} details={pkg} />)}
								</div>
								{path.id === "app-path" && (
									<section className={styles.packageOptions} aria-labelledby="audit-title">
										<div>
											<h4 id="audit-title">{iosAudit.title}</h4>
											<p className={styles.label}>{iosAudit.price}</p>
											<p>{iosAudit.scope}</p>
											<p>{iosAudit.credit}</p>
										</div>
										<Link className={styles.textLink} href="#contact">Ask about the iOS audit <RiArrowRightUpLine aria-hidden="true" /></Link>
									</section>
								)}
							</section>
						))}
					</div>
					<section className={styles.packageOptions} aria-labelledby="package-options-title">
						<div>
							<h3 id="package-options-title">Need a different scope?</h3>
							<p>These aren’t minimums or a fixed menu. Each package shows what’s included at that price. Ask for a custom quote, or tell us you’d like to book a call about your product.</p>
						</div>
						<Link className={styles.textLink} href="#contact">Request a quote or call <RiArrowRightUpLine aria-hidden="true" /></Link>
					</section>
					<section className={styles.handover} aria-labelledby="handover-title">
						<h3 id="handover-title">What we hand over.</h3>
						<dl>
							{handoverTerms.map(({ title, text }) => (
								<div key={title}><dt>{title}</dt><dd>{text}</dd></div>
							))}
						</dl>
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
							<p>Tell us what you have in mind, even if it’s still taking shape. If you’d like a call, say so and we’ll arrange it by reply.</p>
						</SectionHeading>
						{showEnquiryForm ? <EnquiryForm /> : (
							<a href={mailto} className={styles.textLink}>Say hi: {studioEmail} <RiArrowRightUpLine aria-hidden="true" /></a>
						)}
					</div>
				</section>
			</main>

			<StudioFooter />
		</div>
	);
}
