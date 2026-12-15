import { useCallback, useEffect, useState } from "react";

export type ThemeMode = "dark" | "light";

const STORAGE_KEY = "alexbuilds-theme";

/**
 * Manages dark/light theme state safely for SSR.
 * Initial paint class is applied via an inline `<head>` script in `__root.tsx`.
 */
export function useTheme() {
	const [theme, setTheme] = useState<ThemeMode>("dark");

	useEffect(() => {
		const isDark = document.documentElement.classList.contains("dark");
		setTheme(isDark ? "dark" : "light");
	}, []);

	const applyTheme = useCallback((next: ThemeMode) => {
		setTheme(next);
		if (next === "dark") {
			document.documentElement.classList.add("dark");
		} else {
			document.documentElement.classList.remove("dark");
		}
		try {
			window.localStorage.setItem(STORAGE_KEY, next);
		} catch {
			// Ignore storage failures in restricted browsing modes
		}
	}, []);

	const toggleTheme = useCallback(() => {
		applyTheme(theme === "dark" ? "light" : "dark");
	}, [applyTheme, theme]);

	return { theme, toggleTheme };
}
