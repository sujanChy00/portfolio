import { ArrowUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { portfolioData } from "#/data/portfolio";

/**
 * Section 8: Footer
 * Copyright notice, quick jump navigation, smooth back-to-top button,
 * and a full-width aspect-ratio-locked background watermark.
 */
export function Footer() {
	const currentYear = new Date().getFullYear();
	const watermark = portfolioData.footer.handle.toUpperCase();
	const textRef = useRef<SVGTextElement | null>(null);
	const [viewBox, setViewBox] = useState("0 0 1140 110");

	useEffect(() => {
		const updateViewBox = () => {
			const el = textRef.current;
			if (!el) return;
			try {
				const box = el.getBBox();
				if (box.width > 0 && box.height > 0) {
					setViewBox(
						`${box.x - 4} ${box.y - 2} ${box.width + 8} ${box.height + 4}`,
					);
				}
			} catch {
				// Ignore SVG measurement errors in non-DOM environments
			}
		};

		updateViewBox();
		let cancelled = false;
		if ("fonts" in document) {
			document.fonts.ready.then(() => {
				if (!cancelled) updateViewBox();
			});
		}

		return () => {
			cancelled = true;
		};
	}, []);

	const handleBackToTop = () => {
		const reduced = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;
		window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
	};

	return (
		<footer className="relative overflow-hidden border-t border-[var(--border-strong)]/20 bg-[var(--bg-subtle)] dark:border-[var(--border-soft)] dark:bg-[var(--bg-elevated)]">
			<div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
				<div>
					<p className="font-display text-lg font-extrabold text-[var(--ink)]">
						{portfolioData.footer.copyrightName}{" "}
						<span className="font-mono-tech text-sm font-semibold text-[var(--violet-ink)]">
							{portfolioData.footer.handle}
						</span>
					</p>
					<p className="mt-1 text-xs text-[var(--ink-muted)]">
						&copy; {currentYear} {portfolioData.footer.copyrightName}.{" "}
						{portfolioData.footer.note}
					</p>
				</div>

				<nav
					aria-label="Footer quick links"
					className="flex flex-wrap items-center gap-x-5 gap-y-2"
				>
					{portfolioData.navLinks.map((link) => (
						<a
							key={link.id}
							href={link.href}
							className="text-xs font-semibold text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
						>
							{link.label}
						</a>
					))}
				</nav>

				<button
					type="button"
					onClick={handleBackToTop}
					aria-label="Back to top"
					className="inline-flex w-fit items-center gap-2 rounded-xl border border-[var(--border-soft)] bg-[var(--bg)] px-3.5 py-2 font-mono-tech text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--violet)] hover:text-[var(--violet-ink)]"
				>
					Back to top
					<ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
				</button>
			</div>

			{/* Full-width aspect-ratio-locked studio watermark */}
			<div aria-hidden="true" className="w-full px-2 pb-2 sm:px-4">
				<svg
					aria-hidden="true"
					viewBox={viewBox}
					preserveAspectRatio="xMidYMid meet"
					className="pointer-events-none block h-auto w-full select-none text-[var(--ink)] opacity-[0.14] dark:opacity-[0.09]"
				>
					<text
						ref={textRef}
						x="0"
						y="90"
						fill="currentColor"
						fontSize="100"
						fontWeight="800"
						letterSpacing="-0.03em"
						style={{ fontFamily: "var(--font-display)" }}
					>
						{watermark}
					</text>
				</svg>
			</div>
		</footer>
	);
}
