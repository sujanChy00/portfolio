import { Activity, RotateCw, Send } from "lucide-react";
import { type PointerEvent, useEffect, useRef, useState } from "react";
import type * as ThreeTypes from "three";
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

const SPARK_COUNT = 90;

function toneToHex(tone: AccentTone, isDark: boolean) {
	if (tone === "lime") return isDark ? 0xb8ff3b : 0x15803d;
	if (tone === "coral") return isDark ? 0xff5a5f : 0xe11d48;
	return isDark ? 0x8b5cf6 : 0x6d28d9;
}

/**
 * Signature 3D interactive network core built with Three.js.
 * Features illuminated MeshStandardMaterial geometry, orbital starlight
 * micro-sparks, pointer drag-to-orbit, node inspection, and animated
 * 3D packet bursts with shockwave rings.
 * Falls back cleanly to 2D SVG PacketTopology if WebGL is unavailable.
 */
export function HeroScene3D() {
	const nodes = portfolioData.topologyNodes;
	const mountRef = useRef<HTMLDivElement | null>(null);

	const [webglFailed, setWebglFailed] = useState(false);
	const [selectedIndex, setSelectedIndex] = useState(0);
	const [hopIndex, setHopIndex] = useState<number | null>(null);
	const [burstCount, setBurstCount] = useState(0);

	const selectedRef = useRef(0);
	const hopRef = useRef<number | null>(null);
	const shockwaveTriggerRef = useRef<number>(0);
	const renderOnceRef = useRef<(() => void) | null>(null);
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
		renderOnceRef.current?.();
	}, [selectedIndex]);

	useEffect(() => {
		hopRef.current = hopIndex;
		if (hopIndex !== null) {
			shockwaveTriggerRef.current = performance.now();
		}
		renderOnceRef.current?.();
	}, [hopIndex]);

	useEffect(() => {
		if (hopIndex === null) return;

		const timer = window.setTimeout(() => {
			if (hopIndex < portfolioData.topologyNodes.length - 1) {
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

		let disposed = false;
		let cleanupScene: (() => void) | undefined;

		const init = async () => {
			let renderer: ThreeTypes.WebGLRenderer | null = null;
			let frameId = 0;
			let inView = true;
			let isScrolling = false;
			let scrollResumeTimer = 0;

			try {
				const THREE = await import("three");
				if (disposed) return;

				const width = container.clientWidth || 420;
				const height = container.clientHeight || 300;
				const isTouchOrSmall =
					window.innerWidth < 768 ||
					window.matchMedia("(pointer: coarse)").matches;

				const scene = new THREE.Scene();
				const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
				camera.position.set(0, 0.1, 6.2);

				renderer = new THREE.WebGLRenderer({
					antialias: !isTouchOrSmall,
					alpha: true,
					powerPreference: "high-performance",
				});
				renderer.setPixelRatio(
					Math.min(window.devicePixelRatio, isTouchOrSmall ? 1.25 : 2),
				);
				renderer.setSize(width, height, false);
				renderer.domElement.style.display = "block";
				renderer.domElement.style.width = "100%";
				renderer.domElement.style.height = "100%";
				renderer.domElement.style.maxWidth = "100%";
				renderer.setClearColor(0x000000, 0);
				container.appendChild(renderer.domElement);

				const isDark = () =>
					document.documentElement.classList.contains("dark");
				const motionQuery = window.matchMedia(
					"(prefers-reduced-motion: reduce)",
				);
				let reducedMotion = motionQuery.matches;

				const onContextLost = (event: Event) => {
					event.preventDefault();
					window.cancelAnimationFrame(frameId);
					setWebglFailed(true);
				};
				renderer.domElement.addEventListener("webglcontextlost", onContextLost);

				// 3D Lighting Rig
				const ambientLight = new THREE.AmbientLight(
					0xffffff,
					isDark() ? 0.9 : 1.15,
				);
				scene.add(ambientLight);

				const violetLight = new THREE.PointLight(0x8b5cf6, 22, 18);
				violetLight.position.set(-4, 3.5, 4);
				scene.add(violetLight);

				const limeLight = new THREE.PointLight(0xb8ff3b, 18, 18);
				limeLight.position.set(4, -2.5, 3.5);
				scene.add(limeLight);

				const coralLight = new THREE.PointLight(0xff5a5f, 12, 16);
				coralLight.position.set(0, -4, -3);
				scene.add(coralLight);

				const rig = new THREE.Group();
				scene.add(rig);

				// Illuminated Central Core + Geodesic Wireframe Cage
				const coreGeo = new THREE.IcosahedronGeometry(0.76, 0);
				const coreMat = new THREE.MeshStandardMaterial({
					color: isDark() ? 0x8b5cf6 : 0x6d28d9,
					emissive: isDark() ? 0x5b21b6 : 0x4c1d95,
					emissiveIntensity: 0.45,
					metalness: 0.35,
					roughness: 0.2,
					transparent: true,
					opacity: 0.82,
				});
				const coreMesh = new THREE.Mesh(coreGeo, coreMat);
				rig.add(coreMesh);

				const cageGeo = new THREE.IcosahedronGeometry(1.12, 1);
				const cageMat = new THREE.MeshBasicMaterial({
					color: isDark() ? 0xb8ff3b : 0x15803d,
					wireframe: true,
					transparent: true,
					opacity: isDark() ? 0.36 : 0.28,
				});
				const cageMesh = new THREE.Mesh(cageGeo, cageMat);
				rig.add(cageMesh);

				// Equatorial orbital ring
				const orbitGeo = new THREE.TorusGeometry(2.42, 0.016, 12, 80);
				const orbitMat = new THREE.MeshBasicMaterial({
					color: isDark() ? 0x8b5cf6 : 0x6d28d9,
					transparent: true,
					opacity: 0.34,
				});
				const orbitRing = new THREE.Mesh(orbitGeo, orbitMat);
				orbitRing.rotation.x = Math.PI * 0.38;
				rig.add(orbitRing);

				// Orbital starlight micro-sparks around the core
				const sparkPositions = new Float32Array(SPARK_COUNT * 3);
				for (let i = 0; i < SPARK_COUNT; i++) {
					const i3 = i * 3;
					const theta = (i * 2.39996) % (Math.PI * 2);
					const r = 2.0 + ((i * 7) % 12) * 0.11;
					sparkPositions[i3] = Math.cos(theta) * r;
					sparkPositions[i3 + 1] = (((i % 9) - 4) / 4) * 1.1;
					sparkPositions[i3 + 2] = Math.sin(theta) * r;
				}
				const sparkGeo = new THREE.BufferGeometry();
				sparkGeo.setAttribute(
					"position",
					new THREE.BufferAttribute(sparkPositions, 3),
				);
				const sparkMat = new THREE.PointsMaterial({
					color: isDark() ? 0xb8ff3b : 0x6d28d9,
					size: 0.055,
					transparent: true,
					opacity: 0.65,
				});
				const sparkRing = new THREE.Points(sparkGeo, sparkMat);
				rig.add(sparkRing);

				// Illuminated Protocol Nodes + Halos
				const nodeGeo = new THREE.OctahedronGeometry(0.21, 1);
				const haloGeo = new THREE.TorusGeometry(0.34, 0.022, 10, 32);
				const nodeMeshes: ThreeTypes.Mesh[] = [];
				const haloMeshes: ThreeTypes.Mesh[] = [];
				const nodeMats: ThreeTypes.MeshStandardMaterial[] = [];

				portfolioData.topologyNodes.forEach((node, idx) => {
					const coords = NODE_COORDS_3D[idx] ?? [0, 0, 0];
					const colorHex = toneToHex(node.tone, isDark());

					const mat = new THREE.MeshStandardMaterial({
						color: colorHex,
						emissive: colorHex,
						emissiveIntensity: 0.35,
						metalness: 0.35,
						roughness: 0.22,
					});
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
				const edgeGeos: ThreeTypes.BufferGeometry[] = [];
				const edgeMats: ThreeTypes.LineBasicMaterial[] = [];
				const ambientPackets: Array<{
					mesh: ThreeTypes.Mesh;
					curve: ThreeTypes.QuadraticBezierCurve3;
					speed: number;
					offset: number;
				}> = [];
				const ambientPacketGeo = new THREE.SphereGeometry(0.068, 10, 10);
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
						.add(new THREE.Vector3(0, 0.4, 0.38));

					const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
					const pts = curve.getPoints(30);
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
				const burstGeo = new THREE.SphereGeometry(0.14, 14, 14);
				const burstMat = new THREE.MeshBasicMaterial({
					color: isDark() ? 0xb8ff3b : 0xe11d48,
				});
				const burstMesh = new THREE.Mesh(burstGeo, burstMat);
				burstMesh.visible = false;
				rig.add(burstMesh);

				const shockGeo = new THREE.TorusGeometry(0.38, 0.025, 10, 32);
				const shockMat = new THREE.MeshBasicMaterial({
					color: isDark() ? 0xb8ff3b : 0xe11d48,
					transparent: true,
					opacity: 0,
				});
				const shockMesh = new THREE.Mesh(shockGeo, shockMat);
				rig.add(shockMesh);

				const syncTheme = () => {
					const dark = isDark();
					ambientLight.intensity = dark ? 0.9 : 1.15;
					coreMat.color.setHex(dark ? 0x8b5cf6 : 0x6d28d9);
					coreMat.emissive.setHex(dark ? 0x5b21b6 : 0x4c1d95);
					cageMat.color.setHex(dark ? 0xb8ff3b : 0x15803d);
					orbitMat.color.setHex(dark ? 0x8b5cf6 : 0x6d28d9);
					sparkMat.color.setHex(dark ? 0xb8ff3b : 0x6d28d9);
					ambientPacketMat.color.setHex(dark ? 0xb8ff3b : 0x15803d);
					burstMat.color.setHex(dark ? 0xb8ff3b : 0xe11d48);
					shockMat.color.setHex(dark ? 0xb8ff3b : 0xe11d48);

					portfolioData.topologyNodes.forEach((node, idx) => {
						const hex = toneToHex(node.tone, dark);
						const mat = nodeMats[idx];
						if (mat) {
							mat.color.setHex(hex);
							mat.emissive.setHex(hex);
						}
						const haloMat = haloMeshes[idx]?.material;
						if (haloMat instanceof THREE.MeshBasicMaterial) {
							haloMat.color.setHex(hex);
						}
					});
					if (reducedMotion) {
						renderOnceRef.current?.();
					}
				};

				const themeObserver = new MutationObserver(syncTheme);
				themeObserver.observe(document.documentElement, {
					attributes: true,
					attributeFilter: ["class"],
				});

				let resizeObserver: ResizeObserver | null = null;
				if (typeof ResizeObserver !== "undefined") {
					resizeObserver = new ResizeObserver((entries) => {
						for (const entry of entries) {
							const nextW = entry.contentRect.width;
							const nextH = entry.contentRect.height;
							if (nextW > 0 && nextH > 0 && renderer) {
								camera.aspect = nextW / nextH;
								camera.updateProjectionMatrix();
								renderer.setSize(nextW, nextH, false);
								if (reducedMotion) {
									renderOnceRef.current?.();
								}
							}
						}
					});
					resizeObserver.observe(container);
				}

				let viewObserver: IntersectionObserver | null = null;
				if (typeof IntersectionObserver !== "undefined") {
					viewObserver = new IntersectionObserver(
						(entries) => {
							inView = entries[0]?.isIntersecting ?? true;
						},
						{ threshold: 0.05 },
					);
					viewObserver.observe(container);
				}

				const clock = new THREE.Clock();
				const targetScaleVec = new THREE.Vector3();

				const onScroll = () => {
					if (!isTouchOrSmall) return;
					isScrolling = true;
					window.clearTimeout(scrollResumeTimer);
					scrollResumeTimer = window.setTimeout(() => {
						isScrolling = false;
					}, 140);
				};
				if (isTouchOrSmall) {
					window.addEventListener("scroll", onScroll, { passive: true });
				}

				const renderFrame = () => {
					if (inView && !isScrolling) {
						const t = clock.getElapsedTime();
						const activeIdx = selectedRef.current;
						const activeHop = hopRef.current;

						if (!reducedMotion) {
							coreMesh.rotation.y = t * 0.35;
							coreMesh.rotation.x = t * 0.2;
							cageMesh.rotation.y = -t * 0.22;
							orbitRing.rotation.z = t * 0.18;
							sparkRing.rotation.y = t * 0.12;
						}

						const drag = dragRef.current;
						if (!drag.dragging && !reducedMotion) {
							drag.rotY += 0.0024;
						}
						const targetRotX = drag.rotX + drag.hoverY * 0.25;
						const targetRotY = drag.rotY + drag.hoverX * 0.32;
						if (reducedMotion) {
							rig.rotation.x = drag.rotX;
							rig.rotation.y = drag.rotY;
						} else {
							rig.rotation.x += (targetRotX - rig.rotation.x) * 0.08;
							rig.rotation.y += (targetRotY - rig.rotation.y) * 0.08;
						}

						nodeMeshes.forEach((mesh, idx) => {
							const isActive = idx === activeIdx;
							const targetScale = isActive ? 1.38 : 1;
							if (reducedMotion) {
								mesh.scale.set(targetScale, targetScale, targetScale);
							} else {
								targetScaleVec.set(targetScale, targetScale, targetScale);
								mesh.scale.lerp(targetScaleVec, 0.12);
								mesh.rotation.y = t * 0.6 + idx;
							}

							const halo = haloMeshes[idx];
							if (halo) {
								halo.lookAt(camera.position);
								const pulse = isActive
									? reducedMotion
										? 1.28
										: 1.28 + Math.sin(t * 4.5) * 0.16
									: 0.92;
								halo.scale.set(pulse, pulse, pulse);
								if (halo.material instanceof THREE.MeshBasicMaterial) {
									halo.material.opacity = isActive ? 0.95 : 0.35;
								}
							}
						});

						if (!reducedMotion) {
							for (const p of ambientPackets) {
								const progress = (t * p.speed + p.offset) % 1;
								p.curve.getPoint(progress, p.mesh.position);
							}
						}

						EDGE_PAIRS.forEach(([aIdx, bIdx], idx) => {
							const mat = edgeMats[idx];
							if (!mat) return;
							const connected = aIdx === activeIdx || bIdx === activeIdx;
							mat.opacity = connected ? 0.9 : 0.28;
						});

						if (activeHop !== null) {
							burstMesh.visible = true;
							const targetNode = nodeMeshes[activeHop];
							if (targetNode) {
								if (reducedMotion) {
									burstMesh.position.copy(targetNode.position);
									shockMat.opacity = 0;
								} else {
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
							}
						} else {
							burstMesh.visible = false;
							shockMat.opacity = 0;
						}

						renderer?.render(scene, camera);
					}
				};

				renderOnceRef.current = renderFrame;

				const animate = () => {
					renderFrame();
					if (!reducedMotion) {
						frameId = window.requestAnimationFrame(animate);
					}
				};

				const onMotionChange = () => {
					reducedMotion = motionQuery.matches;
					window.cancelAnimationFrame(frameId);
					animate();
				};

				if (typeof motionQuery.addEventListener === "function") {
					motionQuery.addEventListener("change", onMotionChange);
				} else {
					motionQuery.addListener(onMotionChange);
				}

				animate();

				cleanupScene = () => {
					renderOnceRef.current = null;
					window.cancelAnimationFrame(frameId);
					window.clearTimeout(scrollResumeTimer);
					if (isTouchOrSmall) {
						window.removeEventListener("scroll", onScroll);
					}
					if (typeof motionQuery.removeEventListener === "function") {
						motionQuery.removeEventListener("change", onMotionChange);
					} else {
						motionQuery.removeListener(onMotionChange);
					}
					renderer?.domElement.removeEventListener(
						"webglcontextlost",
						onContextLost,
					);
					resizeObserver?.disconnect();
					viewObserver?.disconnect();
					themeObserver.disconnect();
					coreGeo.dispose();
					coreMat.dispose();
					cageGeo.dispose();
					cageMat.dispose();
					orbitGeo.dispose();
					orbitMat.dispose();
					sparkGeo.dispose();
					sparkMat.dispose();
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
				if (!disposed) {
					setWebglFailed(true);
				}
			}
		};

		void init();

		return () => {
			disposed = true;
			cleanupScene?.();
		};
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
			renderOnceRef.current?.();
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
		<div className="relative min-w-0 max-w-full">
			{/* Open architectural 3D stage with registration corner brackets */}
			<div className="corner-brackets relative min-w-0 overflow-hidden rounded-3xl p-2 sm:p-3">
				<div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-1">
					<div className="flex min-w-0 items-center gap-2">
						<Activity
							className="h-4 w-4 shrink-0 text-[var(--lime-accent)]"
							aria-hidden="true"
						/>
						<span className="truncate font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--ink)] sm:text-xs">
							{"3D Packet Core // Code → Wire"}
						</span>
					</div>
					<button
						type="button"
						onClick={handleSendPacket}
						className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--lime)] px-3 py-1 font-mono-tech text-xs font-bold text-[#090B12] transition-transform hover:-translate-y-0.5 active:translate-y-0 sm:px-3.5"
					>
						<Send className="h-3 w-3" aria-hidden="true" />
						{hopIndex !== null
							? `Hop ${hopIndex + 1}/${nodes.length}...`
							: "Send Packet"}
					</button>
				</div>

				<div className="relative w-full overflow-hidden">
					<div
						ref={mountRef}
						onPointerDown={handlePointerDown}
						onPointerMove={handlePointerMove}
						onPointerUp={handlePointerUp}
						onPointerLeave={handlePointerUp}
						role="img"
						aria-label="Interactive 3D network core showing five protocol nodes connected by curved packet streams. Drag to rotate."
						className="h-56 w-full cursor-grab touch-pan-y active:cursor-grabbing sm:h-80"
					/>

					<div className="pointer-events-none absolute right-2 top-2 inline-flex items-center gap-1 rounded-full border border-[var(--border-soft)] bg-[var(--bg-elevated)]/95 px-2.5 py-1 font-mono-tech text-[10px] font-semibold text-[var(--ink-muted)]">
						<RotateCw className="h-3 w-3" aria-hidden="true" />
						Drag 3D
					</div>
				</div>

				{/* Accessible node selector pills */}
				<fieldset
					className="mt-1 flex w-full min-w-0 flex-wrap justify-center gap-1.5 border-0 p-0"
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
								className={`rounded-lg px-2 py-1 font-mono-tech text-[11px] font-semibold transition-colors sm:px-2.5 ${
									isSelected
										? "bg-[var(--violet)] text-white shadow-sm"
										: "border border-[var(--border-soft)] bg-[var(--bg-elevated)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
								}`}
							>
								0{index + 1} {node.shortLabel}
							</button>
						);
					})}
				</fieldset>
			</div>

			{/* Floating Packet Inspector dock */}
			<div
				className="signal-card mt-3 min-w-0 rounded-2xl p-3.5 font-mono-tech text-xs sm:p-4"
				aria-live="polite"
			>
				<div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
					<span className="min-w-0 break-words font-semibold text-[var(--ink)]">
						NODE: {activeNode.label} ({activeNode.layer})
					</span>
					<span className="shrink-0 rounded bg-[var(--violet-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--violet-ink)]">
						{activeNode.protocol}
					</span>
				</div>
				<div className="flex flex-wrap gap-x-4 gap-y-1 break-all text-[11px] text-[var(--ink-muted)]">
					<span>SRC: {activeNode.source}</span>
					<span>DST: {activeNode.destination}</span>
					{burstCount > 0 ? (
						<span className="text-[var(--lime-accent)]">
							TRACE #{burstCount}: {hopIndex !== null ? "IN FLIGHT" : "200 OK"}
						</span>
					) : null}
				</div>
				<p className="mt-2 break-words font-sans text-xs leading-relaxed text-[var(--ink-muted)]">
					{activeNode.note}
				</p>
			</div>
		</div>
	);
}
