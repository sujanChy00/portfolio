import { useEffect, useRef, useState } from "react";

/**
 * Triggers a smooth one-time scroll reveal for below-the-fold sections while
 * keeping above-the-fold SSR content immediately visible for fast LCP and
 * respecting `prefers-reduced-motion`.
 */
export function useReveal<T extends HTMLElement = HTMLElement>() {
	const ref = useRef<T | null>(null);
	const [shouldHideBeforeReveal, setShouldHideBeforeReveal] = useState(false);
	const [visible, setVisible] = useState(true);

	useEffect(() => {
		const node = ref.current;
		if (!node) return;

		const prefersReduced = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;
		if (prefersReduced || typeof IntersectionObserver === "undefined") {
			setShouldHideBeforeReveal(false);
			setVisible(true);
			return;
		}

		const rect = node.getBoundingClientRect();
		const isAboveFold = rect.top < window.innerHeight * 0.92;
		if (isAboveFold) {
			setShouldHideBeforeReveal(false);
			setVisible(true);
			return;
		}

		setShouldHideBeforeReveal(true);
		setVisible(false);

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						setVisible(true);
						observer.disconnect();
						break;
					}
				}
			},
			{ threshold: 0.08, rootMargin: "0px 0px -32px 0px" },
		);

		observer.observe(node);
		return () => observer.disconnect();
	}, []);

	const revealClass = shouldHideBeforeReveal
		? visible
			? "reveal-base reveal-visible"
			: "reveal-base"
		: "";

	return { ref, revealClass };
}
