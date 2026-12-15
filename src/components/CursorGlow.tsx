import { useEffect, useState } from "react";

/**
 * Subtle ambient spotlight tracking fine pointers on desktop screens.
 * Automatically disabled on touch devices and when reduced motion is preferred.
 */
export function CursorGlow() {
	const [enabled, setEnabled] = useState(false);
	const [coords, setCoords] = useState({ x: -400, y: -400 });

	useEffect(() => {
		const pointerQuery = window.matchMedia("(pointer: fine)");
		const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

		const onPointerMove = (event: PointerEvent) => {
			setCoords({ x: event.clientX, y: event.clientY });
		};

		let listening = false;
		const sync = () => {
			const shouldEnable = pointerQuery.matches && !motionQuery.matches;
			setEnabled(shouldEnable);
			if (shouldEnable && !listening) {
				window.addEventListener("pointermove", onPointerMove, {
					passive: true,
				});
				listening = true;
			} else if (!shouldEnable && listening) {
				window.removeEventListener("pointermove", onPointerMove);
				listening = false;
			}
		};

		sync();

		if (typeof pointerQuery.addEventListener === "function") {
			pointerQuery.addEventListener("change", sync);
			motionQuery.addEventListener("change", sync);
			return () => {
				if (listening) window.removeEventListener("pointermove", onPointerMove);
				pointerQuery.removeEventListener("change", sync);
				motionQuery.removeEventListener("change", sync);
			};
		}

		pointerQuery.addListener(sync);
		motionQuery.addListener(sync);
		return () => {
			if (listening) window.removeEventListener("pointermove", onPointerMove);
			pointerQuery.removeListener(sync);
			motionQuery.removeListener(sync);
		};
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
