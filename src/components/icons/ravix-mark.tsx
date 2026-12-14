import type { IconProps } from ".";

export function RavixMark({ className, onDark = false }: IconProps & { onDark?: boolean }) {
	return (
		<svg
			viewBox="0 0 42 42"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			className={className}
			aria-hidden="true"
		>
			<rect x="2" y="2" width="36" height="36" rx="18" fill={onDark ? "#f6f4ef" : "#141413"} />
			<path
				d="M2 13.5V7.5H20.5C25.7 7.5 30 11.8 30 17V18.3C30 21.9 27.5 25 24 25.8C23.2 26 22.9 26.9 23.4 27.5L35 42H26.8L13.6 26.5C11.9 24.4 13.4 21.3 16 21.3H18.5C20.6 21.3 22.4 19.6 22.4 17.4C22.4 15.3 20.6 13.5 18.5 13.5H2Z"
				fill={onDark ? "#141413" : "#f6f4ef"}
			/>
			<circle cx="3.5" cy="26.5" r="2.6" fill="#EAB308" />
			<circle cx="31" cy="4" r="3.2" fill="#3B82F6" />
			<circle cx="37.5" cy="28.5" r="4.3" fill="#EF4444" />
		</svg>
	);
}
