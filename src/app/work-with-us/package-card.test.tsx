import { equal, ok } from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { PackageCard } from "./package-card";
import { packages } from "./packages";

test("renders each approved price with its scope, estimated timeline, revisions and exclusions", () => {
	const approvedPrices = ["$2,500", "$6,000", "$8,000–$10,000"];
	equal(packages.length, approvedPrices.length);

	for (const [index, details] of packages.entries()) {
		const html = renderToStaticMarkup(<PackageCard details={details} />);
		for (const text of [
			details.title, approvedPrices[index], "What you get", ...details.deliverables,
			"Timeline", details.timeline, "Revisions", details.revisions, "Not included", ...details.notIncluded,
		]) {
			ok(html.includes(text), `Expected ${details.title} to render ${text}`);
		}
		if ("description" in details) ok(html.includes(details.description));
	}
});
