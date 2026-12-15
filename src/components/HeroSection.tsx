import { ArrowDownRight, ArrowUpRight, FileText, MapPin } from "lucide-react";
import {
	motion,
	useReducedMotion,
	useScroll,
	useTransform,
} from "motion/react";
import { useRef } from "react";
import { HeroScene3D } from "#/components/HeroScene3D";
import { MagneticButton } from "#/components/MagneticButton";
import { portfolioData } from "#/data/portfolio";
import { useIsCompactViewport } from "#/hooks/useMobileDevice";

/**
 * Section 1: Hero
 * Monumental editorial poster typography, zero-blur radial mesh glow,
 * magnetic CTAs, desktop-only scroll parallax, and the interactive 3D Network Core.
 */
export function HeroSection() {
	const { personal } = portfolioData;
	const heroRef = useRef<HTMLElement | null>(null);
	const shouldReduceMotion = useReducedMotion();
	const isCompact = useIsCompactViewport();
	const disableParallax = Boolean(shouldReduceMotion) || isCompact;

	const nameParts = personal.fullName.trim().split(/\s+/);
	const firstName = nameParts[0] ?? personal.fullName;
	const restName = nameParts.slice(1).join(" ");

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
			className="relative mx-auto max-w-6xl overflow-x-clip px-4 pb-12 pt-6 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8 lg:pt-20"
		>
			{/* Zero-blur ambient radial mesh glow behind Hero */}
			<div
				aria-hidden="true"
				className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full sm:h-[28rem] sm:w-[28rem]"
				style={{
					background:
						"radial-gradient(circle, var(--violet-soft) 0%, transparent 70%)",
				}}
			/>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute right-0 top-12 h-72 w-72 rounded-full sm:h-96 sm:w-96"
				style={{
					background:
						"radial-gradient(circle, var(--lime-bg) 0%, transparent 70%)",
				}}
			/>

			<div className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
				<motion.div
					style={disableParallax ? undefined : { y: leftY }}
					className="min-w-0 lg:col-span-7"
				>
					{/* Live "Currently" status pill */}
					<motion.div
						initial={{ opacity: 0, y: 14 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
						className="mb-6 flex w-full max-w-full items-start gap-2.5 rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-elevated)] px-3.5 py-2 shadow-sm sm:inline-flex sm:w-auto sm:items-center"
					>
						<span className="relative mt-1 flex h-2.5 w-2.5 shrink-0 sm:mt-0">
							<span className="animate-node-pulse absolute inline-flex h-full w-full rounded-full bg-[var(--lime)]" />
							<span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--lime)]" />
						</span>
						<span className="min-w-0 flex-1 break-words text-xs font-medium leading-snug text-[var(--ink-muted)] sm:text-sm">
							<strong className="font-semibold text-[var(--ink)]">
								Currently:
							</strong>{" "}
							{personal.currently}
						</span>
					</motion.div>

					{/* Avatar + Handle + Location */}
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
						{personal.avatarPath ? (
							<img
								src={personal.avatarPath}
								alt={personal.fullName}
								decoding="async"
								width={36}
								height={36}
								className="h-9 w-9 shrink-0 rounded-full border-2 border-[var(--violet)] object-cover"
							/>
						) : null}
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

					{/* Monumental two-tone poster display name */}
					<motion.h1
						initial={{ opacity: 0, y: 22 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{
							duration: 0.55,
							delay: 0.14,
							ease: [0.22, 1, 0.36, 1],
						}}
						className="break-words font-display text-[clamp(2.1rem,9.5vw,3.5rem)] font-extrabold leading-[0.98] tracking-tight text-[var(--ink)] sm:text-7xl lg:text-[5.25rem] lg:leading-[0.92]"
					>
						<span className="block">{firstName}</span>
						{restName ? (
							<span className="block">
								<span className="editorial-stroke-text">{restName}</span>
								<span className="text-[var(--lime-accent)]">.</span>
							</span>
						) : (
							<span className="text-[var(--lime-accent)]">.</span>
						)}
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
						className="mt-5 max-w-2xl break-words font-display text-xl font-bold leading-snug tracking-tight text-[var(--ink)] sm:mt-6 sm:text-3xl"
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
						className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--ink-muted)] sm:mt-5 sm:text-lg"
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
						className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-3.5"
					>
						<MagneticButton>
							<a
								href="#projects"
								className="inline-flex items-center gap-2 rounded-2xl border-2 border-[var(--border-strong)] bg-[var(--violet)] px-5 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 hover:opacity-95 sm:px-6 sm:py-3.5"
								style={{ boxShadow: "var(--shadow-offset)" }}
							>
								View Work
								<ArrowDownRight className="h-4 w-4" aria-hidden="true" />
							</a>
						</MagneticButton>

						<MagneticButton>
							<a
								href="#contact"
								className="inline-flex items-center gap-2 rounded-2xl border-2 border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3 text-sm font-bold text-[var(--ink)] transition-transform hover:-translate-y-0.5 hover:border-[var(--violet)] sm:px-6 sm:py-3.5"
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
					style={disableParallax ? undefined : { y: sceneY }}
					initial={{ opacity: 0, scale: 0.94 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{
						duration: 0.65,
						delay: 0.16,
						ease: [0.22, 1, 0.36, 1],
					}}
					className="min-w-0 lg:col-span-5"
				>
					<HeroScene3D />
				</motion.div>
			</div>
		</section>
	);
}
