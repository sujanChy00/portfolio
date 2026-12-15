import { Cpu, Globe2, MapPin, Radio, User } from "lucide-react";
import { motion } from "motion/react";
import { SectionDivider } from "#/components/SectionDivider";
import { TiltCard3D } from "#/components/TiltCard3D";
import { portfolioData } from "#/data/portfolio";

/**
 * Section 2: About
 * Open-canvas editorial bio with vertical accent rule and ghost numeral,
 * paired with an identity pass card and 3D tilt "Now" cards.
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
			aria-label={`About ${personal.fullName}`}
			className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
		>
			<SectionDivider
				index="01"
				kicker="ABOUT"
				title="The code and the cables."
				subtitle="A quick look at where I'm based, what drives my curiosity, and what I'm focused on right now."
				tone="violet"
			/>

			<div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
				{/* Left ID Pass Card */}
				<motion.div
					initial={{ opacity: 0, x: -20 }}
					whileInView={{ opacity: 1, x: 0 }}
					viewport={{ once: true, amount: 0.2 }}
					transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
					className="signal-card flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl lg:col-span-4"
				>
					<div className="flex items-center justify-between border-b border-[var(--border-soft)] bg-[var(--bg-subtle)] px-5 py-3 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
						<span>NODE PROFILE</span>
						<span className="inline-flex items-center gap-1.5 text-[var(--lime-ink)]">
							<span className="h-2 w-2 rounded-full bg-[var(--lime)]" />
							ONLINE
						</span>
					</div>

					{/* Featured Portrait Frame */}
					<div className="relative h-56 w-full overflow-hidden border-b border-[var(--border-soft)] bg-[var(--bg-subtle)]">
						{personal.avatarPath ? (
							<img
								src={personal.avatarPath}
								alt={personal.fullName}
								loading="lazy"
								decoding="async"
								width={480}
								height={360}
								className="h-full w-full object-cover object-center"
							/>
						) : (
							<div
								aria-hidden="true"
								className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[var(--violet)] to-[#4c1d95] text-white"
							>
								<User className="h-14 w-14 opacity-90" />
								<span className="font-display text-lg font-extrabold tracking-wide">
									{initials}
								</span>
							</div>
						)}
						<div
							aria-hidden="true"
							className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/35 to-transparent"
						/>
					</div>

					<div className="flex flex-1 flex-col justify-between p-6">
						<div>
							<div className="mb-5">
								<p className="font-display text-xl font-extrabold text-[var(--ink)]">
									{personal.fullName}
								</p>
								<div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
									<p className="font-mono-tech text-xs font-semibold text-[var(--violet-ink)]">
										{personal.handle}
									</p>
									<p className="inline-flex items-center gap-1 text-xs text-[var(--ink-muted)]">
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
									<span className="text-[var(--ink-muted)]">
										EXPANDING INTO
									</span>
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
					</div>
				</motion.div>

				{/* Right Open-Canvas Editorial Bio + Accented 3D Tilt Cards */}
				<div className="flex min-w-0 flex-col justify-between gap-8 lg:col-span-8">
					<motion.div
						initial={{ opacity: 0, y: 18 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.25 }}
						transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
						className="relative pl-6 sm:pl-8"
					>
						<div
							aria-hidden="true"
							className="absolute bottom-1 left-0 top-1 w-1 rounded-full bg-gradient-to-b from-[var(--violet)] via-[var(--coral)] to-[var(--lime)]"
						/>
						<p className="mb-2 font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--violet-ink)]">
							Who I Am
						</p>
						<p className="text-xl font-medium leading-relaxed text-[var(--ink)] sm:text-2xl sm:leading-relaxed">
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
										className="group signal-card relative h-full overflow-hidden rounded-3xl p-5 sm:p-6"
									>
										<div
											aria-hidden="true"
											className={`absolute inset-x-0 top-0 h-1 ${
												isLime ? "bg-[var(--lime)]" : "bg-[var(--violet)]"
											}`}
										/>
										<div className="mb-3 flex items-center justify-between pt-1">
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
						className="flex flex-wrap items-center gap-3 border-t border-[var(--border-soft)] pt-4 text-xs text-[var(--ink-muted)]"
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
