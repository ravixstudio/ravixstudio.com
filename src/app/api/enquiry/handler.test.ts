import { deepEqual, equal } from "node:assert/strict";
import { test } from "node:test";
import { createEnquiryHandler } from "./handler";

const settings = { enabled: true, to: "inbox@example.test", key: "mock" };
const form = { name: "Test Founder", email: "founder@example.test", project: "mac", message: "A timer for Mac." };

function request(body: unknown, headers?: HeadersInit) {
	return new Request("http://localhost/api/enquiry", {
		method: "POST",
		headers,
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

test("cancels a body without Content-Length as soon as it exceeds the byte limit", async () => {
	let pulls = 0;
	let cancelled = false;
	let calls = 0;
	const chunk = new TextEncoder().encode("é".repeat(6001));
	const body = new ReadableStream<Uint8Array>({
		pull(controller) {
			pulls++;
			if (pulls <= 2) controller.enqueue(chunk);
			else controller.close();
		},
		cancel() {
			cancelled = true;
		},
	}, { highWaterMark: 0 });
	const init = { method: "POST", body, duplex: "half" } as const;
	const input = new Request("http://localhost/api/enquiry", init);
	const handler = createEnquiryHandler(() => settings, async () => {
		calls++;
		return new Response(null, { status: 201 });
	});

	equal(input.headers.has("Content-Length"), false);
	equal((await handler(input)).status, 413);
	equal(pulls, 2);
	equal(cancelled, true);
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

test("limits by nginx's client address first, with a Vercel fallback", async () => {
	const handler = createEnquiryHandler(() => settings, async () => new Response(null, { status: 201 }));
	const nginxIp = "192.0.2.1";
	const vercelIp = "192.0.2.2";
	for (let attempt = 0; attempt < 5; attempt++) {
		equal((await handler(request(form, { "x-real-ip": nginxIp, "x-vercel-forwarded-for": vercelIp }))).status, 200);
	}
	equal((await handler(request(form, { "x-real-ip": nginxIp }))).status, 429);
	equal((await handler(request(form, { "x-vercel-forwarded-for": vercelIp }))).status, 200);
	equal((await handler(request(form, { "x-vercel-forwarded-for": nginxIp + ", " + vercelIp }))).status, 429);
});

test("includes a live link and target date in an iOS audit enquiry", async () => {
	const liveUrl = "https://apps.apple.com/us/app/example/id123456789";
	const targetDate = "2028-02-29";
	let calls = 0;
	const handler = createEnquiryHandler(() => settings, async (_url, init) => {
		calls++;
		const payload = JSON.parse(String(init?.body));
		equal(payload.textContent, `Name: Test Founder\nEmail: founder@example.test\nProject: iOS app audit\nBudget: Not provided\nLive URL: ${liveUrl}\nTarget date: ${targetDate}\n\nA timer for Mac.`);
		return new Response(null, { status: 201 });
	});
	equal((await handler(request({ ...form, project: "ios-audit", liveUrl, targetDate }))).status, 200);
	equal(calls, 1);
});

test("rejects invalid optional links and dates without sending", async () => {
	let calls = 0;
	const invalidFields = [
		{ liveUrl: "javascript:alert(1)" }, { liveUrl: "https://example.test\nExtra line" },
		{ liveUrl: "https://user:password@example.test" }, { liveUrl: "https://example.test/" + "a".repeat(2048) },
		{ liveUrl: 123 }, { targetDate: "2027-02-29" }, { targetDate: "2028-4-1" }, { targetDate: null },
	];
	for (const fields of invalidFields) {
		const handler = createEnquiryHandler(() => settings, async () => {
			calls++;
			return new Response(null, { status: 201 });
		});
		equal((await handler(request({ ...form, ...fields }))).status, 400);
	}
	equal(calls, 0);
});

test("accepts a combined web and mobile app enquiry", async () => {
	let calls = 0;
	const handler = createEnquiryHandler(() => settings, async (_url, init) => {
		calls++;
		equal(JSON.parse(String(init?.body)).textContent.split("\n")[2], "Project: Web + mobile app");
		return new Response(null, { status: 201 });
	});
	equal((await handler(request({ ...form, project: "web-mobile" }))).status, 200);
	equal(calls, 1);
});
