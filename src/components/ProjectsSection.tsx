import { ChevronDown, ChevronUp, ExternalLink, GitBranch } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { SectionDivider } from "#/components/SectionDivider";
import { TiltCard3D } from "#/components/TiltCard3D";
import {
	type AccentTone,
	type ProjectItem,
	portfolioData,
} from "#/data/portfolio";

const ACCENT_STYLES: Record<
	AccentTone,
	{ badgeBg: string; badgeText: string; stroke: string }
> = {
	violet: {
		badgeBg: "var(--violet-soft)",
		badgeText: "var(--violet-ink)",
		stroke: "var(--violet)",
	},
	lime: {
		badgeBg: "var(--lime-bg)",
		badgeText: "var(--lime-ink)",
		stroke: "var(--lime)",
	},
	coral: {
		badgeBg: "var(--coral-soft)",
		badgeText: "var(--coral-ink)",
		stroke: "var(--coral)",
	},
};

/**
 * Unique lightweight inline SVG technical preview per project.
 */
function ProjectGraphic({ project }: { project: ProjectItem }) {
	const stroke = ACCENT_STYLES[project.accent].stroke;

	if (project.id === "taskflow") {
		return (
			<svg viewBox="0 0 320 96" className="h-24 w-full" aria-hidden="true">
				<rect
					x="16"
					y="20"
					width="76"
					height="56"
					rx="10"
					fill="var(--bg)"
					stroke="var(--border-soft)"
				/>
				<rect
					x="122"
					y="14"
					width="76"
					height="68"
					rx="10"
					fill="var(--bg)"
					stroke={stroke}
					strokeWidth="1.8"
				/>
				<rect
					x="228"
					y="20"
					width="76"
					height="56"
					rx="10"
					fill="var(--bg)"
					stroke="var(--border-soft)"
				/>
				<path
					d="M92 48H122M198 48H228"
					stroke={stroke}
					strokeWidth="2"
					strokeDasharray="4 4"
				/>
				<circle cx="107" cy="48" r="3.5" fill={stroke} />
				<circle cx="213" cy="48" r="3.5" fill={stroke} />
				<rect
					x="28"
					y="34"
					width="44"
					height="6"
					rx="3"
					fill="var(--border-soft)"
				/>
				<rect
					x="28"
					y="48"
					width="52"
					height="6"
					rx="3"
					fill="var(--border-soft)"
				/>
				<rect
					x="134"
					y="28"
					width="50"
					height="6"
					rx="3"
					fill={stroke}
					fillOpacity="0.8"
				/>
				<rect
					x="134"
					y="42"
					width="42"
					height="6"
					rx="3"
					fill="var(--border-soft)"
				/>
				<rect
					x="134"
					y="56"
					width="54"
					height="6"
					rx="3"
					fill="var(--border-soft)"
				/>
				<rect
					x="240"
					y="34"
					width="46"
					height="6"
					rx="3"
					fill="var(--border-soft)"
				/>
				<rect
					x="240"
					y="48"
					width="38"
					height="6"
					rx="3"
					fill="var(--border-soft)"
				/>
			</svg>
		);
	}

	if (project.id === "packetlens") {
		return (
			<svg viewBox="0 0 320 96" className="h-24 w-full" aria-hidden="true">
				<path
					d="M14 68 L48 68 L62 28 L78 76 L96 42 L114 68 L152 68 L168 22 L184 74 L204 46 L224 68 L262 68 L276 34 L292 68 L308 68"
					fill="none"
					stroke={stroke}
					strokeWidth="2.4"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
				<rect
					x="18"
					y="14"
					width="66"
					height="16"
					rx="6"
					fill="var(--bg)"
					stroke="var(--border-soft)"
				/>
				<text
					x="51"
					y="25"
					textAnchor="middle"
					fill="var(--ink-muted)"
					fontSize="8"
					style={{ fontFamily: "var(--font-mono)" }}
				>
					ETH / IPv4
				</text>
				<rect
					x="132"
					y="14"
					width="76"
					height="16"
					rx="6"
					fill="var(--bg)"
					stroke={stroke}
				/>
				<text
					x="170"
					y="25"
					textAnchor="middle"
					fill="var(--ink)"
					fontSize="8"
					style={{ fontFamily: "var(--font-mono)" }}
				>
					TCP SYN·ACK
				</text>
			</svg>
		);
	}

	if (project.id === "subnetpro") {
		return (
			<svg viewBox="0 0 320 96" className="h-24 w-full" aria-hidden="true">
				{[0, 1, 2, 3, 4, 5, 6, 7].map((bit) => {
					const isHost = bit >= 5;
					return (
						<g key={bit}>
							<rect
								x={20 + bit * 35}
								y="22"
								width="28"
								height="34"
								rx="6"
								fill={isHost ? "var(--bg)" : stroke}
								fillOpacity={isHost ? 1 : 0.2}
								stroke={isHost ? "var(--border-soft)" : stroke}
								strokeWidth="1.5"
							/>
							<text
								x={34 + bit * 35}
								y="43"
								textAnchor="middle"
								fill="var(--ink)"
								fontSize="10"
								fontWeight="700"
								style={{ fontFamily: "var(--font-mono)" }}
							>
								{isHost ? "0" : "1"}
							</text>
						</g>
					);
				})}
				<text
					x="20"
					y="74"
					fill="var(--ink-muted)"
					fontSize="9"
					style={{ fontFamily: "var(--font-mono)" }}
				>
					NETWORK BITS (/24 → /27) · SUBNET QUIZ
				</text>
			</svg>
		);
	}

	return (
		<svg viewBox="0 0 320 96" className="h-24 w-full" aria-hidden="true">
			<rect
				x="20"
				y="14"
				width="280"
				height="68"
				rx="12"
				fill="var(--bg)"
				stroke="var(--border-soft)"
			/>
			<rect x="34" y="28" width="90" height="8" rx="4" fill={stroke} />
			<rect
				x="34"
				y="44"
				width="230"
				height="6"
				rx="3"
				fill="var(--border-soft)"
			/>
			<rect
				x="34"
				y="56"
				width="190"
				height="6"
				rx="3"
				fill="var(--border-soft)"
			/>
			<rect
				x="34"
				y="68"
				width="110"
				height="6"
				rx="3"
				fill="var(--border-soft)"
			/>
		</svg>
	);
}

/**
 * Section 5: Projects
 * Tactile 3D tilt cards with staggered scroll reveals and animated
 * expandable architecture drawers.
 */
export function ProjectsSection() {
	const [expandedId, setExpandedId] = useState<string | null>(null);

	return (
		<section
			id="projects"
			aria-label="Featured Projects"
			className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
		>
			<SectionDivider
				index="04"
				kicker="PROJECTS"
				title="Things I've built."
				subtitle="Software products, packet utilities, and CCNA study tools. Inspect any card for how it fits together."
				tone="violet"
			/>

			<div className="grid gap-6 md:grid-cols-2">
				{portfolioData.projects.map((project, index) => {
					const tone = ACCENT_STYLES[project.accent];
					const isExpanded = expandedId === project.id;
					const detailsId = `project-details-${project.id}`;

					return (
						<motion.div
							key={project.id}
							initial={{ opacity: 0, y: 24 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.15 }}
							transition={{
								duration: 0.5,
								delay: (index % 2) * 0.1,
								ease: [0.22, 1, 0.36, 1],
							}}
							className={`min-w-0 ${index % 2 === 1 ? "md:translate-y-4" : ""}`}
						>
							<TiltCard3D
								maxTilt={6}
								className="group signal-card glow-border-hover flex h-full flex-col justify-between rounded-3xl p-6"
							>
								<div>
									{/* Header graphic banner */}
									<div className="mb-5 overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-subtle)] px-3 py-2">
										<div className="mb-1 flex items-center justify-between px-1">
											<div className="flex items-center gap-2">
												<span
													aria-hidden="true"
													className="font-mono-tech text-xs font-bold text-[var(--ink-muted)]"
												>
													0{index + 1}
												</span>
												<span
													className="rounded-md px-2 py-0.5 font-mono-tech text-[10px] font-bold uppercase tracking-wider"
													style={{
														backgroundColor: tone.badgeBg,
														color: tone.badgeText,
													}}
												>
													{project.category}
												</span>
											</div>
											<span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
												{project.layerTag}
											</span>
										</div>
										<ProjectGraphic project={project} />
									</div>

									<h3 className="font-display text-2xl font-extrabold text-[var(--ink)]">
										{project.title}
									</h3>
									<p className="mt-2 text-base leading-relaxed text-[var(--ink-muted)]">
										{project.description}
									</p>

									{/* Tech stack pills */}
									<ul className="mt-4 flex flex-wrap gap-2">
										{project.tech.map((techItem) => (
											<li
												key={techItem}
												className="rounded-lg border border-[var(--border-soft)] bg-[var(--bg)] px-2.5 py-1 font-mono-tech text-xs font-medium text-[var(--ink)]"
											>
												{techItem}
											</li>
										))}
									</ul>

									{/* Animated expandable architecture breakdown */}
									<AnimatePresence initial={false}>
										{isExpanded ? (
											<motion.div
												id={detailsId}
												initial={{ opacity: 0, height: 0 }}
												animate={{ opacity: 1, height: "auto" }}
												exit={{ opacity: 0, height: 0 }}
												transition={{
													duration: 0.25,
													ease: [0.22, 1, 0.36, 1],
												}}
												className="overflow-hidden"
											>
												<div className="mt-4 rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-4">
													<p className="mb-2 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--ink)]">
														Architecture &amp; Focus
													</p>
													<ul className="space-y-1.5 text-sm text-[var(--ink-muted)]">
														{project.details.map((bullet) => (
															<li
																key={bullet}
																className="flex items-start gap-2"
															>
																<span
																	className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
																	style={{ backgroundColor: tone.stroke }}
																	aria-hidden="true"
																/>
																<span>{bullet}</span>
															</li>
														))}
													</ul>
												</div>
											</motion.div>
										) : null}
									</AnimatePresence>
								</div>

								{/* Footer links + expand trigger */}
								<div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-soft)] pt-4">
									<div className="flex items-center gap-3">
										<a
											href={project.github}
											className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-soft)] bg-[var(--bg)] px-3 py-1.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--violet)] hover:text-[var(--violet-ink)]"
										>
											<GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
											GitHub
										</a>
										{project.live ? (
											<a
												href={project.live}
												className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--violet)] px-3 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
											>
												<ExternalLink
													className="h-3.5 w-3.5"
													aria-hidden="true"
												/>
												Live
											</a>
										) : null}
									</div>

									<button
										type="button"
										onClick={() =>
											setExpandedId((current) =>
												current === project.id ? null : project.id,
											)
										}
										aria-expanded={isExpanded}
										aria-controls={detailsId}
										className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 font-mono-tech text-xs font-semibold text-[var(--ink-muted)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--ink)]"
									>
										{isExpanded ? "Hide Details" : "Inspect Details"}
										{isExpanded ? (
											<ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
										) : (
											<ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
										)}
									</button>
								</div>
							</TiltCard3D>
						</motion.div>
					);
				})}
			</div>
		</section>
	);
}
