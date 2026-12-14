import { equal } from "node:assert/strict";
import { test } from "node:test";
import { subscribeToNewsletter } from "./brevo";

test("uses the configured confirmation origin, defaulting to the production site", async () => {
	const { SITE_URL, BREVO_API_KEY, BREVO_NEWSLETTER_LIST_ID, BREVO_CONFIRM_TEMPLATE_ID } = process.env;
	const fetch = globalThis.fetch;
	const redirects: string[] = [];
	try {
		process.env.BREVO_API_KEY = "test-key";
		process.env.BREVO_NEWSLETTER_LIST_ID = "6";
		process.env.BREVO_CONFIRM_TEMPLATE_ID = "5";
		globalThis.fetch = async (_url, init) => {
			if (init?.method !== "POST") return new Response(null, { status: 404 });
			redirects.push(JSON.parse(String(init.body)).redirectionUrl);
			return new Response(null, { status: 201 });
		};
		process.env.SITE_URL = "https://next.ravixstudio.com/";
		await subscribeToNewsletter("test@example.test", "ravixstudio.com");
		delete process.env.SITE_URL;
		await subscribeToNewsletter("test@example.test", "ravixstudio.com");
		equal(redirects[0], "https://next.ravixstudio.com/newsletter/confirmed");
		equal(redirects[1], "https://www.ravixstudio.com/newsletter/confirmed");
	} finally {
		globalThis.fetch = fetch;
		for (const [key, value] of Object.entries({ SITE_URL, BREVO_API_KEY, BREVO_NEWSLETTER_LIST_ID, BREVO_CONFIRM_TEMPLATE_ID })) {
			if (value === undefined) delete process.env[key];
			else process.env[key] = value;
		}
	}
});
