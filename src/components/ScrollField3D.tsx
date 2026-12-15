import { useEffect, useRef } from "react";
import type * as ThreeTypes from "three";
import { useIsCompactViewport } from "#/hooks/useMobileDevice";

const PARTICLE_COUNT = 180;
const POLYHEDRA_COUNT = 8;

/**
 * Full-viewport ambient Three.js 3D tunnel behind the portfolio (desktop only).
 * Automatically skipped on mobile/tablet and coarse-pointer touch devices to
 * keep scrolling 60/120fps on mid-range mobile GPUs.
 */
export function ScrollField3D() {
	const isCompact = useIsCompactViewport();
	const containerRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		if (isCompact) return undefined;

		const container = containerRef.current;
		if (!container) return undefined;

		let disposed = false;
		let cleanupScene: (() => void) | undefined;

		const init = async () => {
			let renderer: ThreeTypes.WebGLRenderer | null = null;
			let animationFrameId = 0;

			try {
				const THREE = await import("three");
				if (disposed) return;

				const scene = new THREE.Scene();
				const camera = new THREE.PerspectiveCamera(
					58,
					window.innerWidth / Math.max(window.innerHeight, 1),
					0.1,
					120,
				);
				camera.position.set(0, 0, 14);

				renderer = new THREE.WebGLRenderer({
					antialias: false,
					alpha: true,
					powerPreference: "high-performance",
				});
				renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
				renderer.setSize(window.innerWidth, window.innerHeight);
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
					window.cancelAnimationFrame(animationFrameId);
				};
				renderer.domElement.addEventListener("webglcontextlost", onContextLost);

				const positions = new Float32Array(PARTICLE_COUNT * 3);
				const colors = new Float32Array(PARTICLE_COUNT * 3);
				const violet = new THREE.Color(isDark() ? 0x8b5cf6 : 0x6d28d9);
				const coral = new THREE.Color(isDark() ? 0xff5a5f : 0xe11d48);
				const lime = new THREE.Color(isDark() ? 0xb8ff3b : 0x15803d);
				const tempColor = new THREE.Color();

				for (let i = 0; i < PARTICLE_COUNT; i++) {
					const i3 = i * 3;
					const angle = (i * 2.39996) % (Math.PI * 2);
					const radius = 4 + ((i * 17) % 14);
					positions[i3] = Math.cos(angle) * radius;
					positions[i3 + 1] = Math.sin(angle) * (radius * 0.65);
					positions[i3 + 2] = 10 - (i / PARTICLE_COUNT) * 62;

					const t = i / PARTICLE_COUNT;
					if (t < 0.5) {
						tempColor.copy(violet).lerp(coral, t * 2);
					} else {
						tempColor.copy(coral).lerp(lime, (t - 0.5) * 2);
					}
					colors[i3] = tempColor.r;
					colors[i3 + 1] = tempColor.g;
					colors[i3 + 2] = tempColor.b;
				}

				const particleGeo = new THREE.BufferGeometry();
				particleGeo.setAttribute(
					"position",
					new THREE.BufferAttribute(positions, 3),
				);
				particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

				const particleMat = new THREE.PointsMaterial({
					size: 0.16,
					vertexColors: true,
					transparent: true,
					opacity: isDark() ? 0.65 : 0.42,
				});
				const points = new THREE.Points(particleGeo, particleMat);
				scene.add(points);

				const linePositions: number[] = [];
				for (let i = 0; i < PARTICLE_COUNT - 2; i += 3) {
					const a = i * 3;
					const b = (i + 1) * 3;
					linePositions.push(
						positions[a] ?? 0,
						positions[a + 1] ?? 0,
						positions[a + 2] ?? 0,
						positions[b] ?? 0,
						positions[b + 1] ?? 0,
						positions[b + 2] ?? 0,
					);
				}
				const lineGeo = new THREE.BufferGeometry();
				lineGeo.setAttribute(
					"position",
					new THREE.Float32BufferAttribute(linePositions, 3),
				);
				const lineMat = new THREE.LineBasicMaterial({
					color: isDark() ? 0x8b5cf6 : 0x6d28d9,
					transparent: true,
					opacity: isDark() ? 0.16 : 0.12,
				});
				const constellationLines = new THREE.LineSegments(lineGeo, lineMat);
				scene.add(constellationLines);

				const polyhedra: ThreeTypes.Mesh[] = [];
				const polyGeos = [
					new THREE.IcosahedronGeometry(1.15, 0),
					new THREE.OctahedronGeometry(1.05, 0),
				];
				const polyMats = [
					new THREE.MeshBasicMaterial({
						color: isDark() ? 0x8b5cf6 : 0x6d28d9,
						wireframe: true,
						transparent: true,
						opacity: isDark() ? 0.24 : 0.16,
					}),
					new THREE.MeshBasicMaterial({
						color: isDark() ? 0xb8ff3b : 0x15803d,
						wireframe: true,
						transparent: true,
						opacity: isDark() ? 0.22 : 0.14,
					}),
					new THREE.MeshBasicMaterial({
						color: isDark() ? 0xff5a5f : 0xe11d48,
						wireframe: true,
						transparent: true,
						opacity: isDark() ? 0.2 : 0.14,
					}),
				];

				for (let i = 0; i < POLYHEDRA_COUNT; i++) {
					const mesh = new THREE.Mesh(
						polyGeos[i % polyGeos.length],
						polyMats[i % polyMats.length],
					);
					const side = i % 2 === 0 ? 1 : -1;
					mesh.position.set(
						side * (6.2 + (i % 3) * 2.2),
						((i % 3) - 1) * 3.4,
						4 - i * 6.5,
					);
					mesh.rotation.set(i * 0.6, i * 0.9, 0);
					scene.add(mesh);
					polyhedra.push(mesh);
				}

				// Cache scroll height outside RAF to avoid forced layout reads per frame
				let cachedMaxScroll = Math.max(
					document.documentElement.scrollHeight - window.innerHeight,
					1,
				);

				const clock = new THREE.Clock();
				let smoothScroll = 0;
				let pointerX = 0;
				let pointerY = 0;

				const renderOnce = () => {
					if (reducedMotion) {
						camera.position.set(0, 0, 14);
						camera.lookAt(0, 0, -2);
						renderer?.render(scene, camera);
						return;
					}

					const targetScroll = window.scrollY / cachedMaxScroll;
					smoothScroll += (targetScroll - smoothScroll) * 0.08;

					const elapsed = clock.getElapsedTime();

					camera.position.z = 14 - smoothScroll * 38;
					camera.position.x += (pointerX * 1.15 - camera.position.x) * 0.04;
					camera.position.y += (-pointerY * 0.8 - camera.position.y) * 0.04;
					camera.lookAt(0, 0, camera.position.z - 16);

					points.rotation.z = smoothScroll * 0.45 + elapsed * 0.02;
					constellationLines.rotation.z = points.rotation.z;

					for (let i = 0; i < polyhedra.length; i++) {
						const mesh = polyhedra[i];
						if (!mesh) continue;
						mesh.rotation.x += 0.0025 + (i % 3) * 0.0008;
						mesh.rotation.y += 0.0035;
					}

					renderer?.render(scene, camera);
				};

				const renderLoop = () => {
					renderOnce();
					if (!reducedMotion) {
						animationFrameId = window.requestAnimationFrame(renderLoop);
					}
				};

				const updateThemePalette = () => {
					const dark = isDark();
					particleMat.opacity = dark ? 0.65 : 0.42;
					lineMat.color.setHex(dark ? 0x8b5cf6 : 0x6d28d9);
					lineMat.opacity = dark ? 0.16 : 0.12;
					polyMats[0]?.color.setHex(dark ? 0x8b5cf6 : 0x6d28d9);
					polyMats[1]?.color.setHex(dark ? 0xb8ff3b : 0x15803d);
					polyMats[2]?.color.setHex(dark ? 0xff5a5f : 0xe11d48);
					for (const mat of polyMats) {
						mat.opacity = dark ? 0.22 : 0.14;
					}
					if (reducedMotion) {
						renderOnce();
					}
				};

				const themeObserver = new MutationObserver(updateThemePalette);
				themeObserver.observe(document.documentElement, {
					attributes: true,
					attributeFilter: ["class"],
				});

				const onPointerMove = (event: PointerEvent) => {
					pointerX = (event.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
					pointerY =
						(event.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
				};
				window.addEventListener("pointermove", onPointerMove, {
					passive: true,
				});

				const onResize = () => {
					cachedMaxScroll = Math.max(
						document.documentElement.scrollHeight - window.innerHeight,
						1,
					);
					if (!renderer) return;
					camera.aspect = window.innerWidth / Math.max(window.innerHeight, 1);
					camera.updateProjectionMatrix();
					renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
					renderer.setSize(window.innerWidth, window.innerHeight);
					if (reducedMotion) {
						renderOnce();
					}
				};
				window.addEventListener("resize", onResize);

				const onMotionChange = () => {
					reducedMotion = motionQuery.matches;
					window.cancelAnimationFrame(animationFrameId);
					renderLoop();
				};

				if (typeof motionQuery.addEventListener === "function") {
					motionQuery.addEventListener("change", onMotionChange);
				} else {
					motionQuery.addListener(onMotionChange);
				}

				renderLoop();

				cleanupScene = () => {
					window.cancelAnimationFrame(animationFrameId);
					if (typeof motionQuery.removeEventListener === "function") {
						motionQuery.removeEventListener("change", onMotionChange);
					} else {
						motionQuery.removeListener(onMotionChange);
					}
					renderer?.domElement.removeEventListener(
						"webglcontextlost",
						onContextLost,
					);
					window.removeEventListener("pointermove", onPointerMove);
					window.removeEventListener("resize", onResize);
					themeObserver.disconnect();
					particleGeo.dispose();
					particleMat.dispose();
					lineGeo.dispose();
					lineMat.dispose();
					for (const geo of polyGeos) geo.dispose();
					for (const mat of polyMats) mat.dispose();
					if (renderer) {
						renderer.dispose();
						if (renderer.domElement.parentNode === container) {
							container.removeChild(renderer.domElement);
						}
					}
				};
			} catch {
				// Leave silent fallback background on WebGL error
			}
		};

		void init();

		return () => {
			disposed = true;
			cleanupScene?.();
		};
	}, [isCompact]);

	if (isCompact) return null;

	return (
		<div
			ref={containerRef}
			aria-hidden="true"
			className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
		/>
	);
}
