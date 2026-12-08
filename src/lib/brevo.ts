const BREVO_API = "https://api.brevo.com/v3";

type BrevoContact = { emailBlacklisted?: boolean; listIds?: number[] };

function brevoConfig() {
	const apiKey = process.env.BREVO_API_KEY;
	const listId = Number(process.env.BREVO_NEWSLETTER_LIST_ID);
	if (!apiKey || !Number.isInteger(listId)) {
		throw new Error("BREVO_API_KEY and BREVO_NEWSLETTER_LIST_ID must be set");
	}
	const welcomeTemplateId = Number(process.env.BREVO_WELCOME_TEMPLATE_ID) || undefined;
	return { apiKey, listId, welcomeTemplateId };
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
): Promise<"subscribed" | "already_subscribed"> {
	const { apiKey, listId, welcomeTemplateId } = brevoConfig();

	const existing = await brevo(apiKey, `/contacts/${encodeURIComponent(email)}`);
	if (existing.ok) {
		const contact: BrevoContact = await existing.json();
		if (!contact.emailBlacklisted && contact.listIds?.includes(listId)) {
			return "already_subscribed";
		}
	} else if (existing.status !== 404) {
		throw await failure(existing, "contact lookup");
	}

	const upsert = await brevo(apiKey, "/contacts", {
		method: "POST",
		body: JSON.stringify({
			email,
			listIds: [listId],
			updateEnabled: true,
			emailBlacklisted: false,
			attributes: { SOURCE: source },
		}),
	});
	if (!upsert.ok) throw await failure(upsert, "contact upsert");

	if (welcomeTemplateId) {
		const welcome = await brevo(apiKey, "/smtp/email", {
			method: "POST",
			body: JSON.stringify({ templateId: welcomeTemplateId, to: [{ email }] }),
		});
		if (!welcome.ok) console.error(await failure(welcome, "welcome email"));
	}

	return "subscribed";
}
