import {
	motion,
	useMotionTemplate,
	useMotionValue,
	useSpring,
	useTransform,
} from "motion/react";
import { type PointerEvent, type ReactNode, useEffect, useState } from "react";

interface TiltCard3DProps {
	children: ReactNode;
	className?: string;
	maxTilt?: number;
}

/**
 * Interactive 3D perspective tilt wrapper using Motion spring physics
 * and a dynamic pointer-tracked radial glare.
 * Automatically disables tilt on touch devices and reduced-motion preferences.
 */
export function TiltCard3D({
	children,
	className = "",
	maxTilt = 8,
}: TiltCard3DProps) {
	const [interactive, setInteractive] = useState(false);

	const mouseX = useMotionValue(0.5);
	const mouseY = useMotionValue(0.5);

	const springConfig = { stiffness: 260, damping: 24, mass: 0.6 };
	const smoothX = useSpring(mouseX, springConfig);
	const smoothY = useSpring(mouseY, springConfig);

	const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
	const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);
	const glareX = useTransform(smoothX, [0, 1], [0, 100]);
	const glareY = useTransform(smoothY, [0, 1], [0, 100]);

	const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(184, 255, 59, 0.14), rgba(139, 92, 246, 0.08) 38%, transparent 70%)`;

	useEffect(() => {
		const pointerQuery = window.matchMedia("(pointer: fine)");
		const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

		const sync = () => {
			setInteractive(pointerQuery.matches && !motionQuery.matches);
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
		if (!interactive) return;
		const rect = event.currentTarget.getBoundingClientRect();
		if (rect.width === 0 || rect.height === 0) return;
		mouseX.set((event.clientX - rect.left) / rect.width);
		mouseY.set((event.clientY - rect.top) / rect.height);
	};

	const handlePointerLeave = () => {
		mouseX.set(0.5);
		mouseY.set(0.5);
	};

	if (!interactive) {
		return <div className={className}>{children}</div>;
	}

	return (
		<div className="perspective-1000">
			<motion.div
				onPointerMove={handlePointerMove}
				onPointerLeave={handlePointerLeave}
				style={{
					rotateX,
					rotateY,
					transformStyle: "preserve-3d",
				}}
				className={`relative transition-shadow duration-200 ${className}`}
			>
				<motion.div
					aria-hidden="true"
					style={{ background: glareBackground }}
					className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 hover:opacity-100 group-hover:opacity-100"
				/>
				{children}
			</motion.div>
		</div>
	);
}
