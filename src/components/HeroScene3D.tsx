import { Activity, RotateCw, Send } from "lucide-react";
import { type PointerEvent, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { PacketTopology } from "#/components/PacketTopology";
import { type AccentTone, portfolioData } from "#/data/portfolio";

const NODE_COORDS_3D: Array<[number, number, number]> = [
	[-1.95, 0.95, 0.75], // 01 APP
	[0.05, 1.85, -0.45], // 02 TLS
	[1.85, 0.45, 0.85], // 03 RTR
	[-0.55, -1.45, 1.05], // 04 SW1
	[1.55, -1.35, -0.8], // 05 KTM
];

const EDGE_PAIRS: Array<[number, number]> = [
	[0, 1],
	[1, 2],
	[2, 3],
	[3, 4],
	[0, 3],
	[2, 4],
	[0, 2],
];

function toneToHex(tone: AccentTone, isDark: boolean) {
	if (tone === "lime") return isDark ? 0xb8ff3b : 0x15803d;
	if (tone === "coral") return isDark ? 0xff5a5f : 0xe11d48;
	return isDark ? 0x8b5cf6 : 0x6d28d9;
}

/**
 * Signature 3D interactive network core built with Three.js.
 * Users can drag to orbit, click protocol node pills to inspect hops,
 * and dispatch animated 3D packet bursts across the topology.
 * Automatically falls back to the 2D SVG PacketTopology if WebGL fails.
 */
export function HeroScene3D() {
	const nodes = portfolioData.topologyNodes;
	const mountRef = useRef<HTMLDivElement | null>(null);

	const [webglFailed, setWebglFailed] = useState(false);
	const [selectedIndex, setSelectedIndex] = useState(0);
	const [hopIndex, setHopIndex] = useState<number | null>(null);
	const [burstCount, setBurstCount] = useState(0);

	// Refs synced for the Three.js loop without re-creating the scene
	const selectedRef = useRef(0);
	const hopRef = useRef<number | null>(null);
	const shockwaveTriggerRef = useRef<number>(0);
	const dragRef = useRef({
		dragging: false,
		lastX: 0,
		lastY: 0,
		rotX: 0.14,
		rotY: -0.25,
		hoverX: 0,
		hoverY: 0,
	});

	useEffect(() => {
		selectedRef.current = selectedIndex;
	}, [selectedIndex]);

	useEffect(() => {
		hopRef.current = hopIndex;
		if (hopIndex !== null) {
			shockwaveTriggerRef.current = performance.now();
		}
	}, [hopIndex]);

	// Sequential hop progression for "Send Packet"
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
		}, 480);

		return () => window.clearTimeout(timer);
	}, [hopIndex]);

	useEffect(() => {
		const container = mountRef.current;
		if (!container) return;

		let renderer: THREE.WebGLRenderer | null = null;
		let frameId = 0;
		let inView = true;

		try {
			const width = container.clientWidth || 420;
			const height = container.clientHeight || 280;

			const scene = new THREE.Scene();
			const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
			camera.position.set(0, 0.1, 6.4);

			renderer = new THREE.WebGLRenderer({
				antialias: true,
				alpha: true,
				powerPreference: "high-performance",
			});
			renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
			renderer.setSize(width, height);
			renderer.setClearColor(0x000000, 0);
			container.appendChild(renderer.domElement);

			const isDark = () => document.documentElement.classList.contains("dark");
			const reducedMotion = window.matchMedia(
				"(prefers-reduced-motion: reduce)",
			).matches;

			const rig = new THREE.Group();
			scene.add(rig);

			// Central crystalline core & geodesic wireframe cage
			const coreGeo = new THREE.IcosahedronGeometry(0.74, 0);
			const coreMat = new THREE.MeshBasicMaterial({
				color: isDark() ? 0x8b5cf6 : 0x6d28d9,
				transparent: true,
				opacity: 0.24,
			});
			const coreMesh = new THREE.Mesh(coreGeo, coreMat);
			rig.add(coreMesh);

			const cageGeo = new THREE.IcosahedronGeometry(1.08, 1);
			const cageMat = new THREE.MeshBasicMaterial({
				color: isDark() ? 0xb8ff3b : 0x15803d,
				wireframe: true,
				transparent: true,
				opacity: isDark() ? 0.32 : 0.25,
			});
			const cageMesh = new THREE.Mesh(cageGeo, cageMat);
			rig.add(cageMesh);

			// Equatorial orbital ring
			const orbitGeo = new THREE.TorusGeometry(2.35, 0.015, 10, 72);
			const orbitMat = new THREE.MeshBasicMaterial({
				color: isDark() ? 0x8b5cf6 : 0x6d28d9,
				transparent: true,
				opacity: 0.3,
			});
			const orbitRing = new THREE.Mesh(orbitGeo, orbitMat);
			orbitRing.rotation.x = Math.PI * 0.38;
			rig.add(orbitRing);

			// Protocol Nodes + Halos
			const nodeGeo = new THREE.SphereGeometry(0.18, 18, 18);
			const haloGeo = new THREE.TorusGeometry(0.32, 0.022, 10, 32);
			const nodeMeshes: THREE.Mesh[] = [];
			const haloMeshes: THREE.Mesh[] = [];
			const nodeMats: THREE.MeshBasicMaterial[] = [];

			portfolioData.topologyNodes.forEach((node, idx) => {
				const coords = NODE_COORDS_3D[idx] ?? [0, 0, 0];
				const colorHex = toneToHex(node.tone, isDark());

				const mat = new THREE.MeshBasicMaterial({ color: colorHex });
				nodeMats.push(mat);

				const mesh = new THREE.Mesh(nodeGeo, mat);
				mesh.position.set(coords[0], coords[1], coords[2]);
				rig.add(mesh);
				nodeMeshes.push(mesh);

				const halo = new THREE.Mesh(
					haloGeo,
					new THREE.MeshBasicMaterial({
						color: colorHex,
						transparent: true,
						opacity: 0.55,
					}),
				);
				halo.position.copy(mesh.position);
				rig.add(halo);
				haloMeshes.push(halo);
			});

			// Curved 3D fiber-optic links & continuous traveling packet spheres
			const curves: THREE.QuadraticBezierCurve3[] = [];
			const edgeGeos: THREE.BufferGeometry[] = [];
			const edgeMats: THREE.LineBasicMaterial[] = [];
			const ambientPackets: Array<{
				mesh: THREE.Mesh;
				curve: THREE.QuadraticBezierCurve3;
				speed: number;
				offset: number;
			}> = [];
			const ambientPacketGeo = new THREE.SphereGeometry(0.065, 10, 10);
			const ambientPacketMat = new THREE.MeshBasicMaterial({
				color: isDark() ? 0xb8ff3b : 0x15803d,
			});

			EDGE_PAIRS.forEach(([aIdx, bIdx], idx) => {
				const a = NODE_COORDS_3D[aIdx] ?? [0, 0, 0];
				const b = NODE_COORDS_3D[bIdx] ?? [0, 0, 0];
				const start = new THREE.Vector3(a[0], a[1], a[2]);
				const end = new THREE.Vector3(b[0], b[1], b[2]);
				const mid = start
					.clone()
					.add(end)
					.multiplyScalar(0.5)
					.add(new THREE.Vector3(0, 0.38, 0.35));

				const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
				curves.push(curve);

				const pts = curve.getPoints(28);
				const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
				const lineMat = new THREE.LineBasicMaterial({
					color: isDark() ? 0x8b5cf6 : 0x6d28d9,
					transparent: true,
					opacity: 0.45,
				});
				edgeGeos.push(lineGeo);
				edgeMats.push(lineMat);
				rig.add(new THREE.Line(lineGeo, lineMat));

				const packet = new THREE.Mesh(ambientPacketGeo, ambientPacketMat);
				rig.add(packet);
				ambientPackets.push({
					mesh: packet,
					curve,
					speed: 0.22 + (idx % 3) * 0.08,
					offset: idx * 0.19,
				});
			});

			// Burst tracer sphere + expanding shockwave ring for "Send Packet"
			const burstGeo = new THREE.SphereGeometry(0.13, 14, 14);
			const burstMat = new THREE.MeshBasicMaterial({
				color: isDark() ? 0xb8ff3b : 0xe11d48,
			});
			const burstMesh = new THREE.Mesh(burstGeo, burstMat);
			burstMesh.visible = false;
			rig.add(burstMesh);

			const shockGeo = new THREE.TorusGeometry(0.36, 0.025, 10, 32);
			const shockMat = new THREE.MeshBasicMaterial({
				color: isDark() ? 0xb8ff3b : 0xe11d48,
				transparent: true,
				opacity: 0,
			});
			const shockMesh = new THREE.Mesh(shockGeo, shockMat);
			rig.add(shockMesh);

			// Live theme sync
			const syncTheme = () => {
				const dark = isDark();
				coreMat.color.setHex(dark ? 0x8b5cf6 : 0x6d28d9);
				cageMat.color.setHex(dark ? 0xb8ff3b : 0x15803d);
				orbitMat.color.setHex(dark ? 0x8b5cf6 : 0x6d28d9);
				ambientPacketMat.color.setHex(dark ? 0xb8ff3b : 0x15803d);
				burstMat.color.setHex(dark ? 0xb8ff3b : 0xe11d48);
				shockMat.color.setHex(dark ? 0xb8ff3b : 0xe11d48);

				portfolioData.topologyNodes.forEach((node, idx) => {
					const hex = toneToHex(node.tone, dark);
					nodeMats[idx]?.color.setHex(hex);
					const haloMat = haloMeshes[idx]?.material;
					if (haloMat instanceof THREE.MeshBasicMaterial) {
						haloMat.color.setHex(hex);
					}
				});
			};

			const themeObserver = new MutationObserver(syncTheme);
			themeObserver.observe(document.documentElement, {
				attributes: true,
				attributeFilter: ["class"],
			});

			const resizeObserver = new ResizeObserver((entries) => {
				for (const entry of entries) {
					const nextW = entry.contentRect.width;
					const nextH = entry.contentRect.height;
					if (nextW > 0 && nextH > 0 && renderer) {
						camera.aspect = nextW / nextH;
						camera.updateProjectionMatrix();
						renderer.setSize(nextW, nextH);
					}
				}
			});
			resizeObserver.observe(container);

			const viewObserver = new IntersectionObserver(
				(entries) => {
					inView = entries[0]?.isIntersecting ?? true;
				},
				{ threshold: 0.05 },
			);
			viewObserver.observe(container);

			const clock = new THREE.Clock();

			const animate = () => {
				if (inView) {
					const t = clock.getElapsedTime();
					const activeIdx = selectedRef.current;
					const activeHop = hopRef.current;

					coreMesh.rotation.y = t * 0.35;
					coreMesh.rotation.x = t * 0.2;
					cageMesh.rotation.y = -t * 0.22;
					orbitRing.rotation.z = t * 0.18;

					// Smoothly track pointer drag/hover + gentle auto-drift
					const drag = dragRef.current;
					if (!drag.dragging && !reducedMotion) {
						drag.rotY += 0.0024;
					}
					const targetRotX = drag.rotX + drag.hoverY * 0.25;
					const targetRotY = drag.rotY + drag.hoverX * 0.32;
					rig.rotation.x += (targetRotX - rig.rotation.x) * 0.08;
					rig.rotation.y += (targetRotY - rig.rotation.y) * 0.08;

					// Highlight selected node halo
					nodeMeshes.forEach((mesh, idx) => {
						const isActive = idx === activeIdx;
						const targetScale = isActive ? 1.38 : 1;
						mesh.scale.lerp(
							new THREE.Vector3(targetScale, targetScale, targetScale),
							0.12,
						);

						const halo = haloMeshes[idx];
						if (halo) {
							halo.lookAt(camera.position);
							const pulse = isActive ? 1.25 + Math.sin(t * 4.5) * 0.16 : 0.92;
							halo.scale.set(pulse, pulse, pulse);
							if (halo.material instanceof THREE.MeshBasicMaterial) {
								halo.material.opacity = isActive ? 0.95 : 0.35;
							}
						}
					});

					// Ambient continuous packets
					if (!reducedMotion) {
						for (const p of ambientPackets) {
							const progress = (t * p.speed + p.offset) % 1;
							p.curve.getPoint(progress, p.mesh.position);
						}
					}

					// Edge emphasis when connected to selected node
					EDGE_PAIRS.forEach(([aIdx, bIdx], idx) => {
						const mat = edgeMats[idx];
						if (!mat) return;
						const connected = aIdx === activeIdx || bIdx === activeIdx;
						mat.opacity = connected ? 0.9 : 0.28;
					});

					// Burst tracer & shockwave ring during "Send Packet"
					if (activeHop !== null) {
						burstMesh.visible = true;
						const targetNode = nodeMeshes[activeHop];
						if (targetNode) {
							burstMesh.position.lerp(targetNode.position, 0.28);
							shockMesh.position.copy(targetNode.position);
							shockMesh.lookAt(camera.position);
							const age =
								(performance.now() - shockwaveTriggerRef.current) / 480;
							const clamped = Math.min(Math.max(age, 0), 1);
							const ringScale = 1 + clamped * 1.9;
							shockMesh.scale.set(ringScale, ringScale, ringScale);
							shockMat.opacity = (1 - clamped) * 0.85;
						}
					} else {
						burstMesh.visible = false;
						shockMat.opacity = 0;
					}

					renderer?.render(scene, camera);
				}

				if (!reducedMotion) {
					frameId = window.requestAnimationFrame(animate);
				}
			};

			animate();

			return () => {
				window.cancelAnimationFrame(frameId);
				resizeObserver.disconnect();
				viewObserver.disconnect();
				themeObserver.disconnect();
				coreGeo.dispose();
				coreMat.dispose();
				cageGeo.dispose();
				cageMat.dispose();
				orbitGeo.dispose();
				orbitMat.dispose();
				nodeGeo.dispose();
				haloGeo.dispose();
				for (const m of nodeMats) m.dispose();
				for (const h of haloMeshes) {
					if (h.material instanceof THREE.Material) h.material.dispose();
				}
				for (const g of edgeGeos) g.dispose();
				for (const m of edgeMats) m.dispose();
				ambientPacketGeo.dispose();
				ambientPacketMat.dispose();
				burstGeo.dispose();
				burstMat.dispose();
				shockGeo.dispose();
				shockMat.dispose();
				if (renderer) {
					renderer.dispose();
					if (renderer.domElement.parentNode === container) {
						container.removeChild(renderer.domElement);
					}
				}
			};
		} catch {
			setWebglFailed(true);
			return undefined;
		}
	}, []);

	if (webglFailed) {
		return <PacketTopology />;
	}

	const activeNode = nodes[selectedIndex] ?? nodes[0];

	const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
		dragRef.current.dragging = true;
		dragRef.current.lastX = event.clientX;
		dragRef.current.lastY = event.clientY;
	};

	const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
		const rect = event.currentTarget.getBoundingClientRect();
		if (rect.width > 0 && rect.height > 0) {
			dragRef.current.hoverX = (event.clientX - rect.left) / rect.width - 0.5;
			dragRef.current.hoverY = (event.clientY - rect.top) / rect.height - 0.5;
		}
		if (dragRef.current.dragging) {
			const dx = event.clientX - dragRef.current.lastX;
			const dy = event.clientY - dragRef.current.lastY;
			dragRef.current.rotY += dx * 0.01;
			dragRef.current.rotX += dy * 0.01;
			dragRef.current.lastX = event.clientX;
			dragRef.current.lastY = event.clientY;
		}
	};

	const handlePointerUp = () => {
		dragRef.current.dragging = false;
	};

	const handleSendPacket = () => {
		setBurstCount((c) => c + 1);
		setSelectedIndex(0);
		setHopIndex(0);
	};

	const handleSelectNode = (index: number) => {
		setHopIndex(null);
		setSelectedIndex(index);
		dragRef.current.rotY += 0.35;
	};

	return (
		<div className="signal-card relative overflow-hidden rounded-3xl p-4 sm:p-6">
			{/* Header status bar */}
			<div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-soft)] pb-3">
				<div className="flex items-center gap-2">
					<Activity
						className="h-4 w-4 text-[var(--lime-accent)]"
						aria-hidden="true"
					/>
					<span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--ink)]">
						{"3D Packet Core // Code → Wire"}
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

			{/* 3D WebGL Viewport */}
			<div className="relative rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2">
				<div
					ref={mountRef}
					onPointerDown={handlePointerDown}
					onPointerMove={handlePointerMove}
					onPointerUp={handlePointerUp}
					onPointerLeave={handlePointerUp}
					role="img"
					aria-label="Interactive 3D network core showing five protocol nodes connected by curved packet streams. Drag to rotate."
					className="h-64 w-full cursor-grab touch-none active:cursor-grabbing sm:h-72"
				/>

				<div className="pointer-events-none absolute right-4 top-4 inline-flex items-center gap-1 rounded-full border border-[var(--border-soft)] bg-[var(--bg-elevated)]/80 px-2.5 py-1 font-mono-tech text-[10px] font-semibold text-[var(--ink-muted)] backdrop-blur-sm">
					<RotateCw className="h-3 w-3" aria-hidden="true" />
					Drag 3D
				</div>

				{/* Accessible node selector pills */}
				<fieldset
					className="mt-2 flex flex-wrap gap-1.5 border-0 px-1 pb-1"
					aria-label="Inspect 3D network topology nodes"
				>
					{nodes.map((node, index) => {
						const isSelected = index === selectedIndex;
						return (
							<button
								key={node.id}
								type="button"
								onClick={() => handleSelectNode(index)}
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

			{/* Live Packet Inspector Readout */}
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
