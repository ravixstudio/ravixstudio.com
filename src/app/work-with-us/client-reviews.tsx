import Image from "next/image";
import type { ClientReview } from "@/components/work-with-us/reviews";
import styles from "./page.module.css";

export function ClientReviews({ reviews }: { reviews: readonly ClientReview[] }) {
	if (reviews.length === 0) return null;

	return (
		<section className={styles.section} aria-labelledby="reviews-title">
			<div className={styles.sectionHeading}>
				<h2 id="reviews-title">What clients say.</h2>
			</div>
			<div className={styles.grid}>
				{reviews.map(({ quote, name, role, company, url, avatar }) => (
					<figure key={JSON.stringify([company, name, quote])} className={styles.card}>
						<blockquote>{quote}</blockquote>
						<figcaption className={styles.reviewCaption}>
							{avatar && <Image src={avatar} alt="" width={40} height={40} unoptimized />}
							<div>
								<strong>{name}</strong>
								<p>{role}, {url ? <a href={url}>{company}</a> : company}</p>
							</div>
						</figcaption>
					</figure>
				))}
			</div>
		</section>
	);
}
