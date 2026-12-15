import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/legal-page";
import { siteUrl } from "@/lib/site";

const title = "Refund Policy | Ravix Studio";
const description =
	"Try first with our 14-day free trial, and how to request a refund within 14 days of purchase through Dodo Payments.";
const url = `${siteUrl}/refunds`;

export const metadata: Metadata = {
	title,
	description,
	alternates: { canonical: url },
	openGraph: { title, description, url, type: "website", siteName: "Ravix Studio" },
	twitter: { card: "summary", title, description },
};

export default function RefundsPage() {
	return (
		<LegalPage
			eyebrow="Legal"
			titleLead="Refund"
			titleAccent="Policy."
			subtitle="Try every paid app free for 14 days first. If something goes wrong with a purchase, we’ll make it right."
			updated="15 December 2026"
		>
			<section>
				<h2>Try before you buy</h2>
				<p>
					Every paid Ravix Studio macOS app includes a full{" "}
					<strong>14-day free trial</strong>. Please download the app and test
					it on your Mac and setup before purchasing a licence.
				</p>
			</section>

			<section>
				<h2>When we issue a refund</h2>
				<p>
					If a purchase goes wrong, email us within{" "}
					<strong>14 days of purchase</strong> and we will issue a full refund
					through <strong>Dodo Payments</strong> (our Merchant of Record). This
					includes cases such as:
				</p>
				<ul className="mt-3">
					<li>You were accidentally charged twice for the same purchase.</li>
					<li>Your licence key fails to activate and we cannot resolve it.</li>
					<li>
						The app does not work as described on a supported Mac and macOS
						version.
					</li>
				</ul>
			</section>

			<section>
				<h2>How to request a refund</h2>
				<p>
					Email{" "}
					<a href="mailto:hey@ravixstudio.com">hey@ravixstudio.com</a> within 14
					days of your purchase with the email address or order/receipt ID from
					Dodo Payments and a short note on what went wrong. Once approved,
					refunds are processed back to your original payment method through
					Dodo Payments and your licence key is deactivated.
				</p>
			</section>

			<section>
				<h2>Contact</h2>
				<p>
					Ravix Studio (India) —{" "}
					<a href="mailto:hey@ravixstudio.com">hey@ravixstudio.com</a>.
				</p>
			</section>
		</LegalPage>
	);
}
