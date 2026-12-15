import type { MetadataRoute } from "next";
import { keytoneArticle } from "@/lib/keytone-article";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
	return [
		"/",
		"/writing",
		keytoneArticle.path,
		"/work",
		"/work-with-us",
		"/pricing",
		"/terms",
		"/privacy",
		"/refunds",
	].map((path) => ({ url: siteUrl + path }));
}
