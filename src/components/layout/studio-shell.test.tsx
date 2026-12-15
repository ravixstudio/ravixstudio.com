import { match } from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { StudioFooter, StudioHeader } from "./studio-shell";

test("keeps the Ravix mark decorative next to the brand name", () => {
	const mark = "<svg[^>]*viewBox=\"0 0 42 42\"[^>]*aria-hidden=\"true\"[^>]*>.*?</svg>";
	match(renderToStaticMarkup(<StudioHeader />), new RegExp(`<a[^>]*href="/"[^>]*>${mark}Ravix Studio</a>`));
	const footer = renderToStaticMarkup(<StudioFooter />);
	match(footer, new RegExp(`<a[^>]*href="/"[^>]*>${mark}© \\d{4} Ravix Studio</a>`));
	for (const href of ["/pricing", "/terms", "/privacy", "/refunds"]) {
		match(footer, new RegExp(`<a[^>]*href="${href}"[^>]*>`));
	}
});
