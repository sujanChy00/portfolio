import { ArrowRight } from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { SectionDivider } from "#/components/SectionDivider";
import { type AccentTone, portfolioData } from "#/data/portfolio";

const TONE_BADGE: Record<
	AccentTone,
	{ bg: string; text: string; dot: string }
> = {
	violet: {
		bg: "var(--violet-soft)",
		text: "var(--violet-ink)",
		dot: "var(--violet)",
	},
	coral: {
		bg: "var(--coral-soft)",
		text: "var(--coral-ink)",
		dot: "var(--coral)",
	},
	lime: {
		bg: "var(--lime-bg)",
		text: "var(--lime-ink)",
		dot: "var(--lime)",
	},
};

/**
 * Section 6: Learning Journey
 * Scroll-linked gradient progress bar + staggered spring milestone cards
 * charting the evolution from web software into networking.
 */
export function JourneySection() {
	const cardRef = useRef<HTMLDivElement | null>(null);
	const { scrollYProgress } = useScroll({
		target: cardRef,
		offset: ["start 85%", "end 70%"],
	});
	const barScaleX = useSpring(scrollYProgress, { stiffness: 150, damping: 24 });

	return (
		<section
			id="journey"
			aria-label="Learning Journey from Development to Networking"
			className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
		>
			<SectionDivider
				index="05"
				kicker="LEARNING JOURNEY"
				title="From code to cables."
				subtitle="How building web apps and APIs sparked my path toward networking and CCNA."
				tone="lime"
			/>

			<div
				ref={cardRef}
				className="signal-card corner-brackets relative overflow-hidden rounded-3xl p-6 sm:p-8"
				style={{
					backgroundImage:
						"linear-gradient(to right, var(--grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)",
					backgroundSize: "24px 24px",
				}}
			>
				{/* Scroll-drawn gradient progress track */}
				<div
					className="mb-8 hidden h-1.5 w-full overflow-hidden rounded-full bg-[var(--border-soft)] lg:block"
					aria-hidden="true"
				>
					<motion.div
						style={{ scaleX: barScaleX }}
						className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[var(--violet)] via-[var(--coral)] to-[var(--lime)]"
					/>
				</div>

				<ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
					{portfolioData.journey.map((step, index) => {
						const style = TONE_BADGE[step.tone];
						const isLast = index === portfolioData.journey.length - 1;

						return (
							<motion.li
								key={step.id}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true, amount: 0.2 }}
								whileHover={{ y: -4 }}
								transition={{
									duration: 0.45,
									delay: index * 0.08,
									ease: [0.22, 1, 0.36, 1],
								}}
								className="glow-border-hover relative flex flex-col justify-between rounded-2xl border border-[var(--border-soft)] bg-[var(--bg)]/95 p-5 backdrop-blur-sm"
							>
								<div>
									<div className="mb-3 flex items-center justify-between gap-2">
										<span
											className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono-tech text-[11px] font-bold"
											style={{
												backgroundColor: style.bg,
												color: style.text,
											}}
										>
											<span
												className="h-1.5 w-1.5 rounded-full"
												style={{ backgroundColor: style.dot }}
												aria-hidden="true"
											/>
											{step.period}
										</span>
										{!isLast ? (
											<ArrowRight
												className="hidden h-4 w-4 text-[var(--ink-muted)] lg:block"
												aria-hidden="true"
											/>
										) : null}
									</div>

									<p className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
										{step.phase}
									</p>
									<h3 className="mt-1 font-display text-lg font-bold text-[var(--ink)]">
										{step.title}
									</h3>
									<p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
										{step.summary}
									</p>
								</div>

								<div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border-soft)] pt-3">
									{step.tags.map((tag) => (
										<span
											key={tag}
											className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-[var(--ink)]"
										>
											{tag}
										</span>
									))}
								</div>
							</motion.li>
						);
					})}
				</ol>
			</div>
		</section>
	);
}
