import { TanStackDevtools } from "@tanstack/react-devtools";
import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { portfolioData } from "#/data/portfolio";
import appCss from "../styles.css?url";

const THEME_INIT_SCRIPT = `(function(){try{var k='alexbuilds-theme';var s=localStorage.getItem(k);var r=document.documentElement;if(s==='light'){r.classList.remove('dark');}else{r.classList.add('dark');}}catch(e){}})();`;

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1",
			},
			{
				title: portfolioData.seo.title,
			},
			{
				name: "description",
				content: portfolioData.seo.description,
			},
			{
				name: "theme-color",
				content: portfolioData.seo.themeColor,
			},
			{
				property: "og:title",
				content: portfolioData.seo.title,
			},
			{
				property: "og:description",
				content: portfolioData.seo.description,
			},
			{
				property: "og:type",
				content: "website",
			},
			{
				property: "og:locale",
				content: portfolioData.seo.ogLocale,
			},
			{
				name: "twitter:card",
				content: "summary_large_image",
			},
			{
				name: "twitter:title",
				content: portfolioData.seo.title,
			},
			{
				name: "twitter:description",
				content: portfolioData.seo.description,
			},
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg",
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com",
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous",
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Syne:wght@700;800&display=swap",
			},
			{
				rel: "stylesheet",
				href: appCss,
			},
		],
	}),
	shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" className="dark" suppressHydrationWarning>
			<head>
				<HeadContent />
				{/* biome-ignore lint/security/noDangerouslySetInnerHtml: Static inline theme guard prevents FOUC before hydration */}
				<script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
			</head>
			<body className="signal-grid-bg">
				<a
					href="#main-content"
					className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:border-2 focus:border-[var(--border-strong)] focus:bg-[var(--lime)] focus:px-4 focus:py-2 focus:font-mono-tech focus:text-xs focus:font-bold focus:text-[#090B12]"
				>
					Skip to main content
				</a>
				{children}
				{import.meta.env.DEV ? (
					<TanStackDevtools
						config={{
							position: "bottom-right",
						}}
						plugins={[
							{
								name: "Tanstack Router",
								render: <TanStackRouterDevtoolsPanel />,
							},
						]}
					/>
				) : null}
				<Scripts />
			</body>
		</html>
	);
}
