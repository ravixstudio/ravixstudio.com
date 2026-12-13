import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { LogoFullLight } from "@/components/icons";
import { processSteps, projects, services, studioEmail } from "@/components/work-with-us/content";
import { EnquiryForm } from "@/components/work-with-us/enquiry-form";
import { HeroMotion } from "@/components/work-with-us/hero-motion";
import { siteUrl } from "@/lib/site";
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

const usd = new Intl.NumberFormat("en-US", {
	style: "currency",
	currency: "USD",
	maximumFractionDigits: 0,
});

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
	const showDrafts = process.env.VERCEL_ENV !== "production" || process.env.WORK_WITH_US_LAUNCH === "true";
	const mailto = "mailto:" + studioEmail;

	return (
		<div className={styles.page}>
			<header className={styles.header}>
				<nav className={styles.wrap} aria-label="Work with us">
					<Link href="/" aria-label="Ravix Studio home"><LogoFullLight className={styles.logo} /></Link>
					<a className={styles.headerLink} href="#contact">Let’s talk <span aria-hidden="true">↗</span></a>
				</nav>
			</header>

			<main className={styles.wrap}>
				<section className={styles.hero} aria-labelledby="hero-title">
					<div className={styles.heroArt} aria-hidden="true"><i /><i /><i /><i /></div>
					<HeroMotion>
						<p className={styles.eyebrow}><span /> Work with us</p>
						<h1 id="hero-title">Let’s build<br /> <em>your next thing.</em></h1>
						<p className={styles.lede}>We build Mac apps, iOS apps and premium marketing websites for founders.</p>
						<div className={styles.actions}>
							<a className={styles.primary} href="#contact">Tell us about your project <span aria-hidden="true">↗</span></a>
							<a className={styles.textLink} href="#work">See our work <span aria-hidden="true">↓</span></a>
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

				<section id="work" className={styles.section} aria-labelledby="work-title">
					<SectionHeading id="work-title" label="02 / Case studies" title="What we’ve built.">
						<p>These are our own products. Here’s a look at what went into them.</p>
					</SectionHeading>
					<div className={styles.workList}>
						{projects.map((project) => (
							<article className={styles.project} key={project.name}>
								<div className={[styles.projectImage, project.height > project.width ? styles.projectPortrait : ""].join(" ")}>
									<Image src={project.image} alt={project.alt} width={project.width} height={project.height} unoptimized />
								</div>
								<div className={styles.projectCopy}>
									<p className={styles.label}>{project.platform}</p>
									<h3>{project.name}</h3>
									<p>{project.description}</p>
									<p className={styles.built}>{project.built}</p>
									<a href={project.href} className={styles.textLink}>Visit {project.name} <span aria-hidden="true">↗</span></a>
								</div>
							</article>
						))}
					</div>
				</section>

				{showDrafts && (
					<section className={styles.section} aria-labelledby="packages-title">
						<SectionHeading id="packages-title" label="03 / Packages" title="A place to start.">
							<p className={styles.badge}>Draft — pending approval</p>
						</SectionHeading>
						<div className={styles.grid}>
							{packages.map((pkg) => (
								<article className={styles.card} key={pkg.title}>
									<h3>{pkg.title}</h3>
									<p className={styles.priceLabel}>Starting from</p>
									<p className={styles.price}>{usd.format(pkg.startingPrice)} <small>USD</small></p>
									<ul>{pkg.includes.map((item) => <li key={item}>{item}</li>)}</ul>
								</article>
							))}
						</div>
					</section>
				)}

				<section className={styles.section} aria-labelledby="process-title">
					<SectionHeading id="process-title" label={showDrafts ? "04 / Process" : "03 / Process"} title="How it works." />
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

				<section id="contact" className={styles.section} aria-labelledby="contact-title">
					<div className={styles.contact}>
						<SectionHeading id="contact-title" label={showDrafts ? "05 / Contact" : "04 / Contact"} title="Let’s talk.">
							<p>Tell us what you have in mind, even if it’s still taking shape.</p>
						</SectionHeading>
						{showDrafts ? <EnquiryForm /> : (
							<a href={mailto} className={styles.textLink}>Say hi: {studioEmail} <span aria-hidden="true">↗</span></a>
						)}
					</div>
				</section>
			</main>

			<footer className={styles.footer}>
				<div className={styles.wrap}>
					<Link href="/">Ravix Studio</Link>
					<a href={mailto}>{studioEmail}</a>
				</div>
			</footer>
		</div>
	);
}
