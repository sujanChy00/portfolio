import { ArrowUpRight, Mail, Menu, Moon, Sun, X } from "lucide-react";
import {
	AnimatePresence,
	motion,
	useMotionValueEvent,
	useScroll,
} from "motion/react";
import { useEffect, useState } from "react";
import { portfolioData } from "#/data/portfolio";
import { useTheme } from "#/hooks/useTheme";

/**
 * Sculptural 3-zone floating capsule navbar:
 * 1. Left: Node monogram lockup + handle + DEV // NET tag
 * 2. Center (md+): Floating frosted pill capsule with gliding active section indicator
 * 3. Right: Rotating theme toggle + high-contrast Contact pill + mobile MENU pill
 */
export function Navbar() {
	const { theme, toggleTheme } = useTheme();
	const [menuOpen, setMenuOpen] = useState(false);
	const [activeId, setActiveId] = useState<string>("about");
	const [scrolled, setScrolled] = useState(false);

	const { scrollY } = useScroll();
	useMotionValueEvent(scrollY, "change", (latest) => {
		const next = latest > 36;
		setScrolled((prev) => (prev === next ? prev : next));
	});

	const centerLinks = portfolioData.navLinks.filter(
		(link) => link.id !== "contact",
	);

	const initials = portfolioData.personal.fullName
		.trim()
		.split(/\s+/)
		.slice(0, 2)
		.map((part) => part[0]?.toUpperCase() ?? "")
		.join("");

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
		<header className="sticky top-0 z-40 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
			<nav
				aria-label="Primary navigation"
				className={`flex items-center justify-between gap-3 transition-all duration-300 ${
					scrolled ? "py-2.5" : "py-4"
				}`}
			>
				{/* Zone 1: Signature Brand Lockup */}
				<a
					href="#top"
					className={`group inline-flex items-center gap-2.5 rounded-full border px-2.5 py-1.5 pr-3.5 transition-all duration-300 ${
						scrolled
							? "border-[var(--border-soft)] bg-[var(--bg-elevated)]/95 shadow-md md:bg-[var(--header-surface)] md:backdrop-blur-xl"
							: "border-transparent bg-transparent hover:border-[var(--border-soft)] hover:bg-[var(--header-surface)]/70"
					}`}
				>
					<span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[var(--ink)] font-display text-xs font-extrabold text-[var(--bg)] transition-transform duration-300 group-hover:scale-105">
						{portfolioData.personal.avatarPath ? (
							<img
								src={portfolioData.personal.avatarPath}
								alt={portfolioData.personal.fullName}
								decoding="async"
								width={32}
								height={32}
								className="h-full w-full rounded-full object-cover"
							/>
						) : (
							initials
						)}
						<span
							aria-hidden="true"
							className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--bg)] bg-[var(--lime)]"
						/>
					</span>

					<span className="flex flex-col leading-none">
						<span className="font-display text-sm font-extrabold tracking-tight text-[var(--ink)]">
							{portfolioData.personal.handle}
						</span>
						<span className="mt-0.5 hidden font-mono-tech text-[9px] font-semibold tracking-widest text-[var(--ink-muted)] lg:block">
							{"DEV // NET"}
						</span>
					</span>
				</a>

				{/* Zone 2: Center Floating Frosted Capsule (md+) */}
				<div
					className={`hidden items-center gap-1 rounded-full border p-1.5 transition-all duration-300 md:flex md:backdrop-blur-xl ${
						scrolled
							? "border-[var(--border-strong)]/40 bg-[var(--header-surface)] shadow-xl"
							: "border-[var(--border-soft)] bg-[var(--header-surface)]/80 shadow-md"
					}`}
				>
					{centerLinks.map((link, index) => {
						const isActive = activeId === link.id;
						return (
							<a
								key={link.id}
								href={link.href}
								aria-current={isActive ? "location" : undefined}
								className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors lg:text-[13px] ${
									isActive
										? "text-[var(--bg)]"
										: "text-[var(--ink-muted)] hover:text-[var(--ink)]"
								}`}
							>
								{isActive ? (
									<motion.span
										layoutId="active-nav-capsule"
										transition={{
											type: "spring",
											stiffness: 400,
											damping: 32,
										}}
										className="absolute inset-0 -z-10 rounded-full bg-[var(--ink)] shadow-sm"
									/>
								) : null}
								<span
									className={`font-mono-tech text-[10px] ${
										isActive ? "text-[var(--lime)]" : "text-[var(--ink-muted)]"
									}`}
								>
									0{index + 1}
								</span>
								<span>{link.label}</span>
							</a>
						);
					})}
				</div>

				{/* Zone 3: Right Action Dock */}
				<div className="flex items-center gap-2">
					<button
						type="button"
						onClick={toggleTheme}
						aria-label={
							theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
						}
						aria-pressed={theme === "light"}
						className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-soft)] bg-[var(--bg-elevated)]/95 text-[var(--ink)] shadow-sm transition-colors hover:border-[var(--violet)] hover:text-[var(--violet-ink)] md:bg-[var(--header-surface)] md:backdrop-blur-xl"
					>
						<AnimatePresence mode="wait" initial={false}>
							<motion.span
								key={theme}
								initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
								animate={{ rotate: 0, opacity: 1, scale: 1 }}
								exit={{ rotate: 60, opacity: 0, scale: 0.7 }}
								transition={{ duration: 0.18 }}
								className="inline-flex items-center justify-center"
							>
								{theme === "dark" ? (
									<Sun className="h-4 w-4" aria-hidden="true" />
								) : (
									<Moon className="h-4 w-4" aria-hidden="true" />
								)}
							</motion.span>
						</AnimatePresence>
					</button>

					<a
						href="#contact"
						aria-current={activeId === "contact" ? "location" : undefined}
						className={`hidden items-center gap-1.5 rounded-full border px-4 py-2 font-mono-tech text-xs font-bold transition-all hover:-translate-y-0.5 sm:inline-flex ${
							activeId === "contact"
								? "border-[var(--border-strong)] bg-[var(--violet)] text-white shadow-md"
								: "border-[var(--border-strong)] bg-[var(--lime)] text-[#090B12] shadow-sm"
						}`}
					>
						<span>Contact</span>
						<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
					</a>

					<button
						type="button"
						onClick={() => setMenuOpen((prev) => !prev)}
						aria-expanded={menuOpen}
						aria-controls="mobile-nav-drawer"
						aria-label={
							menuOpen ? "Close navigation menu" : "Open navigation menu"
						}
						className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[var(--border-soft)] bg-[var(--bg-elevated)]/95 px-3.5 font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[var(--ink)] shadow-sm md:hidden"
					>
						<span>{menuOpen ? "Close" : "Menu"}</span>
						{menuOpen ? (
							<X className="h-4 w-4" aria-hidden="true" />
						) : (
							<Menu className="h-4 w-4" aria-hidden="true" />
						)}
					</button>
				</div>
			</nav>

			{/* Floating Mobile Sheet Drawer */}
			<AnimatePresence>
				{menuOpen ? (
					<motion.div
						id="mobile-nav-drawer"
						initial={{ opacity: 0, y: -8, scale: 0.98 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: -8, scale: 0.98 }}
						transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
						className="mt-1 overflow-hidden rounded-3xl border border-[var(--border-soft)] bg-[var(--bg-elevated)] p-4 shadow-2xl md:hidden"
					>
						<ul className="space-y-1">
							{portfolioData.navLinks.map((link, index) => {
								const isActive = activeId === link.id;
								return (
									<li key={link.id}>
										<a
											href={link.href}
											onClick={() => setMenuOpen(false)}
											className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-colors ${
												isActive
													? "bg-[var(--violet-soft)] text-[var(--violet-ink)]"
													: "text-[var(--ink)] hover:bg-[var(--bg-subtle)]"
											}`}
										>
											<span className="flex items-center gap-3">
												<span className="font-mono-tech text-xs font-semibold text-[var(--ink-muted)]">
													0{index + 1}
												</span>
												<span className="font-display text-lg font-bold">
													{link.label}
												</span>
											</span>
											{isActive ? (
												<span
													className="h-2 w-2 rounded-full bg-[var(--lime)]"
													aria-hidden="true"
												/>
											) : (
												<ArrowUpRight
													className="h-4 w-4 text-[var(--ink-muted)]"
													aria-hidden="true"
												/>
											)}
										</a>
									</li>
								);
							})}
						</ul>

						<div className="mt-3 flex items-center justify-between border-t border-[var(--border-soft)] px-2 pt-3">
							<span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
								Direct email
							</span>
							<a
								href={`mailto:${portfolioData.contact.email}`}
								onClick={() => setMenuOpen(false)}
								className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-[var(--violet-ink)]"
							>
								<Mail className="h-3.5 w-3.5" aria-hidden="true" />
								{portfolioData.contact.email}
							</a>
						</div>
					</motion.div>
				) : null}
			</AnimatePresence>
		</header>
	);
}
