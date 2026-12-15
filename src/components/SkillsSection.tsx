import { Layers, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { SectionDivider } from "#/components/SectionDivider";
import { SkillCube3D, type SkillLayerFilter } from "#/components/SkillCube3D";
import { type AccentTone, portfolioData } from "#/data/portfolio";

const RING_COLOR: Record<AccentTone, string> = {
	violet: "var(--violet)",
	lime: "var(--lime)",
	coral: "var(--coral)",
};

const FILTER_TABS: Array<{ id: SkillLayerFilter; label: string }> = [
	{ id: "all", label: "All Tracks" },
	{ id: "development", label: "Development" },
	{ id: "networking", label: "Networking (Learning)" },
	{ id: "tools", label: "Tools" },
];

/**
 * Section 4: Skills
 * Pairs animated SVG focus rings + a live reactive 3D stack sculpture
 * with interactive filterable skill nodes and "Currently learning" badges.
 */
export function SkillsSection() {
	const [filter, setFilter] = useState<SkillLayerFilter>("all");

	const visibleGroups =
		filter === "all"
			? portfolioData.skillGroups
			: portfolioData.skillGroups.filter((group) => group.id === filter);

	return (
		<section
			id="skills"
			aria-label="Skills and Tools"
			className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
		>
			<SectionDivider
				index="03"
				kicker="SKILLS"
				title="Two layers, one toolkit."
				subtitle="Visualizing my core software stack alongside the networking fundamentals I'm actively learning."
				tone="lime"
			/>

			{/* Asymmetric top showcase: 3D Stack Sculpture + Animated Focus Rings */}
			<div className="mb-8 grid gap-6 lg:grid-cols-12">
				<motion.div
					initial={{ opacity: 0, scale: 0.95 }}
					whileInView={{ opacity: 1, scale: 1 }}
					viewport={{ once: true, amount: 0.2 }}
					transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
					className="signal-card corner-brackets flex min-w-0 flex-col justify-between rounded-3xl p-5 lg:col-span-4"
				>
					<div className="flex items-center justify-between border-b border-[var(--border-soft)] pb-2.5">
						<span className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--ink)]">
							<Layers
								className="h-4 w-4 text-[var(--violet-ink)]"
								aria-hidden="true"
							/>
							3D Stack Layers
						</span>
						<span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
							Hover to orbit
						</span>
					</div>

					<SkillCube3D activeFilter={filter} />

					<div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-soft)] pt-2.5 font-mono-tech text-[10px] text-[var(--ink-muted)]">
						<span className="text-[var(--violet-ink)]">TOP: DEV</span>
						<span className="text-[var(--coral-ink)]">MID: TOOLS</span>
						<span className="text-[var(--lime-ink)]">BASE: NET</span>
					</div>
				</motion.div>

				<div className="grid min-w-0 gap-4 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-1">
					{portfolioData.skillGroups.map((group, idx) => {
						const radius = 26;
						const circumference = 2 * Math.PI * radius;
						const dashOffset =
							circumference - (group.ringPercent / 100) * circumference;
						const isSelected = filter === group.id;

						return (
							<motion.button
								key={group.id}
								type="button"
								initial={{ opacity: 0, x: 18 }}
								whileInView={{ opacity: 1, x: 0 }}
								viewport={{ once: true, amount: 0.2 }}
								transition={{
									duration: 0.45,
									delay: idx * 0.08,
									ease: [0.22, 1, 0.36, 1],
								}}
								onClick={() =>
									setFilter((current) =>
										current === group.id ? "all" : group.id,
									)
								}
								aria-pressed={isSelected}
								className={`signal-card-interactive flex flex-col items-start gap-4 rounded-3xl p-5 text-left sm:flex-row sm:items-center ${
									isSelected
										? "border-[var(--violet)] ring-1 ring-[var(--violet)]"
										: ""
								}`}
							>
								<div className="relative h-16 w-16 shrink-0">
									<svg
										viewBox="0 0 64 64"
										className="h-16 w-16 -rotate-90"
										aria-hidden="true"
									>
										<circle
											cx="32"
											cy="32"
											r={radius}
											fill="none"
											stroke="var(--border-soft)"
											strokeWidth="6"
										/>
										<motion.circle
											cx="32"
											cy="32"
											r={radius}
											fill="none"
											stroke={RING_COLOR[group.accent]}
											strokeWidth="6"
											strokeLinecap="round"
											strokeDasharray={circumference}
											initial={{ strokeDashoffset: circumference }}
											whileInView={{ strokeDashoffset: dashOffset }}
											viewport={{ once: true, amount: 0.3 }}
											transition={{
												duration: 1.0,
												delay: 0.15 + idx * 0.1,
												ease: [0.22, 1, 0.36, 1],
											}}
										/>
									</svg>
									<span className="absolute inset-0 flex items-center justify-center font-mono-tech text-xs font-bold text-[var(--ink)]">
										{group.skills.length}
									</span>
								</div>

								<div className="min-w-0 flex-1">
									<div className="flex flex-wrap items-center gap-2">
										<h3 className="font-display text-lg font-bold text-[var(--ink)]">
											{group.label}
										</h3>
										{group.badge ? (
											<span className="inline-flex items-center gap-1 rounded-full bg-[var(--lime-bg)] px-2 py-0.5 font-mono-tech text-[10px] font-bold uppercase tracking-wide text-[var(--lime-ink)]">
												<Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
												{group.badge}
											</span>
										) : null}
									</div>
									<p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
										{group.subtitle}
									</p>
								</div>
							</motion.button>
						);
					})}
				</div>
			</div>

			{/* Gliding Filter Bar */}
			<fieldset
				className="mb-6 flex w-full min-w-0 flex-wrap gap-2 border-0 p-0"
				aria-label="Filter skill groups"
			>
				{FILTER_TABS.map((tab) => {
					const active = filter === tab.id;
					return (
						<button
							key={tab.id}
							type="button"
							onClick={() => setFilter(tab.id)}
							aria-pressed={active}
							className={`relative rounded-xl px-3.5 py-2 font-mono-tech text-xs font-semibold transition-colors ${
								active
									? "text-[var(--bg)]"
									: "border border-[var(--border-soft)] bg-[var(--bg-elevated)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
							}`}
						>
							{active ? (
								<motion.span
									layoutId="active-skill-filter"
									transition={{ type: "spring", stiffness: 380, damping: 30 }}
									className="absolute inset-0 -z-10 rounded-xl border border-[var(--border-strong)] bg-[var(--ink)]"
								/>
							) : null}
							{tab.label}
						</button>
					);
				})}
			</fieldset>

			{/* Interactive Skill Node Map */}
			<div className="space-y-6">
				{visibleGroups.map((group) => (
					<motion.div
						key={group.id}
						initial={{ opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
						className="signal-card rounded-3xl p-6"
					>
						<div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-soft)] pb-3">
							<div className="flex items-center gap-2.5">
								<span
									className="h-3 w-3 rounded-full"
									style={{ backgroundColor: RING_COLOR[group.accent] }}
									aria-hidden="true"
								/>
								<h3 className="font-display text-xl font-bold text-[var(--ink)]">
									{group.label}
								</h3>
							</div>

							{group.badge ? (
								<span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--lime-bg)] px-3 py-1 font-mono-tech text-xs font-bold text-[var(--lime-ink)]">
									<span
										className="h-1.5 w-1.5 rounded-full bg-[var(--lime-accent)]"
										aria-hidden="true"
									/>
									{group.badge}
								</span>
							) : (
								<span className="font-mono-tech text-xs text-[var(--ink-muted)]">
									{group.skills.length} nodes
								</span>
							)}
						</div>

						<div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
							{group.skills.map((skill, idx) => (
								<motion.div
									key={skill.name}
									initial={{ opacity: 0, scale: 0.96 }}
									whileInView={{ opacity: 1, scale: 1 }}
									viewport={{ once: true, amount: 0.2 }}
									whileHover={{ y: -3 }}
									transition={{
										duration: 0.3,
										delay: idx * 0.03,
										ease: [0.22, 1, 0.36, 1],
									}}
									className="group flex items-center justify-between gap-2 rounded-2xl border border-[var(--border-soft)] bg-[var(--bg)] px-4 py-3 transition-colors hover:border-[var(--violet)]"
								>
									<div className="flex min-w-0 items-center gap-2.5">
										<span
											className="h-2 w-2 shrink-0 rounded-full transition-transform group-hover:scale-125"
											style={{ backgroundColor: RING_COLOR[group.accent] }}
											aria-hidden="true"
										/>
										<span className="truncate text-sm font-semibold text-[var(--ink)]">
											{skill.name}
										</span>
									</div>

									<div className="flex shrink-0 items-center gap-1.5">
										{group.isLearning ? (
											<span className="rounded-md bg-[var(--lime-bg)] px-1.5 py-0.5 font-mono-tech text-[10px] font-bold text-[var(--lime-ink)]">
												Currently learning
											</span>
										) : null}
										<span className="rounded-md border border-[var(--border-soft)] bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono-tech text-[10px] font-medium text-[var(--ink-muted)]">
											{skill.layerTag}
										</span>
									</div>
								</motion.div>
							))}
						</div>
					</motion.div>
				))}
			</div>
		</section>
	);
}
