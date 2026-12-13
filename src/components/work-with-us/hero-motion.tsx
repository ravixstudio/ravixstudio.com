"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function HeroMotion({ children }: { children: ReactNode }) {
	const reduceMotion = useReducedMotion();

	return (
		<motion.div
			initial={false}
			animate={reduceMotion === false ? { y: [8, 0] } : { y: 0 }}
			transition={{ duration: reduceMotion ? 0 : 0.55, ease: "easeOut" }}
		>
			{children}
		</motion.div>
	);
}
