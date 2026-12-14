import { siteUrl } from "@/lib/site";

const BREVO_API = "https://api.brevo.com/v3";

type BrevoContact = { listIds?: number[] };

function brevoConfig() {
	const apiKey = process.env.BREVO_API_KEY;
	const listId = Number(process.env.BREVO_NEWSLETTER_LIST_ID);
	const confirmTemplateId = Number(process.env.BREVO_CONFIRM_TEMPLATE_ID);
	if (!apiKey || !Number.isInteger(listId) || !Number.isInteger(confirmTemplateId)) {
		throw new Error(
			"BREVO_API_KEY, BREVO_NEWSLETTER_LIST_ID and BREVO_CONFIRM_TEMPLATE_ID must be set",
		);
	}
	return { apiKey, listId, confirmTemplateId };
}

async function brevo(apiKey: string, path: string, init?: RequestInit) {
	return fetch(BREVO_API + path, {
		...init,
		headers: {
			"api-key": apiKey,
			accept: "application/json",
			"content-type": "application/json",
			...init?.headers,
		},
		signal: AbortSignal.timeout(8000),
		cache: "no-store",
	});
}

async function failure(response: Response, action: string) {
	return new Error(`Brevo ${action} failed: ${response.status} ${await response.text()}`);
}

export async function subscribeToNewsletter(
	email: string,
	source: string,
): Promise<"confirmation_sent" | "already_subscribed"> {
	const { apiKey, listId, confirmTemplateId } = brevoConfig();

	const existing = await brevo(apiKey, `/contacts/${encodeURIComponent(email)}`);
	if (existing.ok) {
		const contact: BrevoContact = await existing.json();
		if (contact.listIds?.includes(listId)) {
			return "already_subscribed";
		}
	} else if (existing.status !== 404) {
		throw await failure(existing, "contact lookup");
	}

	// Brevo emails a confirmation link and only adds the contact to the list once it is clicked.
	const confirmation = await brevo(apiKey, "/contacts/doubleOptinConfirmation", {
		method: "POST",
		body: JSON.stringify({
			email,
			includeListIds: [listId],
			templateId: confirmTemplateId,
			redirectionUrl: new URL("/newsletter/confirmed", process.env.SITE_URL?.trim() || siteUrl).href,
			attributes: { SOURCE: source },
		}),
	});
	if (!confirmation.ok) throw await failure(confirmation, "confirmation email");

	return "confirmation_sent";
}
