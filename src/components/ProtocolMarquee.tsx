import {
	motion,
	useReducedMotion,
	useScroll,
	useTransform,
} from "motion/react";
import { useRef } from "react";
import { portfolioData } from "#/data/portfolio";
import { useIsCompactViewport } from "#/hooks/useMobileDevice";

/**
 * High-contrast editorial ticker band linking the Hero and About sections.
 */
export function ProtocolMarquee() {
	const containerRef = useRef<HTMLDivElement | null>(null);
	const shouldReduceMotion = useReducedMotion();
	const isCompact = useIsCompactViewport();
	const disableDrift = Boolean(shouldReduceMotion) || isCompact;
	const { scrollYProgress } = useScroll({
		target: containerRef,
		offset: ["start end", "end start"],
	});

	const driftX = useTransform(scrollYProgress, [0, 1], [36, -36]);

	return (
		<div
			ref={containerRef}
			aria-hidden="true"
			className="relative overflow-hidden border-y border-[var(--border-strong)] bg-[var(--ink)] py-4 text-[var(--bg)]"
		>
			<motion.div
				style={disableDrift ? undefined : { x: driftX }}
				className="flex w-max"
			>
				<div className="animate-marquee flex shrink-0 items-center gap-8 pr-8">
					{portfolioData.marqueeItems.map((item) => (
						<span
							key={`a-${item}`}
							className="inline-flex items-center gap-4 font-display text-sm font-bold uppercase tracking-wider sm:text-base"
						>
							<span className="h-2 w-2 rounded-full bg-[var(--lime)]" />
							<span>{item}</span>
						</span>
					))}
				</div>
				<div className="animate-marquee flex shrink-0 items-center gap-8 pr-8">
					{portfolioData.marqueeItems.map((item) => (
						<span
							key={`b-${item}`}
							className="inline-flex items-center gap-4 font-display text-sm font-bold uppercase tracking-wider sm:text-base"
						>
							<span className="h-2 w-2 rounded-full bg-[var(--violet)]" />
							<span>{item}</span>
						</span>
					))}
				</div>
			</motion.div>
		</div>
	);
}
