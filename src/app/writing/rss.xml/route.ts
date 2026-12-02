import { keytoneArticle } from "@/lib/keytone-article";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

function escapeXml(value: string) {
	return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

export function GET() {
	const articleUrl = siteUrl + keytoneArticle.path;
	const title = escapeXml(`${keytoneArticle.title}. ${keytoneArticle.subtitle}`);

	return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
	<channel>
		<title>Ravix Studio Writing</title>
		<link>${siteUrl}/writing</link>
		<description>Engineering notes from Ravix Studio.</description>
		<atom:link href="${siteUrl}/writing/rss.xml" rel="self" type="application/rss+xml" />
		<item>
			<title>${title}</title>
			<link>${articleUrl}</link>
			<guid>${articleUrl}</guid>
			<description>${escapeXml(keytoneArticle.description)}</description>
		</item>
	</channel>
</rss>`, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
