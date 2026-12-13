import { deepEqual, equal } from "node:assert/strict";
import { test } from "node:test";
import { createEnquiryHandler } from "./handler";

const settings = { enabled: true, to: "inbox@example.test", key: "mock" };
const form = { name: "Test Founder", email: "founder@example.test", project: "mac", message: "A timer for Mac." };

function request(body: unknown) {
	return new Request("http://localhost/api/enquiry", {
		method: "POST",
		body: JSON.stringify(body),
	});
}

test("rejects disabled and unconfigured delivery without calling Brevo", async () => {
	const fetchStub: typeof fetch = async () => { throw new Error("Unexpected delivery"); };
	for (const config of [{ ...settings, enabled: false }, { ...settings, to: undefined }, { ...settings, key: undefined }]) {
		const handler = createEnquiryHandler(() => config, fetchStub);
		equal((await handler(request(form))).status, 503);
	}
});

test("rejects invalid input and quietly discards a filled honeypot", async () => {
	let calls = 0;
	const handler = createEnquiryHandler(() => settings, async () => {
		calls++;
		return new Response(null, { status: 201 });
	});
	equal((await handler(request({ ...form, email: "not-an-email" }))).status, 400);
	equal((await handler(request({ ...form, project: "unknown" }))).status, 400);
	equal((await handler(request({ ...form, companyWebsite: "example.test" }))).status, 200);
	equal(calls, 0);
});

test("sends plain text to the configured inbox with the visitor as Reply-To", async () => {
	let calls = 0;
	const handler = createEnquiryHandler(() => settings, async (url, init) => {
		calls++;
		equal(url, "https://api.brevo.com/v3/smtp/email");
		equal(init?.method, "POST");
		const payload = JSON.parse(String(init?.body));
		deepEqual(payload.sender, { name: "Ravix Studio", email: "hey@ravixstudio.com" });
		deepEqual(payload.to, [{ email: settings.to }]);
		deepEqual(payload.replyTo, { email: form.email });
		equal(payload.textContent, "Name: Test Founder\nEmail: founder@example.test\nProject: Mac apps\nBudget: Not provided\n\nA timer for Mac.");
		return new Response(null, { status: 201 });
	});
	equal((await handler(request(form))).status, 200);
	equal(calls, 1);
});

test("handles provider failure and limits repeat attempts", async () => {
	let calls = 0;
	const handler = createEnquiryHandler(() => settings, async () => {
		calls++;
		return new Response(null, { status: 500 });
	});
	for (let attempt = 0; attempt < 5; attempt++) {
		equal((await handler(request(form))).status, 502);
	}
	const limited = await handler(request(form));
	equal(limited.status, 429);
	equal(limited.headers.has("Retry-After"), true);
	equal(calls, 5);
});
