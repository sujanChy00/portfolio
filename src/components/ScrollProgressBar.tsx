import {
	motion,
	useMotionValueEvent,
	useScroll,
	useSpring,
} from "motion/react";
import { useState } from "react";

function getLayerLabel(progress: number) {
	if (progress < 0.25) return "L7 · APP";
	if (progress < 0.5) return "L4 · TCP";
	if (progress < 0.78) return "L3 · NET";
	return "L1 · WIRE";
}

/**
 * Fixed scroll telemetry progress bar along the top edge plus a subtle
 * OSI-layer readout badge on xl+ viewports.
 */
export function ScrollProgressBar() {
	const { scrollYProgress } = useScroll();
	const scaleX = useSpring(scrollYProgress, {
		stiffness: 180,
		damping: 28,
		restDelta: 0.001,
	});

	const [percent, setPercent] = useState(0);
	const [layer, setLayer] = useState("L7 · APP");

	useMotionValueEvent(scrollYProgress, "change", (latest) => {
		setPercent(Math.round(latest * 100));
		setLayer(getLayerLabel(latest));
	});

	return (
		<>
			<div
				aria-hidden="true"
				className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[3px] bg-transparent"
			>
				<motion.div
					style={{ scaleX }}
					className="h-full origin-left bg-gradient-to-r from-[var(--violet)] via-[var(--coral)] to-[var(--lime)] shadow-[0_0_12px_var(--violet)]"
				/>
			</div>

			<div
				aria-hidden="true"
				className="pointer-events-none fixed bottom-5 right-5 z-40 hidden items-center gap-2 rounded-full border border-[var(--border-soft)] bg-[var(--bg-elevated)]/90 px-3 py-1.5 font-mono-tech text-[11px] font-semibold text-[var(--ink)] shadow-lg backdrop-blur-md xl:flex"
			>
				<span className="h-2 w-2 rounded-full bg-[var(--lime)]" />
				<span className="text-[var(--violet-ink)]">{layer}</span>
				<span className="text-[var(--ink-muted)]">{percent}%</span>
			</div>
		</>
	);
}
