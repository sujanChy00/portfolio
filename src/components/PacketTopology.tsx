import { Activity, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { type AccentTone, portfolioData } from "#/data/portfolio";

const LINKS: Array<[number, number]> = [
	[0, 1],
	[1, 2],
	[2, 3],
	[3, 4],
	[0, 3],
	[2, 4],
];

function getToneColor(tone: AccentTone) {
	switch (tone) {
		case "lime":
			return "var(--lime)";
		case "coral":
			return "var(--coral)";
		default:
			return "var(--violet)";
	}
}

/**
 * Interactive network topology widget demonstrating the journey from
 * application code down through DNS, routing, switching, and delivery.
 */
export function PacketTopology() {
	const nodes = portfolioData.topologyNodes;
	const [selectedIndex, setSelectedIndex] = useState(0);
	const [hopIndex, setHopIndex] = useState<number | null>(null);
	const [burstCount, setBurstCount] = useState(0);

	const activeNode = nodes[selectedIndex] ?? nodes[0];

	useEffect(() => {
		if (hopIndex === null) return;

		const timer = window.setTimeout(() => {
			if (hopIndex < nodes.length - 1) {
				const next = hopIndex + 1;
				setHopIndex(next);
				setSelectedIndex(next);
			} else {
				setHopIndex(null);
			}
		}, 420);

		return () => window.clearTimeout(timer);
	}, [hopIndex]);

	const handleSendPacket = () => {
		setBurstCount((c) => c + 1);
		setSelectedIndex(0);
		setHopIndex(0);
	};

	return (
		<div className="signal-card relative min-w-0 overflow-hidden rounded-3xl p-4 sm:p-6">
			{/* Header status bar */}
			<div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-soft)] pb-3">
				<div className="flex items-center gap-2">
					<Activity
						className="h-4 w-4 text-[var(--lime-accent)]"
						aria-hidden="true"
					/>
					<span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--ink)]">
						{"Packet Trace // Code → Wire"}
					</span>
				</div>
				<button
					type="button"
					onClick={handleSendPacket}
					className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--lime)] px-3 py-1 font-mono-tech text-xs font-bold text-[#090B12] transition-transform hover:-translate-y-0.5 active:translate-y-0"
				>
					<Send className="h-3 w-3" aria-hidden="true" />
					{hopIndex !== null
						? `Hop ${hopIndex + 1}/${nodes.length}...`
						: "Send Packet"}
				</button>
			</div>

			{/* SVG Topology Canvas */}
			<div className="relative rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2">
				<svg
					viewBox="0 0 430 270"
					className="h-auto w-full"
					role="img"
					aria-label="Interactive network topology diagram connecting Code and API through DNS, Core Router, L2 Switch, and Client Node"
				>
					<defs>
						<linearGradient id="route-grad" x1="0%" y1="0%" x2="100%" y2="100%">
							<stop offset="0%" stopColor="var(--violet)" />
							<stop offset="55%" stopColor="var(--lime)" />
							<stop offset="100%" stopColor="var(--coral)" />
						</linearGradient>
					</defs>

					{/* Subtle coordinate rings */}
					<circle
						cx="215"
						cy="135"
						r="112"
						fill="none"
						stroke="var(--border-soft)"
						strokeDasharray="4 6"
					/>
					<circle
						cx="215"
						cy="135"
						r="64"
						fill="none"
						stroke="var(--border-soft)"
						strokeDasharray="2 5"
					/>

					{/* Edges between nodes */}
					{LINKS.map(([fromIdx, toIdx]) => {
						const from = nodes[fromIdx];
						const to = nodes[toIdx];
						if (!from || !to) return null;
						const isActiveEdge =
							selectedIndex === fromIdx || selectedIndex === toIdx;

						return (
							<g key={`${from.id}-${to.id}`}>
								<line
									x1={from.x}
									y1={from.y}
									x2={to.x}
									y2={to.y}
									stroke={
										isActiveEdge ? "url(#route-grad)" : "var(--border-soft)"
									}
									strokeWidth={isActiveEdge ? 2.5 : 1.5}
									strokeOpacity={isActiveEdge ? 0.95 : 0.7}
								/>
								<line
									x1={from.x}
									y1={from.y}
									x2={to.x}
									y2={to.y}
									stroke="var(--lime)"
									strokeWidth={2}
									strokeDasharray="6 18"
									strokeLinecap="round"
									className="animate-packet-dash"
									strokeOpacity={isActiveEdge ? 0.95 : 0.4}
								/>
							</g>
						);
					})}

					{/* Interactive SVG nodes */}
					{nodes.map((node, index) => {
						const isSelected = index === selectedIndex;
						const toneColor = getToneColor(node.tone);

						return (
							<g key={node.id}>
								{isSelected ? (
									<circle
										cx={node.x}
										cy={node.y}
										r="26"
										fill={toneColor}
										fillOpacity="0.2"
										className="animate-node-pulse"
										style={{ transformOrigin: `${node.x}px ${node.y}px` }}
									/>
								) : null}

								<circle
									cx={node.x}
									cy={node.y}
									r={isSelected ? 22 : 18}
									fill="var(--bg-elevated)"
									stroke={isSelected ? toneColor : "var(--border-strong)"}
									strokeWidth={isSelected ? 3 : 2}
								/>
								<text
									x={node.x}
									y={node.y + 4}
									textAnchor="middle"
									fill="var(--ink)"
									fontSize="10"
									fontWeight="700"
									style={{ fontFamily: "var(--font-mono)" }}
								>
									{node.shortLabel}
								</text>
								<text
									x={node.x}
									y={node.y + 34}
									textAnchor="middle"
									fill="var(--ink-muted)"
									fontSize="10"
									fontWeight="600"
									style={{ fontFamily: "var(--font-sans)" }}
								>
									{node.label}
								</text>
							</g>
						);
					})}
				</svg>

				{/* Accessible hop selector pills */}
				<fieldset
					className="mt-2 flex w-full min-w-0 flex-wrap gap-1.5 border-0 px-1 pb-1"
					aria-label="Inspect network topology nodes"
				>
					{nodes.map((node, index) => {
						const isSelected = index === selectedIndex;
						return (
							<button
								key={node.id}
								type="button"
								onClick={() => {
									setHopIndex(null);
									setSelectedIndex(index);
								}}
								aria-pressed={isSelected}
								className={`rounded-lg px-2.5 py-1 font-mono-tech text-[11px] font-semibold transition-colors ${
									isSelected
										? "bg-[var(--violet)] text-white"
										: "border border-[var(--border-soft)] bg-[var(--bg-elevated)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
								}`}
							>
								0{index + 1} {node.shortLabel}
							</button>
						);
					})}
				</fieldset>
			</div>

			{/* Packet Inspector Readout */}
			<div
				className="mt-3 rounded-2xl border border-[var(--border-soft)] bg-[var(--bg)] p-3.5 font-mono-tech text-xs"
				aria-live="polite"
			>
				<div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
					<span className="font-semibold text-[var(--ink)]">
						NODE: {activeNode.label} ({activeNode.layer})
					</span>
					<span className="rounded bg-[var(--violet-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--violet-ink)]">
						{activeNode.protocol}
					</span>
				</div>
				<div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[var(--ink-muted)]">
					<span>SRC: {activeNode.source}</span>
					<span>DST: {activeNode.destination}</span>
					{burstCount > 0 ? (
						<span className="text-[var(--lime-accent)]">
							TRACE #{burstCount}: {hopIndex !== null ? "IN FLIGHT" : "200 OK"}
						</span>
					) : null}
				</div>
				<p className="mt-2 font-sans text-xs leading-relaxed text-[var(--ink-muted)]">
					{activeNode.note}
				</p>
			</div>
		</div>
	);
}
