import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/layout/legal-page";
import { siteUrl } from "@/lib/site";

const title = "Privacy Policy | Ravix Studio";
const description =
	"What data Ravix Studio websites and apps actually collect, why we collect it, and how to contact us.";
const url = `${siteUrl}/privacy`;

export const metadata: Metadata = {
	title,
	description,
	alternates: { canonical: url },
	openGraph: { title, description, url, type: "website", siteName: "Ravix Studio" },
	twitter: { card: "summary", title, description },
};

export default function PrivacyPage() {
	return (
		<LegalPage
			eyebrow="Legal"
			titleLead="Privacy"
			titleAccent="Policy."
			subtitle="An honest list of what our websites and apps actually collect — and what they don’t."
			updated="15 December 2026"
		>
			<section>
				<h2>Who we are</h2>
				<p>
					This policy covers <strong>ravixstudio.com</strong> and the desktop
					apps and product sites published by <strong>Ravix Studio</strong>, an
					independent software studio based in India. For any privacy question
					or data deletion request, email{" "}
					<a href="mailto:hey@ravixstudio.com">hey@ravixstudio.com</a>.
				</p>
			</section>

			<section>
				<h2>Web server logs &amp; Sparkle update checks</h2>
				<p>
					Our sites and app downloads are hosted behind nginx on our server.
					For every page visit, <code>.dmg</code> download, and daily Sparkle
					update check (<code>appcast.xml</code>), nginx records standard access
					logs containing your IP
					address, timestamp, requested URL, HTTP status code, and user agent
					(which includes the app version for Sparkle checks). We use these logs
					to keep the servers reliable, diagnose issues, and measure basic
					download counts.
				</p>
			</section>

			<section>
				<h2>Work with us enquiry form</h2>
				<p>
					When you submit the enquiry form on{" "}
					<Link href="/work-with-us">/work-with-us</Link>, we collect your name,
					email address, project type, message, and any optional budget, live
					URL, or target date you choose to enter. Our server forwards the
					submission to <strong>hey@ravixstudio.com</strong> using{" "}
					<strong>Brevo</strong> (Sendinblue SAS) so we can reply to your
					enquiry. To prevent abuse, our server also keeps your IP address in
					memory for up to 10 minutes for rate limiting; it is not written to a
					database.
				</p>
			</section>

			<section>
				<h2>Newsletter &amp; optional download forms</h2>
				<p>
					If you subscribe to the Ravix Studio newsletter (or choose to enter
					your name and email in the optional download form on our product
					sites), your details are stored with <strong>Brevo</strong>. Newsletter
					sign-ups use double opt-in, and every email includes an unsubscribe
					link. You can download our apps without submitting the form.
				</p>
			</section>

			<section>
				<h2>Payments &amp; licence activation (Dodo Payments)</h2>
				<p>
					Paid app purchases are handled by <strong>Dodo Payments</strong> as
					our Merchant of Record. Dodo Payments collects and processes your
					payment method, billing details, email address, and tax information
					under its own privacy policy — we do not see or store your card
					details.
				</p>
				<p className="mt-3">
					When you activate or verify a licence key inside a paid macOS app
					(such as KeyQuite), the app sends your licence key and a device
					instance identifier to Dodo Payments (<code>dodopayments.com</code>)
					to confirm
					activation, and stores your licence state locally in your Mac&rsquo;s
					Keychain.
				</p>
			</section>

			<section>
				<h2>Analytics</h2>
				<ul>
					<li>
						<strong>ravixstudio.com:</strong> loads Google Analytics (Google
						LLC) when analytics is enabled for the deployment, to understand
						page visits and referrers.
					</li>
					<li>
						<strong>keytone.ravixstudio.com &amp; keyquite.ravixstudio.com:</strong>{" "}
						Google Analytics is disabled by default and only loads if you click
						&ldquo;Accept&rdquo; on the cookie banner. You can change your
						choice at any time via &ldquo;Cookie settings&rdquo; in the footer.
					</li>
				</ul>
			</section>

			<section>
				<h2>Our macOS apps (KeyTone &amp; KeyQuite)</h2>
				<p>
					KeyTone and KeyQuite run locally on your Mac. They never record,
					store, or transmit what you type. They do not include third-party
					analytics SDKs or advertising trackers. Their only network requests
					are the Sparkle update check and, for paid apps, licence verification
					with Dodo Payments when you activate a licence.
				</p>
				<p className="mt-3">
					Product-specific privacy details are also published at{" "}
					<a
						href="https://keytone.ravixstudio.com/privacy/"
						target="_blank"
						rel="noopener noreferrer"
					>
						keytone.ravixstudio.com/privacy
					</a>{" "}
					and{" "}
					<a
						href="https://keyquite.ravixstudio.com/privacy/"
						target="_blank"
						rel="noopener noreferrer"
					>
						keyquite.ravixstudio.com/privacy
					</a>
					.
				</p>
			</section>

			<section>
				<h2>Moneta</h2>
				<p>
					Moneta is a separate app with accounts and cloud data, covered by its
					own legal pages:{" "}
					<a
						href="https://moneta.ravixstudio.com/privacy"
						target="_blank"
						rel="noopener noreferrer"
					>
						Moneta Privacy Policy
					</a>
					,{" "}
					<a
						href="https://moneta.ravixstudio.com/terms"
						target="_blank"
						rel="noopener noreferrer"
					>
						Terms of Service
					</a>
					, and{" "}
					<a
						href="https://moneta.ravixstudio.com/support"
						target="_blank"
						rel="noopener noreferrer"
					>
						Support
					</a>
					.
				</p>
			</section>

			<section>
				<h2>Sharing, retention &amp; your rights</h2>
				<p>
					We do not sell your personal data. We share data only with the service
					providers listed above (Brevo, Dodo Payments, and Google Analytics
					where enabled) to operate our sites, emails, and payments. We keep
					newsletter and enquiry emails only as long as needed to communicate
					with you, and server logs are automatically rotated on our server.
				</p>
				<p className="mt-3">
					You can request access, correction, or deletion of your personal data
					at any time by emailing{" "}
					<a href="mailto:hey@ravixstudio.com">hey@ravixstudio.com</a>.
				</p>
			</section>
		</LegalPage>
	);
}
