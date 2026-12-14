import { match } from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import WorkWithUsPage from "./page";

test("places the iOS audit after the refresh inside the native app path", () => {
	const html = renderToStaticMarkup(<WorkWithUsPage />);
	match(html, /<section id="app-path"[^>]*>(?:(?!<\/section>)[\s\S])*<article id="ios-refresh"[^>]*>[\s\S]*?<\/article><\/div><section[^>]*aria-labelledby="audit-title"[^>]*>[\s\S]*?<\/section><\/section><section id="web-mobile-path"/);
});
