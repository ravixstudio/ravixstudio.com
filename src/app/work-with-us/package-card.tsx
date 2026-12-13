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
		<article className={`${styles.card} ${styles.packageCard}`}>
			<h3>{details.title}</h3>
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
		</article>
	);
}
