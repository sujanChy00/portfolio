import { useEffect, useState } from "react";

/**
 * Subtle ambient spotlight tracking fine pointers on desktop screens.
 * Automatically disabled on touch devices and when reduced motion is preferred.
 */
export function CursorGlow() {
	const [enabled, setEnabled] = useState(false);
	const [coords, setCoords] = useState({ x: -400, y: -400 });

	useEffect(() => {
		const finePointer = window.matchMedia("(pointer: fine)").matches;
		const reducedMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;

		if (!finePointer || reducedMotion) {
			return;
		}

		setEnabled(true);

		const onPointerMove = (event: PointerEvent) => {
			setCoords({ x: event.clientX, y: event.clientY });
		};

		window.addEventListener("pointermove", onPointerMove, { passive: true });
		return () => window.removeEventListener("pointermove", onPointerMove);
	}, []);

	if (!enabled) return null;

	return (
		<div
			aria-hidden="true"
			className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
		>
			<div
				className="absolute h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-3xl transition-transform duration-150 ease-out dark:opacity-25"
				style={{
					left: `${coords.x}px`,
					top: `${coords.y}px`,
					background:
						"radial-gradient(circle, var(--violet-soft) 0%, var(--lime-bg) 45%, transparent 72%)",
				}}
			/>
		</div>
	);
}
