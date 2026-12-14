import { doesNotMatch, equal, match } from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import WorkPage from "./page";

test("shows the three concepts with lazy posters, on-demand motion, and separate live links", () => {
	const html = renderToStaticMarkup(<WorkPage />);
	const cards = html.match(/<article\b[\s\S]*?<\/article>/g) ?? [];
	equal(cards.length, 3);

	for (const [index, [slug, name]] of [["oastwell", "Oastwell"], ["veld", "Veld"], ["albarrada", "Albarrada"]].entries()) {
		const card = cards[index];
		match(card, new RegExp(`<h2[^>]*>${name}</h2>`));
		match(card, /Concept project by Ravix Studio/);
		match(card, new RegExp(`<img(?=[^>]*loading="lazy")(?=[^>]*src="/work/${slug}-800\\.webp")(?=[^>]*alt="[^"]+")[^>]*>`));
		match(card, /<button[^>]*>[\s\S]*?Play preview/);
		doesNotMatch(card, /<video\b/);
		match(card, new RegExp(`<a href="https://${slug}\\.ravixstudio\\.com" target="_blank" rel="noopener noreferrer"[^>]*>View live site[\\s\\S]*?opens in a new tab`));
	}
});
