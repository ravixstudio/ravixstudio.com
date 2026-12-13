import { equal, match } from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { ClientReviews } from "./client-reviews";

test("renders nothing when there are no client reviews", () => {
	equal(renderToStaticMarkup(<ClientReviews reviews={[]} />), "");
});

test("renders the review and attribution when one is provided", () => {
	const html = renderToStaticMarkup(<ClientReviews reviews={[{
		quote: "Synthetic fixture quote for a rendering test.",
		name: "Fixture Name",
		role: "Fixture Role",
		company: "Fixture Company",
		url: "https://example.test/",
	}]} />);

	match(html, /<h2 id="reviews-title">What clients say\.<\/h2>/);
	match(html, /<blockquote>Synthetic fixture quote for a rendering test\.<\/blockquote>/);
	match(html, /<strong>Fixture Name<\/strong>/);
	match(html, /Fixture Role, <a href="https:\/\/example\.test\/">Fixture Company<\/a>/);
});
