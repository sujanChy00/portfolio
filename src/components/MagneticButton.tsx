import { motion, useMotionValue, useSpring } from "motion/react";
import { type PointerEvent, type ReactNode, useEffect, useState } from "react";

interface MagneticButtonProps {
	children: ReactNode;
	className?: string;
	strength?: number;
}

/**
 * Spring-physics magnetic wrapper for primary CTAs.
 * Gently pulls toward the pointer on fine-pointer desktops.
 */
export function MagneticButton({
	children,
	className = "",
	strength = 0.28,
}: MagneticButtonProps) {
	const [enabled, setEnabled] = useState(false);

	const x = useMotionValue(0);
	const y = useMotionValue(0);

	const springX = useSpring(x, { stiffness: 320, damping: 20, mass: 0.4 });
	const springY = useSpring(y, { stiffness: 320, damping: 20, mass: 0.4 });

	useEffect(() => {
		const pointerQuery = window.matchMedia("(pointer: fine)");
		const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

		const sync = () => {
			setEnabled(pointerQuery.matches && !motionQuery.matches);
		};
		sync();

		if (typeof pointerQuery.addEventListener === "function") {
			pointerQuery.addEventListener("change", sync);
			motionQuery.addEventListener("change", sync);
			return () => {
				pointerQuery.removeEventListener("change", sync);
				motionQuery.removeEventListener("change", sync);
			};
		}

		pointerQuery.addListener(sync);
		motionQuery.addListener(sync);
		return () => {
			pointerQuery.removeListener(sync);
			motionQuery.removeListener(sync);
		};
	}, []);

	const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
		if (!enabled) return;
		const rect = event.currentTarget.getBoundingClientRect();
		const offsetX = event.clientX - (rect.left + rect.width / 2);
		const offsetY = event.clientY - (rect.top + rect.height / 2);
		x.set(offsetX * strength);
		y.set(offsetY * strength);
	};

	const handlePointerLeave = () => {
		x.set(0);
		y.set(0);
	};

	return (
		<motion.div
			onPointerMove={handlePointerMove}
			onPointerLeave={handlePointerLeave}
			style={enabled ? { x: springX, y: springY } : undefined}
			className={`inline-block ${className}`}
		>
			{children}
		</motion.div>
	);
}
