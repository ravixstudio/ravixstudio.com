import { StudioFooter, StudioHeader } from "@/components/layout/studio-shell";

export default function WritingLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div className="flex min-h-screen flex-col overflow-x-clip bg-[#f6f4ef] font-sans text-[#141413] selection:bg-[#141413] selection:text-[#f6f4ef]">
			<a
				href="#main"
				className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#141413] focus:px-4 focus:py-2 focus:text-[13px] focus:font-medium focus:text-[#f6f4ef] focus:shadow-lg"
			>
				Skip to content
			</a>
			<StudioHeader />
			<main
				id="main"
				className="mx-auto w-full max-w-[1200px] flex-1 px-6 pt-14 pb-20 sm:px-8 sm:pt-20 lg:pb-24"
			>
				{children}
			</main>
			<StudioFooter showRss />
		</div>
	);
}
