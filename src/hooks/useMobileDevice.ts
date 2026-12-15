import { useEffect, useState } from "react";

/**
 * Returns true on mobile/tablet viewports (< 1024px) or coarse-pointer touch
 * devices so heavy desktop-only ambient WebGL & parallax effects can be gated off.
 * Defaults to false for SSR hydration safety.
 */
export function useIsCompactViewport() {
	const [compact, setCompact] = useState(false);

	useEffect(() => {
		const query = window.matchMedia("(max-width: 1023px), (pointer: coarse)");
		const sync = () => setCompact(query.matches);
		sync();

		if (typeof query.addEventListener === "function") {
			query.addEventListener("change", sync);
			return () => query.removeEventListener("change", sync);
		}

		query.addListener(sync);
		return () => query.removeListener(sync);
	}, []);

	return compact;
}
