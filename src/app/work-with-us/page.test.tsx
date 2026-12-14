import { doesNotMatch, match } from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import WorkWithUsPage from "./page";

test("links the selected concept work to the marketing website package and portfolio", () => {
	const html = renderToStaticMarkup(<WorkWithUsPage />);
	match(html, /href="#work"[^>]*>See our work/);
	match(html, /<section id="work"[^>]*>[\s\S]*?<h2[^>]*>Selected work<\/h2>[\s\S]*?href="#website-path"[^>]*>marketing website package<\/a>[\s\S]*?href="\/work"[^>]*>View portfolio/);
});

test("places the iOS audit after the refresh inside the native app path", () => {
	const html = renderToStaticMarkup(<WorkWithUsPage />);
	match(html, /<section id="app-path"[^>]*>(?:(?!<\/section>)[\s\S])*<article id="ios-refresh"[^>]*>[\s\S]*?<\/article><\/div><section[^>]*aria-labelledby="audit-title"[^>]*>[\s\S]*?<\/section><\/section><section id="web-mobile-path"/);
});

test("uses SITE_ENV on other hosts and preserves the Vercel gate", () => {
	const { SITE_ENV, VERCEL_ENV, WORK_WITH_US_LAUNCH } = process.env;
	const form = /Send enquiry/;
	const render = () => renderToStaticMarkup(<WorkWithUsPage />);
	try {
		process.env.SITE_ENV = "production";
		delete process.env.VERCEL_ENV;
		delete process.env.WORK_WITH_US_LAUNCH;
		doesNotMatch(render(), form);
		process.env.WORK_WITH_US_LAUNCH = "true";
		match(render(), form);
		delete process.env.WORK_WITH_US_LAUNCH;
		process.env.VERCEL_ENV = "preview";
		match(render(), form);
	} finally {
		for (const [key, value] of Object.entries({ SITE_ENV, VERCEL_ENV, WORK_WITH_US_LAUNCH })) {
			if (value === undefined) delete process.env[key];
			else process.env[key] = value;
		}
	}
});
