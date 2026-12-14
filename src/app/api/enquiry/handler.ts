import { projectTypes, studioEmail } from "../../../components/work-with-us/content";

type DeliveryConfig = { enabled: boolean; to?: string; key?: string };

const WINDOW_MS = 10 * 60 * 1000;
const MAX_SOURCES = 1000;
const BODY_LIMIT = 24_000;
const emailPattern = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const unavailable = "The form isn’t taking enquiries right now. You can email us instead.";

function reply(status: number, message: string, headers?: HeadersInit) {
	return Response.json(status < 400 ? { message } : { error: message }, { status, headers });
}

function readText(body: Record<string, unknown>, field: string, max: number) {
	const raw = body[field];
	if (typeof raw !== "string") return undefined;
	const value = raw.trim();
	return value.length <= max ? value : undefined;
}

function isWebUrl(value: string) {
	if (!/^https?:\/\//i.test(value) || /\s/.test(value)) return false;
	try {
		const url = new URL(value);
		return !url.username && !url.password;
	} catch {
		return false;
	}
}

function isCalendarDate(value: string) {
	if (!/^(?!0000)\d{4}-\d{2}-\d{2}$/.test(value)) return false;
	const date = new Date(value);
	return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

async function readBody(request: Request) {
	if (Number(request.headers.get("content-length")) > BODY_LIMIT) return null;
	if (!request.body) return "";

	const reader = request.body.getReader();
	const decoder = new TextDecoder();
	let bytes = 0;
	let text = "";
	try {
		while (true) {
			const { done, value } = await reader.read();
			if (done) return text + decoder.decode();
			bytes += value.byteLength;
			if (bytes > BODY_LIMIT) {
				void reader.cancel().catch(() => {});
				return null;
			}
			text += decoder.decode(value, { stream: true });
		}
	} finally {
		reader.releaseLock();
	}
}

export function createEnquiryHandler(config: () => DeliveryConfig, deliver = globalThis.fetch) {
	const rate = new Map<string, { count: number; expires: number }>();

	return async (request: Request) => {
		const { enabled, to, key } = config();
		if (!enabled || !to || !emailPattern.test(to) || !key) return reply(503, unavailable);

		const now = Date.now();
		for (const [source, entry] of rate) {
			if (entry.expires <= now) rate.delete(source);
		}
		// Vercel sets this header at the proxy; other hosts share a fallback bucket.
		const source = request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim().slice(0, 64) || "unknown";
		const entry = rate.get(source);
		if ((entry && entry.count >= 5) || (!entry && rate.size >= MAX_SOURCES)) {
			return reply(429, "Too many attempts. Please wait a few minutes and try again.", {
				"Retry-After": String(Math.ceil(((entry?.expires ?? now + WINDOW_MS) - now) / 1000)),
			});
		}
		if (entry) entry.count++;
		else rate.set(source, { count: 1, expires: now + WINDOW_MS });

		let raw: unknown;
		try {
			const text = await readBody(request);
			if (text === null) return reply(413, "Your message is too long.");
			raw = JSON.parse(text);
		} catch {
			return reply(400, "We couldn’t read your message. Please try again.");
		}
		if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
			return reply(400, "Please fill out the form before sending.");
		}

		const body = raw as Record<string, unknown>;
		const success = "Thanks. We’ll be in touch.";
		if (body.companyWebsite !== undefined && body.companyWebsite !== "") return reply(200, success);

		const name = readText(body, "name", 100);
		const email = readText(body, "email", 254);
		const project = projectTypes.find(({ id }) => id === body.project);
		const budget = body.budget === undefined ? "" : readText(body, "budget", 100);
		const message = readText(body, "message", 4000);
		if (!name || !email || !emailPattern.test(email) || !project || budget === undefined || !message) {
			return reply(400, "Check your name, email, project type and message, then try again.");
		}
		const liveUrl = body.liveUrl === undefined ? "" : readText(body, "liveUrl", 2048);
		if (liveUrl === undefined || (liveUrl && !isWebUrl(liveUrl))) {
			return reply(400, "Enter a link starting with https:// or http://, or leave it blank.");
		}
		const targetDate = body.targetDate === undefined ? "" : readText(body, "targetDate", 10);
		if (targetDate === undefined || (targetDate && !isCalendarDate(targetDate))) {
			return reply(400, "Enter a valid target date, or leave it blank.");
		}

		try {
			const response = await deliver("https://api.brevo.com/v3/smtp/email", {
				method: "POST",
				headers: { "api-key": key, "Content-Type": "application/json" },
				signal: AbortSignal.timeout(8000),
				body: JSON.stringify({
					sender: { name: "Ravix Studio", email: studioEmail },
					to: [{ email: to }],
					replyTo: { email },
					subject: "New Ravix Studio project enquiry",
					textContent: [
						"Name: " + name,
						"Email: " + email,
						"Project: " + project.title,
						"Budget: " + (budget || "Not provided"),
						...(liveUrl ? ["Live URL: " + liveUrl] : []),
						...(targetDate ? ["Target date: " + targetDate] : []),
						"",
						message,
					].join("\n"),
				}),
			});
			if (response.ok) return reply(200, success);
		} catch {
			// The form offers email as a fallback if the provider is unavailable.
		}
		return reply(502, "We couldn’t send your message. Please try again or email us instead.");
	};
}
