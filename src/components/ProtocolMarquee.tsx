import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { portfolioData } from "#/data/portfolio";

/**
 * Kinetic horizontal protocol marquee strip linking the Hero and About sections.
 * Combines a continuous infinite CSS marquee loop with subtle scroll-linked drift.
 */
export function ProtocolMarquee() {
	const containerRef = useRef<HTMLDivElement | null>(null);
	const { scrollYProgress } = useScroll({
		target: containerRef,
		offset: ["start end", "end start"],
	});

	const driftX = useTransform(scrollYProgress, [0, 1], [32, -32]);

	return (
		<div
			ref={containerRef}
			aria-hidden="true"
			className="relative overflow-hidden border-y border-[var(--border-soft)] bg-[var(--bg-elevated)]/70 py-3.5 backdrop-blur-sm"
		>
			<motion.div style={{ x: driftX }} className="flex w-max">
				<div className="animate-marquee flex shrink-0 items-center gap-6 pr-6">
					{portfolioData.marqueeItems.map((item) => (
						<span
							key={`a-${item}`}
							className="inline-flex items-center gap-3 font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--ink-muted)] sm:text-sm"
						>
							<span className="h-1.5 w-1.5 rounded-full bg-[var(--lime)]" />
							<span className="text-[var(--ink)]">{item}</span>
						</span>
					))}
				</div>
				<div className="animate-marquee flex shrink-0 items-center gap-6 pr-6">
					{portfolioData.marqueeItems.map((item) => (
						<span
							key={`b-${item}`}
							className="inline-flex items-center gap-3 font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--ink-muted)] sm:text-sm"
						>
							<span className="h-1.5 w-1.5 rounded-full bg-[var(--violet)]" />
							<span className="text-[var(--ink)]">{item}</span>
						</span>
					))}
				</div>
			</motion.div>
		</div>
	);
}
