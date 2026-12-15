/**
 * CENTRALIZED PORTFOLIO CONTENT
 * ---------------------------------------------------------------------------
 * Edit this file to replace dummy placeholder data with your real details
 * without touching any layout or component code.
 *
 * Media & files:
 * - Profile photo: add an image (e.g. `profile.jpg`) to `/public` and set
 *   `personal.avatarPath` to `"/profile.jpg"`.
 * - Resume PDF: add `resume.pdf` to `/public` and set `personal.resumeUrl`
 *   to `"/resume.pdf"`.
 */

export type AccentTone = "violet" | "lime" | "coral";

export interface NavLinkItem {
	id: string;
	label: string;
	href: string;
}

export interface ExperienceItem {
	id: string;
	company: string;
	role: string;
	dates: string;
	current: boolean;
	highlights: string[];
}

export interface EducationItem {
	id: string;
	title: string;
	institution: string;
	period: string;
	kind: "degree" | "certification";
	inProgress?: boolean;
}

export interface SkillNode {
	name: string;
	layerTag: string;
}

export interface SkillGroup {
	id: "development" | "networking" | "tools";
	label: string;
	subtitle: string;
	badge: string | null;
	isLearning: boolean;
	ringPercent: number;
	accent: AccentTone;
	skills: SkillNode[];
}

export interface ProjectItem {
	id: string;
	title: string;
	category: string;
	layerTag: string;
	description: string;
	tech: string[];
	github: string;
	live: string | null;
	accent: AccentTone;
	details: string[];
}

export interface JourneyStep {
	id: string;
	period: string;
	phase: string;
	title: string;
	summary: string;
	tags: string[];
	tone: AccentTone;
}

export interface SocialLink {
	id: "github" | "linkedin" | "twitter" | "devto";
	label: string;
	handle: string;
	href: string;
}

export interface TopologyNode {
	id: string;
	shortLabel: string;
	label: string;
	layer: string;
	protocol: string;
	source: string;
	destination: string;
	note: string;
	tone: AccentTone;
	x: number;
	y: number;
}

export const portfolioData = {
	seo: {
		title:
			"Sujan Chaudhary (@sujanbuilds) — Software Developer & Networking Learner",
		description:
			"Portfolio of Sujan Chaudhary (@sujanbuilds), a software developer in Kathmandu, Nepal expanding into networking on the CCNA path. I build software, then I learn how it travels.",
		url: "https://sujanbuilds.example.com",
		ogLocale: "en_US",
		themeColor: "#090B12",
	},

	navLinks: [
		{ id: "about", label: "About", href: "#about" },
		{ id: "experience", label: "Experience", href: "#experience" },
		{ id: "skills", label: "Skills", href: "#skills" },
		{ id: "projects", label: "Projects", href: "#projects" },
		{ id: "journey", label: "Journey", href: "#journey" },
		{ id: "contact", label: "Contact", href: "#contact" },
	] satisfies NavLinkItem[],

	marqueeItems: [
		"JavaScript",
		"TypeScript",
		"React",
		"Node.js",
		"REST APIs",
		"TCP/IP",
		"Subnetting",
		"VLANs",
		"Wireshark",
		"Cisco Packet Tracer",
		"CCNA Path",
		"Kathmandu, Nepal",
	],

	personal: {
		fullName: "Sujan Chaudhary",
		handle: "@sujanbuilds",
		location: "Kathmandu, Nepal",
		currently:
			"Working as a software developer and studying networking (CCNA path) in my spare time",
		tagline: "I build software, then I learn how it travels.",
		heroLead:
			"From React interfaces and Node.js APIs down to subnets, VLANs, and captured packets — exploring both the application layer and the wire underneath.",
		bio: "I'm a software developer who loves turning ideas into working products. Curiosity about how data actually moves across the internet pulled me into networking, and now I'm learning both sides: the code and the cables. I share my progress publicly and enjoy building things that connect people and systems.",
		// Replace with your real photo later: drop `profile.jpg` into `/public` and set this to `"/profile.jpg"`
		avatarPath: "/profile.svg" as string | null,
		// Drop a PDF into `/public/resume.pdf` and set this to `"/resume.pdf"`
		resumeUrl: null as string | null,
		nowCards: [
			{
				id: "dev-now",
				kicker: "Day Job · Application Layer",
				title: "Software Developer @ TechNova Pvt. Ltd.",
				detail:
					"Building REST APIs serving 10k+ users, speeding up web apps, and mentoring junior developers.",
				tone: "violet" as AccentTone,
			},
			{
				id: "net-now",
				kicker: "After Hours · CCNA Path",
				title: "Studying Networking & Packet Flow",
				detail:
					"Practicing subnetting, VLANs, routing & switching basics, and inspecting traffic in Wireshark and Packet Tracer.",
				tone: "lime" as AccentTone,
			},
		],
	},

	topologyNodes: [
		{
			id: "code-api",
			shortLabel: "APP",
			label: "Code & API",
			layer: "L7 · Application",
			protocol: "React / Node.js",
			source: "10.0.10.24:3000",
			destination: "10.0.20.1:443",
			note: "Application payload serialized into JSON over REST or WebSockets.",
			tone: "violet",
			x: 64,
			y: 86,
		},
		{
			id: "dns-tls",
			shortLabel: "TLS",
			label: "DNS / TLS",
			layer: "L7 · Resolution",
			protocol: "HTTPS · UDP/53",
			source: "sujanbuilds.dev",
			destination: "203.0.113.42",
			note: "Hostname resolves via DNS before an encrypted TLS session is established.",
			tone: "violet",
			x: 190,
			y: 44,
		},
		{
			id: "core-router",
			shortLabel: "RTR",
			label: "Core Router",
			layer: "L3 · Network",
			protocol: "IPv4 / Subnetting",
			source: "192.168.10.0/24",
			destination: "172.16.40.0/24",
			note: "Packets are inspected for destination IP and forwarded across subnets.",
			tone: "lime",
			x: 318,
			y: 120,
		},
		{
			id: "l2-switch",
			shortLabel: "SW1",
			label: "L2 Switch",
			layer: "L2 · Data Link",
			protocol: "802.1Q VLAN Trunk",
			source: "VLAN 10 · DEV",
			destination: "VLAN 20 · LAB",
			note: "Frames carry VLAN tags and switch via MAC address tables.",
			tone: "lime",
			x: 194,
			y: 192,
		},
		{
			id: "client-node",
			shortLabel: "KTM",
			label: "Client Node",
			layer: "EDGE · Delivery",
			protocol: "Wireshark Verified",
			source: "Kathmandu, NP",
			destination: "Browser / Peer",
			note: "Round-trip verified from application handler down to the wire and back.",
			tone: "coral",
			x: 368,
			y: 222,
		},
	] satisfies TopologyNode[],

	experience: [
		{
			id: "technova",
			company: "TechNova Pvt. Ltd.",
			role: "Software Developer",
			dates: "Jan 2024 – Present",
			current: true,
			highlights: [
				"Built REST APIs serving 10k+ users",
				"Cut page load time by 40%",
				"Mentored 2 junior devs",
			],
		},
		{
			id: "pixelcraft",
			company: "PixelCraft Studio",
			role: "Junior Web Developer",
			dates: "Jun 2022 – Dec 2023",
			current: false,
			highlights: [
				"Delivered 12+ client websites",
				"Introduced reusable component library",
				"Set up CI/CD pipeline",
			],
		},
		{
			id: "freelance",
			company: "Freelance",
			role: "Web Developer",
			dates: "2021 – 2022",
			current: false,
			highlights: [
				"Built landing pages and small business sites for local clients",
			],
		},
	] satisfies ExperienceItem[],

	education: [
		{
			id: "bsc-cs",
			title: "B.Sc. in Computer Science",
			institution: "Sample University",
			period: "2018 – 2022",
			kind: "degree",
		},
		{
			id: "ccna",
			title: "CCNA",
			institution: "Cisco Networking Path",
			period: "In progress, expected 2027",
			kind: "certification",
			inProgress: true,
		},
		{
			id: "fcc-rwd",
			title: "Responsive Web Design Certification",
			institution: "freeCodeCamp",
			period: "Completed",
			kind: "certification",
		},
	] satisfies EducationItem[],

	skillGroups: [
		{
			id: "development",
			label: "Development",
			subtitle: "Application code, interfaces, APIs & data persistence",
			badge: null,
			isLearning: false,
			ringPercent: 86,
			accent: "violet",
			skills: [
				{ name: "JavaScript", layerTag: "ES2024" },
				{ name: "TypeScript", layerTag: "TYPES" },
				{ name: "Python", layerTag: "SCRIPT" },
				{ name: "React", layerTag: "UI" },
				{ name: "Node.js", layerTag: "RUNTIME" },
				{ name: "HTML/CSS", layerTag: "DOM" },
				{ name: "Git", layerTag: "VCS" },
				{ name: "REST APIs", layerTag: "HTTP" },
				{ name: "SQL", layerTag: "DATA" },
			],
		},
		{
			id: "networking",
			label: "Networking",
			subtitle: "Protocols, routing, switching & traffic inspection",
			badge: "Currently learning",
			isLearning: true,
			ringPercent: 54,
			accent: "lime",
			skills: [
				{ name: "TCP/IP", layerTag: "L3/L4" },
				{ name: "Subnetting", layerTag: "CIDR" },
				{ name: "Routing & Switching basics", layerTag: "L2/L3" },
				{ name: "VLANs", layerTag: "802.1Q" },
				{ name: "DNS/DHCP", layerTag: "L7/BOOT" },
				{ name: "Linux CLI", layerTag: "SHELL" },
				{ name: "Wireshark", layerTag: "PCAP" },
				{ name: "Cisco Packet Tracer", layerTag: "LAB" },
			],
		},
		{
			id: "tools",
			label: "Tools",
			subtitle: "Containers, automation, editing & API testing",
			badge: null,
			isLearning: false,
			ringPercent: 78,
			accent: "coral",
			skills: [
				{ name: "VS Code", layerTag: "IDE" },
				{ name: "Docker", layerTag: "CONTAINERS" },
				{ name: "GitHub Actions", layerTag: "CI/CD" },
				{ name: "Postman", layerTag: "API TEST" },
			],
		},
	] satisfies SkillGroup[],

	projects: [
		{
			id: "taskflow",
			title: "TaskFlow",
			category: "Full-Stack",
			layerTag: "L7 · WebSockets",
			description: "A team task manager with real-time updates.",
			tech: ["React", "Node.js", "WebSockets"],
			github: "#",
			live: "#",
			accent: "violet",
			details: [
				"Bi-directional WebSocket channel broadcasts task state updates across active team sessions.",
				"React client manages optimistic UI updates alongside Node.js event handlers.",
				"Built to connect collaborative workflows cleanly without heavy polling overhead.",
			],
		},
		{
			id: "packetlens",
			title: "PacketLens",
			category: "Networking",
			layerTag: "L2–L4 · PCAP",
			description:
				"A small tool that parses and visualizes network packet captures.",
			tech: ["Python", "Scapy", "Flask"],
			github: "#",
			live: null,
			accent: "lime",
			details: [
				"Uses Python and Scapy to dissect captured packet headers across protocol layers.",
				"Serves parsed traffic summaries and protocol breakdowns through a lightweight Flask interface.",
				"Bridges software scripting with hands-on Wireshark and CCNA packet analysis.",
			],
		},
		{
			id: "subnetpro",
			title: "SubnetPro",
			category: "CCNA Study Tool",
			layerTag: "L3 · IPv4 / CIDR",
			description:
				"An interactive subnet calculator and practice quiz for CCNA students.",
			tech: ["JavaScript", "HTML/CSS"],
			github: "#",
			live: "#",
			accent: "lime",
			details: [
				"Computes network address, broadcast address, subnet mask, and usable host ranges from CIDR inputs.",
				"Includes an interactive practice quiz mode to drill rapid binary and subnetting math.",
				"Designed with vanilla JavaScript, HTML, and CSS for instant zero-dependency study sessions.",
			],
		},
		{
			id: "devlog",
			title: "DevLog",
			category: "Web Engineering",
			layerTag: "SSG · Markdown",
			description: "A personal blog engine built from scratch.",
			tech: ["Next.js", "Markdown"],
			github: "#",
			live: null,
			accent: "coral",
			details: [
				"Transforms local Markdown posts into clean, readable articles with zero third-party CMS lock-in.",
				"Built on Next.js to experiment with routing, static rendering, and fast content delivery.",
				"Created as a home for documenting software lessons and networking study notes publicly.",
			],
		},
	] satisfies ProjectItem[],

	journey: [
		{
			id: "roots",
			period: "2018 – 2022",
			phase: "Phase 01 · Foundations",
			title: "CS Degree & Freelance Web Roots",
			summary:
				"Studied Computer Science at Sample University, earned the freeCodeCamp Responsive Web Design Certification, and shipped landing pages and small business sites for local clients.",
			tags: ["HTML/CSS", "JavaScript", "B.Sc. CS"],
			tone: "violet",
		},
		{
			id: "craft",
			period: "2022 – 2023",
			phase: "Phase 02 · Craft & Systems",
			title: "Component Libraries & CI/CD",
			summary:
				"At PixelCraft Studio, delivered 12+ client websites, introduced a reusable component library, and set up automated CI/CD pipelines.",
			tags: ["React", "Component Systems", "CI/CD"],
			tone: "violet",
		},
		{
			id: "scale",
			period: "Jan 2024 – Present",
			phase: "Phase 03 · Production APIs",
			title: "Scale, Speed & Curiosity Beneath HTTP",
			summary:
				"At TechNova Pvt. Ltd., built REST APIs serving 10k+ users and cut page load time by 40%—sparking a deeper curiosity about how packets actually cross the wire.",
			tags: ["Node.js", "REST APIs", "Performance"],
			tone: "coral",
		},
		{
			id: "ccna",
			period: "Now → 2027",
			phase: "Phase 04 · Code + Cables",
			title: "Expanding Into Networking (CCNA Path)",
			summary:
				"Studying TCP/IP, subnetting, VLANs, and routing & switching in my spare time while building PacketLens and SubnetPro to connect software and infrastructure.",
			tags: ["CCNA Path", "Wireshark", "Packet Tracer"],
			tone: "lime",
		},
	] satisfies JourneyStep[],

	contact: {
		email: "suzu9050@gmail.com",
		heading: "Let's build something that connects.",
		subtext:
			"Open to software engineering conversations, networking study notes, and projects where code meets infrastructure.",
		directNote:
			"Whether it's software architecture, front-end craft, or exchanging CCNA study labs, feel free to reach out.",
		socials: [
			{
				id: "github",
				label: "GitHub",
				handle: "@sujanbuilds",
				href: "https://github.com/sujanbuilds",
			},
			{
				id: "linkedin",
				label: "LinkedIn",
				handle: "in/sujanbuilds",
				href: "https://linkedin.com/in/sujanbuilds",
			},
			{
				id: "twitter",
				label: "X / Twitter",
				handle: "@sujanbuilds",
				href: "https://x.com/sujanbuilds",
			},
			{
				id: "devto",
				label: "Dev.to",
				handle: "dev.to/sujanbuilds",
				href: "https://dev.to/sujanbuilds",
			},
		] satisfies SocialLink[],
	},

	footer: {
		copyrightName: "Sujan Chaudhary",
		handle: "@sujanbuilds",
		note: "Code & cables · Built in Kathmandu, Nepal.",
	},
} as const;
