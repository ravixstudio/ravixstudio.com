import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/layout/legal-page";
import { siteUrl } from "@/lib/site";

const title = "Terms & Conditions | Ravix Studio";
const description =
	"Terms and conditions for Ravix Studio software, licences, free trials, updates, and purchases.";
const url = `${siteUrl}/terms`;

export const metadata: Metadata = {
	title,
	description,
	alternates: { canonical: url },
	openGraph: { title, description, url, type: "website", siteName: "Ravix Studio" },
	twitter: { card: "summary", title, description },
};

export default function TermsPage() {
	return (
		<LegalPage
			eyebrow="Legal"
			titleLead="Terms &"
			titleAccent="Conditions."
			subtitle="Plain terms for downloading, trying, and buying software made by Ravix Studio."
			updated="15 December 2026"
		>
			<section>
				<h2>Who we are</h2>
				<p>
					These terms apply to websites and software published by{" "}
					<strong>Ravix Studio</strong>, an independent software studio based in
					India (&ldquo;we&rdquo;, &ldquo;us&rdquo;). By downloading or
					purchasing our software, you agree to these terms.
				</p>
			</section>

			<section>
				<h2>Payments &amp; Merchant of Record</h2>
				<p>
					Paid app orders are processed by <strong>Dodo Payments</strong>, which
					acts as our Merchant of Record. Dodo Payments handles checkout,
					invoicing, payment processing, and applicable sales taxes or VAT/GST.
					Prices are listed in USD on our <Link href="/pricing">Pricing</Link>{" "}
					page.
				</p>
			</section>

			<section>
				<h2>Licence for one-time purchases</h2>
				<ul>
					<li>
						When you buy a one-time licence for a Ravix Studio app, we grant you
						a non-exclusive, non-transferable licence to install and use the app
						for your own personal or business use on Macs you own or control,
						subject to the activation limit shown at checkout or in the app.
					</li>
					<li>
						You may not resell, rent, redistribute, share licence keys publicly,
						or reverse engineer the licensing mechanism.
					</li>
					<li>
						We retain ownership of the software, brand assets, and intellectual
						property.
					</li>
				</ul>
			</section>

			<section>
				<h2>Free trials &amp; legacy free installs</h2>
				<p>
					Paid macOS apps include a 14-day free trial so you can test the app on
					your Mac before buying. After the trial ends, a valid licence key is
					required to continue using paid features. For KeyQuite, users who
					already installed the earlier free version keep it free.
				</p>
			</section>

			<section>
				<h2>Updates via Sparkle</h2>
				<p>
					Our macOS apps use the Sparkle framework to check for updates. Updates
					are signed and optional — the app asks before installing a new
					version. Bug fixes and minor updates within the current release line
					are included at no extra cost.
				</p>
			</section>

			<section>
				<h2>Refunds</h2>
				<p>
					See our <Link href="/refunds">Refund Policy</Link> for when and how we
					issue refunds through Dodo Payments.
				</p>
			</section>

			<section>
				<h2>Provided &ldquo;as is&rdquo; &amp; limitation of liability</h2>
				<p>
					Our websites and apps are provided &ldquo;as is&rdquo; without
					warranties of any kind, express or implied, including fitness for a
					particular purpose or uninterrupted operation. macOS updates or third-party
					software may occasionally affect how a utility behaves.
				</p>
				<p className="mt-3">
					To the maximum extent permitted by applicable law, Ravix Studio is not
					liable for any indirect, incidental, or consequential damages, or loss
					of data or profits. Our total liability for any claim related to a
					paid app is limited to the amount you paid for that app.
				</p>
			</section>

			<section>
				<h2>Moneta</h2>
				<p>
					Moneta has its own{" "}
					<a
						href="https://moneta.ravixstudio.com/terms"
						target="_blank"
						rel="noopener noreferrer"
					>
						Terms of Service
					</a>{" "}
					covering the Moneta service and account features.
				</p>
			</section>

			<section>
				<h2>Governing law</h2>
				<p>
					These terms are governed by the laws of India, without regard to
					conflict-of-law rules. Nothing in these terms limits any mandatory
					consumer protection rights you have under the laws of your country.
				</p>
			</section>

			<section>
				<h2>Changes &amp; contact</h2>
				<p>
					We may update these terms as our products evolve and will update the
					date at the top of this page when we do. Questions? Email{" "}
					<a href="mailto:hey@ravixstudio.com">hey@ravixstudio.com</a>.
				</p>
			</section>
		</LegalPage>
	);
}
