import { motion } from "motion/react";
import type { AccentTone } from "#/data/portfolio";

interface SectionDividerProps {
	index: string;
	kicker: string;
	title: string;
	subtitle?: string;
	tone?: AccentTone;
}

const TONE_COLOR_MAP: Record<AccentTone, string> = {
	violet: "var(--violet-ink)",
	lime: "var(--lime-ink)",
	coral: "var(--coral-ink)",
};

const NODE_DOT_MAP: Record<AccentTone, string> = {
	violet: "var(--violet)",
	lime: "var(--lime)",
	coral: "var(--coral)",
};

/**
 * Editorial protocol-style section divider with scroll-animated circuit
 * hairline and masked Syne display heading reveal.
 */
export function SectionDivider({
	index,
	kicker,
	title,
	subtitle,
	tone = "violet",
}: SectionDividerProps) {
	return (
		<motion.div
			initial={{ opacity: 0, y: 18 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.25 }}
			transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
			className="mb-10 sm:mb-12"
		>
			<div className="mb-3 flex items-center gap-3">
				<span
					className="inline-flex items-center gap-2 rounded-full border border-[var(--border-soft)] bg-[var(--bg-elevated)] px-3 py-1 font-mono-tech text-xs font-semibold tracking-wider uppercase"
					style={{ color: TONE_COLOR_MAP[tone] }}
				>
					<span
						className="h-2 w-2 rounded-full"
						style={{ backgroundColor: NODE_DOT_MAP[tone] }}
						aria-hidden="true"
					/>
					{index} {"//"} {kicker}
				</span>
				<motion.div
					initial={{ scaleX: 0 }}
					whileInView={{ scaleX: 1 }}
					viewport={{ once: true, amount: 0.4 }}
					transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
					className="h-px flex-1 origin-left bg-gradient-to-r from-[var(--border-soft)] via-[var(--border-soft)] to-transparent"
					aria-hidden="true"
				/>
			</div>

			<div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
				<h2 className="break-words font-display text-[1.75rem] font-extrabold leading-[1.08] tracking-tight text-[var(--ink)] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.05]">
					{title}
				</h2>
				{subtitle ? (
					<p className="max-w-md text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
						{subtitle}
					</p>
				) : null}
			</div>
		</motion.div>
	);
}
