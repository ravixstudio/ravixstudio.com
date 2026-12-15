import type { ReactNode } from "react";
import { StudioFooter, StudioHeader } from "@/components/layout/studio-shell";

type LegalPageProps = {
	eyebrow: string;
	titleLead: string;
	titleAccent: string;
	subtitle: string;
	updated?: string;
	children: ReactNode;
};

export function LegalPage({
	eyebrow,
	titleLead,
	titleAccent,
	subtitle,
	updated,
	children,
}: LegalPageProps) {
	return (
		<div className="flex min-h-screen flex-col bg-[#f6f4ef] text-[#141413]">
			<a
				href="#main"
				className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#141413] focus:px-4 focus:py-2 focus:text-sm focus:text-[#f6f4ef]"
			>
				Skip to content
			</a>
			<StudioHeader />
			<main
				id="main"
				tabIndex={-1}
				className="mx-auto w-full max-w-[820px] flex-1 px-6 pt-14 pb-20 sm:px-8 lg:pt-20 lg:pb-24"
			>
				<div className="mb-10">
					<p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.13em] text-[#5c5b56]">
						<span
							className="size-1.5 rounded-full bg-[#b94728]"
							aria-hidden="true"
						/>
						{eyebrow}
					</p>
					<h1 className="mt-4 text-[44px] font-medium leading-[1.02] tracking-[-0.04em] sm:text-[60px]">
						{titleLead}{" "}
						<em className="font-serif text-[1.08em] font-normal text-[#3a3936]">
							{titleAccent}
						</em>
					</h1>
					<p className="mt-4 max-w-[58ch] text-[16px] leading-relaxed text-[#5c5b56] sm:text-[17px]">
						{subtitle}
					</p>
					{updated && (
						<p className="mt-3 font-mono text-[11px] uppercase tracking-[0.11em] text-[#7a7872]">
							Last updated: {updated}
						</p>
					)}
				</div>

				<div className="rounded-[24px] border border-[#141413]/9 bg-white p-7 shadow-[0_1px_2px_rgba(20,20,19,0.03)] sm:p-10">
					<div className="space-y-8 text-[15px] leading-[1.7] text-[#3a3936] [&_a]:underline [&_a]:decoration-[#141413]/30 [&_a]:underline-offset-3 [&_a:hover]:decoration-[#141413] [&_h2]:mb-2.5 [&_h2]:text-[20px] [&_h2]:font-semibold [&_h2]:tracking-[-0.02em] [&_h2]:text-[#141413] [&_li]:pl-1 [&_strong]:font-semibold [&_strong]:text-[#141413] [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
						{children}
					</div>
				</div>
			</main>
			<StudioFooter />
		</div>
	);
}
