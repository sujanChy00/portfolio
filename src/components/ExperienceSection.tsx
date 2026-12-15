import { Award, Briefcase, GraduationCap } from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { SectionDivider } from "#/components/SectionDivider";
import { TiltCard3D } from "#/components/TiltCard3D";
import { portfolioData } from "#/data/portfolio";

/**
 * Section 3: Experience & Credentials
 * Scroll-scrubbed vertical packet-route timeline + 3D tilt credential cards.
 */
export function ExperienceSection() {
	const { experience, education } = portfolioData;
	const timelineRef = useRef<HTMLDivElement | null>(null);

	const { scrollYProgress } = useScroll({
		target: timelineRef,
		offset: ["start 78%", "end 65%"],
	});

	const lineProgress = useSpring(scrollYProgress, {
		stiffness: 160,
		damping: 26,
	});

	return (
		<section
			id="experience"
			aria-label="Work Experience and Education"
			className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
		>
			<SectionDivider
				index="02"
				kicker="EXPERIENCE"
				title="Where I've shipped code."
				subtitle="Roles from freelance local sites to production REST APIs and team mentorship."
				tone="coral"
			/>

			{/* Scroll-drawn vertical timeline */}
			<div ref={timelineRef} className="relative pl-6 sm:pl-10">
				<div
					className="absolute bottom-4 left-2.5 top-3 w-0.5 bg-[var(--border-soft)] sm:left-4"
					aria-hidden="true"
				/>
				<motion.div
					style={{ scaleY: lineProgress }}
					className="absolute bottom-4 left-2.5 top-3 w-0.5 origin-top bg-gradient-to-b from-[var(--lime)] via-[var(--violet)] to-[var(--coral)] sm:left-4"
					aria-hidden="true"
				/>

				<ol className="space-y-6">
					{experience.map((job, idx) => (
						<motion.li
							key={job.id}
							initial={{ opacity: 0, x: -16 }}
							whileInView={{ opacity: 1, x: 0 }}
							viewport={{ once: true, amount: 0.25 }}
							transition={{
								duration: 0.5,
								delay: idx * 0.08,
								ease: [0.22, 1, 0.36, 1],
							}}
							className="relative"
						>
							{/* Timeline node */}
							<span
								aria-hidden="true"
								className={`absolute -left-[1.38rem] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[var(--bg)] sm:-left-[2.02rem] ${
									job.current ? "bg-[var(--lime)]" : "bg-[var(--violet)]"
								}`}
							>
								{job.current ? (
									<span className="animate-node-pulse absolute h-5 w-5 rounded-full bg-[var(--lime)]" />
								) : null}
							</span>

							<article className="signal-card-interactive rounded-3xl p-6 sm:p-7">
								<div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
									<div>
										<div className="flex flex-wrap items-center gap-2.5">
											<h3 className="font-display text-xl font-bold text-[var(--ink)] sm:text-2xl">
												{job.role}
											</h3>
											{job.current ? (
												<span className="rounded-full bg-[var(--lime-bg)] px-2.5 py-0.5 font-mono-tech text-[11px] font-bold uppercase tracking-wide text-[var(--lime-ink)]">
													Current
												</span>
											) : null}
										</div>
										<p className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-[var(--violet-ink)]">
											<Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
											{job.company}
										</p>
									</div>

									<span className="w-fit rounded-xl border border-[var(--border-soft)] bg-[var(--bg-subtle)] px-3 py-1 font-mono-tech text-xs font-medium text-[var(--ink-muted)]">
										{job.dates}
									</span>
								</div>

								<ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
									{job.highlights.map((item) => (
										<li
											key={item}
											className="flex items-start gap-2 rounded-2xl border border-[var(--border-soft)] bg-[var(--bg)] px-3.5 py-2.5 text-sm leading-snug text-[var(--ink-muted)]"
										>
											<span
												className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--coral)]"
												aria-hidden="true"
											/>
											<span>{item}</span>
										</li>
									))}
								</ul>
							</article>
						</motion.li>
					))}
				</ol>
			</div>

			{/* Education & Certifications */}
			<div className="mt-12">
				<h3 className="mb-4 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
					Education &amp; Certifications
				</h3>
				<div className="grid gap-4 md:grid-cols-3">
					{education.map((item, idx) => (
						<motion.div
							key={item.id}
							initial={{ opacity: 0, y: 18 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.25 }}
							transition={{
								duration: 0.45,
								delay: idx * 0.09,
								ease: [0.22, 1, 0.36, 1],
							}}
						>
							<TiltCard3D
								maxTilt={7}
								className="group signal-card flex h-full flex-col justify-between rounded-3xl p-5"
							>
								<div>
									<div className="mb-3 flex items-center justify-between gap-2">
										<span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--violet-soft)] text-[var(--violet-ink)]">
											{item.kind === "degree" ? (
												<GraduationCap className="h-4 w-4" aria-hidden="true" />
											) : (
												<Award className="h-4 w-4" aria-hidden="true" />
											)}
										</span>
										{item.inProgress ? (
											<span className="rounded-full bg-[var(--lime-bg)] px-2.5 py-0.5 font-mono-tech text-[11px] font-bold text-[var(--lime-ink)]">
												In progress
											</span>
										) : null}
									</div>
									<h4 className="font-display text-lg font-bold text-[var(--ink)]">
										{item.title}
									</h4>
									<p className="mt-1 text-sm text-[var(--ink-muted)]">
										{item.institution}
									</p>
								</div>
								<p className="mt-4 font-mono-tech text-xs font-medium text-[var(--ink-muted)]">
									{item.period}
								</p>
							</TiltCard3D>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
