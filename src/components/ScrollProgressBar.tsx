import {
	motion,
	useMotionValueEvent,
	useScroll,
	useSpring,
} from "motion/react";
import { useRef } from "react";

function getLayerLabel(progress: number) {
	if (progress < 0.25) return "L7 · APP";
	if (progress < 0.5) return "L4 · TCP";
	if (progress < 0.78) return "L3 · NET";
	return "L1 · WIRE";
}

/**
 * Fixed scroll telemetry progress bar along the top edge plus a subtle
 * OSI-layer readout badge on xl+ viewports.
 * Updates DOM refs directly so scrolling triggers zero React re-renders.
 */
export function ScrollProgressBar() {
	const { scrollYProgress } = useScroll();
	const scaleX = useSpring(scrollYProgress, {
		stiffness: 180,
		damping: 28,
		restDelta: 0.001,
	});

	const layerRef = useRef<HTMLSpanElement | null>(null);
	const percentRef = useRef<HTMLSpanElement | null>(null);

	useMotionValueEvent(scrollYProgress, "change", (latest) => {
		if (window.innerWidth < 1280) return;
		if (layerRef.current) {
			layerRef.current.textContent = getLayerLabel(latest);
		}
		if (percentRef.current) {
			percentRef.current.textContent = `${Math.round(latest * 100)}%`;
		}
	});

	return (
		<>
			<div
				aria-hidden="true"
				className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[3px] bg-transparent"
			>
				<motion.div
					style={{ scaleX }}
					className="h-full origin-left bg-gradient-to-r from-[var(--violet)] via-[var(--coral)] to-[var(--lime)] xl:shadow-[0_0_12px_var(--violet)]"
				/>
			</div>

			<div
				aria-hidden="true"
				className="pointer-events-none fixed bottom-5 right-5 z-40 hidden items-center gap-2 rounded-full border border-[var(--border-soft)] bg-[var(--bg-elevated)]/95 px-3 py-1.5 font-mono-tech text-[11px] font-semibold text-[var(--ink)] shadow-lg xl:flex"
			>
				<span className="h-2 w-2 rounded-full bg-[var(--lime)]" />
				<span ref={layerRef} className="text-[var(--violet-ink)]">
					L7 · APP
				</span>
				<span ref={percentRef} className="text-[var(--ink-muted)]">
					0%
				</span>
			</div>
		</>
	);
}
