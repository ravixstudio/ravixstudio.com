import { RiCheckLine } from "@remixicon/react";
import Image from "next/image";
import type { ServicePackage } from "./packages";
import styles from "./page.module.css";

const usd = new Intl.NumberFormat("en-US", {
	style: "currency",
	currency: "USD",
	maximumFractionDigits: 0,
});

export function PackageCard({ details }: { details: ServicePackage }) {
	const price = usd.format(details.startingPrice);
	const priceLabel = details.maxPrice === undefined ? price : `${price}–${usd.format(details.maxPrice)}`;

	return (
		<article id={details.id} aria-labelledby={`${details.id}-title`} className={`${styles.card} ${styles.packageCard} focus:outline-none`} tabIndex={-1}>
			<h3 id={`${details.id}-title`}>{details.title}</h3>
			<p className={styles.priceLabel}>Example scope</p>
			<p className={styles.price}>{priceLabel} <small>USD</small></p>
			{details.description && <p className={styles.packageDescription}>{details.description}</p>}
			<h4>What you get</h4>
			<ul className={styles.deliverables} role="list">
				{details.deliverables.map((item) => (
					<li key={item}><RiCheckLine aria-hidden="true" />{item}</li>
				))}
			</ul>
			<dl className={styles.packageMeta}>
				<div><dt>Timeline</dt><dd>{details.timeline}</dd></div>
				<div><dt>Revisions</dt><dd>{details.revisions}</dd></div>
			</dl>
			<h4>Not included</h4>
			<ul className={styles.exclusions}>
				{details.notIncluded.map((item) => <li key={item}>{item}</li>)}
			</ul>
			{details.done && <div><h4>What done looks like</h4><p>{details.done}</p></div>}
			<figure className={styles.packageProof}>
				<div className={styles.proofImage}>
					<Image src={details.proof.image} alt={details.proof.alt} width={details.proof.width} height={details.proof.height} unoptimized />
				</div>
				<figcaption>
					<h4>Built at Ravix</h4>
					<p>{details.proof.text}</p>
					<a href={details.proof.href}>{details.proof.linkLabel}</a>
					{details.proof.related && <div><a href={details.proof.related.href}>{details.proof.related.label}</a></div>}
				</figcaption>
			</figure>
		</article>
	);
}
