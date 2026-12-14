"use client";

import { RiPlayMiniFill, RiStopMiniFill } from "@remixicon/react";
import Image from "next/image";
import { useState } from "react";

const previewSizes = "(min-width: 1264px) 390px, (min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw";

export function WorkPreview({ slug, name, alt }: { slug: string; name: string; alt: string }) {
	const [requested, setRequested] = useState(false);
	const [playing, setPlaying] = useState(false);
	const [failed, setFailed] = useState(false);
	const file = `/work/${slug}`;

	function togglePreview() {
		setRequested(!requested);
		setPlaying(false);
		setFailed(false);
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
						src={`${file}-preview.webm`}
						autoPlay
						muted
						loop
						playsInline
						aria-hidden="true"
						onPlaying={() => setPlaying(true)}
						onError={() => { setRequested(false); setPlaying(false); setFailed(true); }}
						className={`absolute inset-0 h-full w-full ${playing ? "opacity-100" : "opacity-0"}`}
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
				{failed && <span role="status" className="text-xs text-[var(--muted)]">Preview unavailable.</span>}
			</div>
		</div>
	);
}
