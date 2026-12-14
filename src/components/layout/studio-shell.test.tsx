import { match } from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { StudioFooter, StudioHeader } from "./studio-shell";

test("keeps the Ravix mark decorative next to the brand name", () => {
	const mark = "<svg[^>]*viewBox=\"0 0 42 42\"[^>]*aria-hidden=\"true\"[^>]*>.*?</svg>";
	match(renderToStaticMarkup(<StudioHeader />), new RegExp(`<a[^>]*href="/"[^>]*>${mark}Ravix Studio</a>`));
	match(renderToStaticMarkup(<StudioFooter />), new RegExp(`<a[^>]*href="/"[^>]*>${mark}© \\d{4} Ravix Studio</a>`));
});
