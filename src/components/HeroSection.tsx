import { ArrowDownRight, ArrowUpRight, FileText, MapPin } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { HeroScene3D } from "#/components/HeroScene3D";
import { MagneticButton } from "#/components/MagneticButton";
import { portfolioData } from "#/data/portfolio";

/**
 * Section 1: Hero
 * Staggered spring entrance, magnetic CTAs, scroll-scrubbed parallax depth,
 * and the interactive 3D Three.js Network Core.
 */
export function HeroSection() {
	const { personal } = portfolioData;
	const heroRef = useRef<HTMLElement | null>(null);

	const { scrollYProgress } = useScroll({
		target: heroRef,
		offset: ["start start", "end start"],
	});

	const leftY = useTransform(scrollYProgress, [0, 1], [0, 44]);
	const sceneY = useTransform(scrollYProgress, [0, 1], [0, -34]);

	return (
		<section
			id="top"
			ref={heroRef}
			aria-label="Introduction"
			className="relative mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-14 lg:px-8 lg:pt-16"
		>
			<div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
				<motion.div style={{ y: leftY }} className="lg:col-span-7">
					{/* Live "Currently" status pill */}
					<motion.div
						initial={{ opacity: 0, y: 14 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
						className="mb-6 inline-flex max-w-full items-start gap-2.5 rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-elevated)]/90 px-3.5 py-2 shadow-sm backdrop-blur-sm sm:items-center"
					>
						<span className="relative mt-1 flex h-2.5 w-2.5 shrink-0 sm:mt-0">
							<span className="animate-node-pulse absolute inline-flex h-full w-full rounded-full bg-[var(--lime)]" />
							<span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--lime)]" />
						</span>
						<span className="text-xs font-medium leading-snug text-[var(--ink-muted)] sm:text-sm">
							<strong className="font-semibold text-[var(--ink)]">
								Currently:
							</strong>{" "}
							{personal.currently}
						</span>
					</motion.div>

					{/* Handle + Location */}
					<motion.div
						initial={{ opacity: 0, y: 14 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{
							duration: 0.45,
							delay: 0.08,
							ease: [0.22, 1, 0.36, 1],
						}}
						className="mb-4 flex flex-wrap items-center gap-3"
					>
						<span className="rounded-lg border border-[var(--border-soft)] bg-[var(--violet-soft)] px-2.5 py-1 font-mono-tech text-xs font-semibold text-[var(--violet-ink)]">
							{personal.handle}
						</span>
						<span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--ink-muted)]">
							<MapPin
								className="h-3.5 w-3.5 text-[var(--coral-ink)]"
								aria-hidden="true"
							/>
							{personal.location}
						</span>
					</motion.div>

					{/* Oversized display name */}
					<motion.h1
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{
							duration: 0.55,
							delay: 0.14,
							ease: [0.22, 1, 0.36, 1],
						}}
						className="font-display text-5xl font-extrabold tracking-tight text-[var(--ink)] sm:text-6xl lg:text-[4.5rem] lg:leading-[0.98]"
					>
						{personal.fullName}
						<span className="text-[var(--violet)]">.</span>
					</motion.h1>

					{/* Expressive tagline */}
					<motion.p
						initial={{ opacity: 0, y: 18 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{
							duration: 0.5,
							delay: 0.22,
							ease: [0.22, 1, 0.36, 1],
						}}
						className="mt-5 max-w-2xl font-display text-2xl font-bold leading-snug tracking-tight text-[var(--ink)] sm:text-3xl"
					>
						{personal.tagline ===
						"I build software, then I learn how it travels." ? (
							<>
								“I build{" "}
								<span className="underline decoration-[var(--violet)] decoration-4 underline-offset-4">
									software
								</span>
								, then I learn how it{" "}
								<span className="inline-block rounded-md bg-[var(--lime-bg)] px-2 py-0.5 text-[var(--lime-ink)]">
									travels
								</span>
								.”
							</>
						) : (
							<>“{personal.tagline}”</>
						)}
					</motion.p>

					<motion.p
						initial={{ opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{
							duration: 0.5,
							delay: 0.28,
							ease: [0.22, 1, 0.36, 1],
						}}
						className="mt-5 max-w-xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg"
					>
						{personal.heroLead}
					</motion.p>

					{/* Magnetic primary & secondary CTAs */}
					<motion.div
						initial={{ opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{
							duration: 0.5,
							delay: 0.34,
							ease: [0.22, 1, 0.36, 1],
						}}
						className="mt-8 flex flex-wrap items-center gap-3.5"
					>
						<MagneticButton>
							<a
								href="#projects"
								className="inline-flex items-center gap-2 rounded-2xl border-2 border-[var(--border-strong)] bg-[var(--violet)] px-6 py-3.5 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 hover:opacity-95"
								style={{ boxShadow: "var(--shadow-offset)" }}
							>
								View Work
								<ArrowDownRight className="h-4 w-4" aria-hidden="true" />
							</a>
						</MagneticButton>

						<MagneticButton>
							<a
								href="#contact"
								className="inline-flex items-center gap-2 rounded-2xl border-2 border-[var(--border-strong)] bg-[var(--bg-elevated)] px-6 py-3.5 text-sm font-bold text-[var(--ink)] transition-transform hover:-translate-y-0.5 hover:border-[var(--violet)]"
							>
								Contact
								<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
							</a>
						</MagneticButton>

						{personal.resumeUrl ? (
							<a
								href={personal.resumeUrl}
								target="_blank"
								rel="noreferrer"
								className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border-soft)] px-4 py-3.5 text-sm font-semibold text-[var(--ink-muted)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
							>
								<FileText className="h-4 w-4" aria-hidden="true" />
								Resume
							</a>
						) : null}
					</motion.div>
				</motion.div>

				{/* Signature interactive 3D network core */}
				<motion.div
					style={{ y: sceneY }}
					initial={{ opacity: 0, scale: 0.94 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{
						duration: 0.65,
						delay: 0.16,
						ease: [0.22, 1, 0.36, 1],
					}}
					className="lg:col-span-5"
				>
					<HeroScene3D />
				</motion.div>
			</div>
		</section>
	);
}
