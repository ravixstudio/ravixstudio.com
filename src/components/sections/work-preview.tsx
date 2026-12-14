"use client";

import { RiPlayMiniFill, RiStopMiniFill } from "@remixicon/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";

const previewSizes = "(min-width: 1264px) 390px, (min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw";

export function WorkPreview({ slug, name, alt }: { slug: string; name: string; alt: string }) {
	const videoRef = useRef<HTMLVideoElement>(null);
	const [status, setStatus] = useState<"idle" | "loading" | "playing" | "failed">("idle");
	const requested = status === "loading" || status === "playing";
	const file = `/work/${slug}`;

	function togglePreview() {
		if (requested) {
			setStatus("idle");
			return;
		}

		// Mount on demand, but keep play() inside the user gesture for Safari.
		flushSync(() => setStatus("loading"));
		const video = videoRef.current;
		video?.play().catch(() => {
			if (videoRef.current === video) setStatus("failed");
		});
	}

	return (
		<div>
			<div className="relative aspect-[8/5] overflow-hidden border-b border-foreground/9 bg-background">
				<picture>
					<source type="image/webp" srcSet={`${file}-480.webp 480w, ${file}-800.webp 800w, ${file}-1440.webp 1440w`} sizes={previewSizes} />
					<Image src={`${file}-800.webp`} alt={alt} width={800} height={500} loading="lazy" unoptimized className="block h-auto w-full" />
				</picture>
				{requested && (
					<video
						ref={videoRef}
						src={`${file}-preview.webm`}
						muted
						loop
						playsInline
						aria-hidden="true"
						onPlaying={() => setStatus("playing")}
						onError={() => setStatus("failed")}
						className={`absolute inset-0 h-full w-full ${status === "playing" ? "opacity-100" : "opacity-0"}`}
					/>
				)}
			</div>
			<div className="flex min-h-11 items-center gap-2 border-b border-foreground/9 bg-background/60 px-3">
				<button
					type="button"
					onClick={togglePreview}
					className="inline-flex min-h-11 cursor-pointer items-center gap-1 rounded-sm px-1 text-xs font-medium underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground"
				>
					{requested ? <RiStopMiniFill size={17} aria-hidden="true" /> : <RiPlayMiniFill size={17} aria-hidden="true" />}
					{requested ? "Stop preview" : "Play preview"}<span className="sr-only"> for {name}</span>
				</button>
				{status === "failed" && <span role="status" className="text-xs text-[var(--muted)]">Preview unavailable.</span>}
			</div>
		</div>
	);
}
