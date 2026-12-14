import { deepEqual, ok } from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { PackageCard } from "./package-card";
import { buyerPaths, type ServicePackage } from "./packages";

test("groups package scopes into three buyer paths with unchanged prices and a proposed combined estimate", () => {
	deepEqual(buyerPaths.map(({ id, packages }) => [id, packages.map((pkg) => pkg.id)]), [
		["website-path", ["website"]],
		["app-path", ["mac-mvp", "ios-refresh"]],
		["web-mobile-path", ["web-mobile-mvp"]],
	]);
	const packages: ServicePackage[] = buyerPaths.flatMap<ServicePackage>((path) => path.packages);
	const expectedPrices = ["$2,500", "$6,000", "$8,000–$10,000", "$12,000"];

	for (const [index, details] of packages.entries()) {
		const html = renderToStaticMarkup(<PackageCard details={details} />);
		ok(html.includes(`id="${details.id}"`));
		for (const text of [
			details.title, expectedPrices[index], "What you get", ...details.deliverables,
			"Timeline", details.timeline, "Revisions", details.revisions, "Not included", ...details.notIncluded,
		]) {
			ok(html.includes(text), `Expected ${details.title} to render ${text}`);
		}
		if (details.description) ok(html.includes(details.description));
		if (details.done) ok(html.includes(details.done));
		if (details.id === "web-mobile-mvp") ok(html.includes("Proposed starting estimate"));
		ok(!html.includes("<figure"));
	}
});
