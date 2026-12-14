import { RiCheckLine } from "@remixicon/react";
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
			<h4 id={`${details.id}-title`}>{details.title}</h4>
			<p className={styles.priceLabel}>{details.priceLabel ?? "Example scope"}</p>
			<p className={styles.price}>{priceLabel} <small>USD</small></p>
			{details.description && <p className={styles.packageDescription}>{details.description}</p>}
			<h5>What you get</h5>
			<ul className={styles.deliverables} role="list">
				{details.deliverables.map((item) => (
					<li key={item}><RiCheckLine aria-hidden="true" />{item}</li>
				))}
			</ul>
			<dl className={styles.packageMeta}>
				<div><dt>Timeline</dt><dd>{details.timeline}</dd></div>
				<div><dt>Revisions</dt><dd>{details.revisions}</dd></div>
			</dl>
			<h5>Not included</h5>
			<ul className={styles.exclusions}>
				{details.notIncluded.map((item) => <li key={item}>{item}</li>)}
			</ul>
			{details.done && <div><h5>What done looks like</h5><p>{details.done}</p></div>}
		</article>
	);
}
