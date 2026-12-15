import { Menu, Moon, Sun, Terminal, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { portfolioData } from "#/data/portfolio";
import { useTheme } from "#/hooks/useTheme";

/**
 * Floating translucent glass pill navbar with gliding active section
 * indicator, Dark/Light theme toggle, and animated mobile drawer.
 */
export function Navbar() {
	const { theme, toggleTheme } = useTheme();
	const [menuOpen, setMenuOpen] = useState(false);
	const [activeId, setActiveId] = useState<string>("about");

	useEffect(() => {
		const sectionIds = portfolioData.navLinks.map((link) => link.id);
		const elements = sectionIds
			.map((id) => document.getElementById(id))
			.filter((el): el is HTMLElement => el !== null);

		if (elements.length === 0 || typeof IntersectionObserver === "undefined") {
			return;
		}

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						setActiveId(entry.target.id);
					}
				}
			},
			{ rootMargin: "-35% 0px -55% 0px", threshold: 0.01 },
		);

		for (const el of elements) {
			observer.observe(el);
		}

		return () => observer.disconnect();
	}, []);

	useEffect(() => {
		if (!menuOpen) return;
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				setMenuOpen(false);
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [menuOpen]);

	return (
		<header className="sticky top-3 z-40 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
			<div className="rounded-2xl border border-[var(--border-soft)] bg-[var(--header-surface)] shadow-lg backdrop-blur-xl">
				<nav
					aria-label="Primary navigation"
					className="flex h-14 items-center justify-between px-3 sm:h-16 sm:px-5"
				>
					<a
						href="#top"
						className="group inline-flex items-center gap-2.5 rounded-lg py-1 pr-2 font-mono-tech text-sm font-semibold text-[var(--ink)] no-underline"
					>
						<span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--violet)] text-white transition-transform group-hover:-rotate-6">
							<Terminal className="h-4 w-4" aria-hidden="true" />
						</span>
						<span>{portfolioData.personal.handle}</span>
						<span
							className="hidden h-2 w-2 rounded-full bg-[var(--lime)] sm:inline-block"
							aria-hidden="true"
						/>
					</a>

					<div className="hidden items-center gap-1 md:flex">
						{portfolioData.navLinks.map((link) => {
							const isActive = activeId === link.id;
							return (
								<a
									key={link.id}
									href={link.href}
									aria-current={isActive ? "location" : undefined}
									className={`relative rounded-xl px-3 py-1.5 text-sm font-medium transition-colors ${
										isActive
											? "font-semibold text-[var(--violet-ink)]"
											: "text-[var(--ink-muted)] hover:text-[var(--ink)]"
									}`}
								>
									{isActive ? (
										<motion.span
											layoutId="active-nav-pill"
											transition={{
												type: "spring",
												stiffness: 380,
												damping: 30,
											}}
											className="absolute inset-0 -z-10 rounded-xl bg-[var(--violet-soft)]"
										/>
									) : null}
									{link.label}
								</a>
							);
						})}
					</div>

					<div className="flex items-center gap-2">
						<button
							type="button"
							onClick={toggleTheme}
							aria-label={
								theme === "dark"
									? "Switch to light mode"
									: "Switch to dark mode"
							}
							aria-pressed={theme === "light"}
							className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-soft)] bg-[var(--bg-elevated)] text-[var(--ink)] transition-colors hover:border-[var(--violet)] hover:text-[var(--violet-ink)] sm:h-10 sm:w-10"
						>
							{theme === "dark" ? (
								<Sun className="h-4 w-4" aria-hidden="true" />
							) : (
								<Moon className="h-4 w-4" aria-hidden="true" />
							)}
						</button>

						<button
							type="button"
							onClick={() => setMenuOpen((prev) => !prev)}
							aria-expanded={menuOpen}
							aria-controls="mobile-nav-drawer"
							aria-label={
								menuOpen ? "Close navigation menu" : "Open navigation menu"
							}
							className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-soft)] bg-[var(--bg-elevated)] text-[var(--ink)] md:hidden"
						>
							{menuOpen ? (
								<X className="h-5 w-5" aria-hidden="true" />
							) : (
								<Menu className="h-5 w-5" aria-hidden="true" />
							)}
						</button>
					</div>
				</nav>

				<AnimatePresence>
					{menuOpen ? (
						<motion.div
							id="mobile-nav-drawer"
							initial={{ opacity: 0, height: 0 }}
							animate={{ opacity: 1, height: "auto" }}
							exit={{ opacity: 0, height: 0 }}
							transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
							className="overflow-hidden border-t border-[var(--border-soft)] px-3 md:hidden"
						>
							<ul className="flex flex-col gap-1.5 py-3">
								{portfolioData.navLinks.map((link) => (
									<li key={link.id}>
										<a
											href={link.href}
											onClick={() => setMenuOpen(false)}
											className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--violet-soft)] hover:text-[var(--violet-ink)]"
										>
											<span>{link.label}</span>
											<span className="font-mono-tech text-xs text-[var(--ink-muted)]">
												{link.href}
											</span>
										</a>
									</li>
								))}
							</ul>
						</motion.div>
					) : null}
				</AnimatePresence>
			</div>
		</header>
	);
}
