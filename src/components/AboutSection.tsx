import { Cpu, Globe2, MapPin, Radio } from "lucide-react";
import { motion } from "motion/react";
import { SectionDivider } from "#/components/SectionDivider";
import { TiltCard3D } from "#/components/TiltCard3D";
import { portfolioData } from "#/data/portfolio";

/**
 * Section 2: About
 * Asymmetric editorial split with scroll-triggered reveals and 3D tilt
 * cards for Alex's current dual focus.
 */
export function AboutSection() {
	const { personal } = portfolioData;
	const initials = personal.fullName
		.trim()
		.split(/\s+/)
		.slice(0, 2)
		.map((part) => part[0]?.toUpperCase() ?? "")
		.join("");

	return (
		<section
			id="about"
			aria-label="About Alex Sharma"
			className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
		>
			<SectionDivider
				index="01"
				kicker="ABOUT"
				title="The code and the cables."
				subtitle="A quick look at where I'm based, what drives my curiosity, and what I'm focused on right now."
				tone="violet"
			/>

			<div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
				{/* Left identity & location column */}
				<motion.div
					initial={{ opacity: 0, x: -20 }}
					whileInView={{ opacity: 1, x: 0 }}
					viewport={{ once: true, amount: 0.2 }}
					transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
					className="signal-card flex flex-col justify-between rounded-3xl p-6 lg:col-span-4"
				>
					<div>
						<div className="mb-5 flex items-center gap-4">
							{personal.avatarPath ? (
								<img
									src={personal.avatarPath}
									alt={personal.fullName}
									loading="lazy"
									width={80}
									height={80}
									className="h-20 w-20 rounded-2xl border-2 border-[var(--border-strong)] object-cover"
								/>
							) : (
								<div
									aria-hidden="true"
									className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border-2 border-[var(--border-strong)] bg-gradient-to-br from-[var(--violet)] to-[#4c1d95] font-display text-2xl font-extrabold text-white"
								>
									{initials}
								</div>
							)}

							<div>
								<p className="font-display text-xl font-extrabold text-[var(--ink)]">
									{personal.fullName}
								</p>
								<p className="font-mono-tech text-xs font-semibold text-[var(--violet-ink)]">
									{personal.handle}
								</p>
								<p className="mt-1 inline-flex items-center gap-1 text-xs text-[var(--ink-muted)]">
									<MapPin
										className="h-3.5 w-3.5 text-[var(--coral-ink)]"
										aria-hidden="true"
									/>
									{personal.location}
								</p>
							</div>
						</div>

						<div className="space-y-2.5 border-t border-[var(--border-soft)] pt-4 font-mono-tech text-xs">
							<div className="flex items-center justify-between">
								<span className="text-[var(--ink-muted)]">PRIMARY TRACK</span>
								<span className="font-semibold text-[var(--ink)]">
									Software Dev
								</span>
							</div>
							<div className="flex items-center justify-between">
								<span className="text-[var(--ink-muted)]">EXPANDING INTO</span>
								<span className="rounded bg-[var(--lime-bg)] px-2 py-0.5 font-semibold text-[var(--lime-ink)]">
									Networking (CCNA)
								</span>
							</div>
							<div className="flex items-center justify-between">
								<span className="text-[var(--ink-muted)]">MINDSET</span>
								<span className="font-semibold text-[var(--ink)]">
									Learn in public
								</span>
							</div>
						</div>
					</div>

					<p className="mt-6 rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-subtle)] px-3.5 py-2.5 font-mono-tech text-[11px] leading-relaxed text-[var(--ink-muted)]">
						“{personal.tagline}”
					</p>
				</motion.div>

				{/* Right bio + 3D tilt "What I'm Doing Now" column */}
				<div className="flex flex-col justify-between gap-6 lg:col-span-8">
					<motion.div
						initial={{ opacity: 0, y: 18 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.25 }}
						transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
						className="signal-card rounded-3xl p-6 sm:p-8"
					>
						<p className="mb-3 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--violet-ink)]">
							Who I Am
						</p>
						<p className="text-lg leading-relaxed text-[var(--ink)] sm:text-xl sm:leading-relaxed">
							{personal.bio}
						</p>
					</motion.div>

					<div className="grid gap-4 sm:grid-cols-2">
						{personal.nowCards.map((card, idx) => {
							const isLime = card.tone === "lime";
							return (
								<motion.div
									key={card.id}
									initial={{ opacity: 0, y: 20 }}
									whileInView={{ opacity: 1, y: 0 }}
									viewport={{ once: true, amount: 0.2 }}
									transition={{
										duration: 0.45,
										delay: idx * 0.1,
										ease: [0.22, 1, 0.36, 1],
									}}
								>
									<TiltCard3D
										maxTilt={7}
										className="group signal-card h-full rounded-3xl p-5 sm:p-6"
									>
										<div className="mb-3 flex items-center justify-between">
											<span
												className={`font-mono-tech text-[11px] font-semibold uppercase tracking-wider ${
													isLime
														? "text-[var(--lime-ink)]"
														: "text-[var(--violet-ink)]"
												}`}
											>
												{card.kicker}
											</span>
											{isLime ? (
												<Radio
													className="h-4 w-4 text-[var(--lime-accent)]"
													aria-hidden="true"
												/>
											) : (
												<Cpu
													className="h-4 w-4 text-[var(--violet-ink)]"
													aria-hidden="true"
												/>
											)}
										</div>
										<h3 className="font-display text-lg font-bold text-[var(--ink)]">
											{card.title}
										</h3>
										<p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
											{card.detail}
										</p>
									</TiltCard3D>
								</motion.div>
							);
						})}
					</div>

					<motion.div
						initial={{ opacity: 0, y: 12 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{ duration: 0.45 }}
						className="flex flex-wrap items-center gap-3 rounded-2xl border border-dashed border-[var(--border-soft)] bg-[var(--bg-elevated)]/60 px-4 py-3 text-xs text-[var(--ink-muted)] backdrop-blur-sm"
					>
						<Globe2
							className="h-4 w-4 shrink-0 text-[var(--coral-ink)]"
							aria-hidden="true"
						/>
						<span>
							Currently based in{" "}
							<strong className="text-[var(--ink)]">{personal.location}</strong>
							{" — "}building production web software and sharing my CCNA
							networking progress.
						</span>
					</motion.div>
				</div>
			</div>
		</section>
	);
}
