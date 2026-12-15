import { useEffect, useRef } from "react";
import * as THREE from "three";

export type SkillLayerFilter = "all" | "development" | "networking" | "tools";

interface SkillCube3DProps {
	activeFilter: SkillLayerFilter;
}

const LAYER_CONFIG: Array<{
	key: Exclude<SkillLayerFilter, "all">;
	baseY: number;
	darkColor: number;
	lightColor: number;
}> = [
	{ key: "development", baseY: 1.0, darkColor: 0x8b5cf6, lightColor: 0x6d28d9 },
	{ key: "tools", baseY: 0, darkColor: 0xff5a5f, lightColor: 0xe11d48 },
	{ key: "networking", baseY: -1.0, darkColor: 0xb8ff3b, lightColor: 0x15803d },
];

/**
 * Interactive 3D stacked OSI/Stack sculpture embedded in the Skills section.
 * Features illuminated translucent slabs and staggered rising 3D packet cubes
 * reacting dynamically to the active skill track filter.
 */
export function SkillCube3D({ activeFilter }: SkillCube3DProps) {
	const containerRef = useRef<HTMLDivElement | null>(null);
	const filterRef = useRef<SkillLayerFilter>(activeFilter);

	useEffect(() => {
		filterRef.current = activeFilter;
	}, [activeFilter]);

	useEffect(() => {
		const container = containerRef.current;
		if (!container) return;

		let renderer: THREE.WebGLRenderer | null = null;
		let frameId = 0;
		let inView = true;

		try {
			const width = container.clientWidth || 280;
			const height = container.clientHeight || 220;

			const scene = new THREE.Scene();
			const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 40);
			camera.position.set(3.4, 2.3, 4.4);
			camera.lookAt(0, 0, 0);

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

			// Dual-tone 3D lighting
			const ambient = new THREE.AmbientLight(0xffffff, isDark() ? 0.95 : 1.15);
			scene.add(ambient);

			const topLight = new THREE.PointLight(0x8b5cf6, 14, 14);
			topLight.position.set(2, 3.5, 3);
			scene.add(topLight);

			const bottomLight = new THREE.PointLight(0xb8ff3b, 14, 14);
			bottomLight.position.set(-2, -3.5, 3);
			scene.add(bottomLight);

			const stackGroup = new THREE.Group();
			scene.add(stackGroup);

			const slabGeo = new THREE.BoxGeometry(2.1, 0.24, 2.1);
			const edgeGeo = new THREE.EdgesGeometry(slabGeo);

			const slabs = LAYER_CONFIG.map((cfg) => {
				const hex = isDark() ? cfg.darkColor : cfg.lightColor;
				const fillMat = new THREE.MeshStandardMaterial({
					color: hex,
					emissive: hex,
					emissiveIntensity: 0.25,
					metalness: 0.25,
					roughness: 0.25,
					transparent: true,
					opacity: 0.26,
				});
				const edgeMat = new THREE.LineBasicMaterial({
					color: hex,
					transparent: true,
					opacity: 0.9,
				});

				const group = new THREE.Group();
				group.position.y = cfg.baseY;
				group.add(new THREE.Mesh(slabGeo, fillMat));
				group.add(new THREE.LineSegments(edgeGeo, edgeMat));
				stackGroup.add(group);

				return { cfg, group, fillMat, edgeMat };
			});

			// Vertical signal pillar connecting all 3 layers
			const pillarGeo = new THREE.CylinderGeometry(0.03, 0.03, 2.6, 12);
			const pillarMat = new THREE.MeshBasicMaterial({
				color: isDark() ? 0xb8ff3b : 0x6d28d9,
				transparent: true,
				opacity: 0.45,
			});
			const pillar = new THREE.Mesh(pillarGeo, pillarMat);
			stackGroup.add(pillar);

			// 3 tiny staggered rising 3D packet cubes
			const cubeGeo = new THREE.BoxGeometry(0.11, 0.11, 0.11);
			const cubeMat = new THREE.MeshBasicMaterial({
				color: isDark() ? 0xb8ff3b : 0x15803d,
			});
			const packetCubes = [
				{ mesh: new THREE.Mesh(cubeGeo, cubeMat), x: 0, z: 0, phase: 0 },
				{ mesh: new THREE.Mesh(cubeGeo, cubeMat), x: 0.55, z: -0.45, phase: 2.1 },
				{ mesh: new THREE.Mesh(cubeGeo, cubeMat), x: -0.55, z: 0.45, phase: 4.2 },
			];
			for (const item of packetCubes) {
				item.mesh.position.set(item.x, 0, item.z);
				stackGroup.add(item.mesh);
			}

			const syncTheme = () => {
				const dark = isDark();
				ambient.intensity = dark ? 0.95 : 1.15;
				for (const s of slabs) {
					const hex = dark ? s.cfg.darkColor : s.cfg.lightColor;
					s.fillMat.color.setHex(hex);
					s.fillMat.emissive.setHex(hex);
					s.edgeMat.color.setHex(hex);
				}
				pillarMat.color.setHex(dark ? 0xb8ff3b : 0x6d28d9);
				cubeMat.color.setHex(dark ? 0xb8ff3b : 0x15803d);
			};

			const themeObserver = new MutationObserver(syncTheme);
			themeObserver.observe(document.documentElement, {
				attributes: true,
				attributeFilter: ["class"],
			});

			const resizeObserver = new ResizeObserver((entries) => {
				for (const entry of entries) {
					const w = entry.contentRect.width;
					const h = entry.contentRect.height;
					if (w > 0 && h > 0 && renderer) {
						camera.aspect = w / h;
						camera.updateProjectionMatrix();
						renderer.setSize(w, h);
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

			let hoverX = 0;
			let hoverY = 0;
			const onPointerMove = (event: globalThis.PointerEvent) => {
				const rect = container.getBoundingClientRect();
				if (rect.width > 0 && rect.height > 0) {
					hoverX = (event.clientX - rect.left) / rect.width - 0.5;
					hoverY = (event.clientY - rect.top) / rect.height - 0.5;
				}
			};
			container.addEventListener("pointermove", onPointerMove);

			const clock = new THREE.Clock();

			const animate = () => {
				if (inView) {
					const t = clock.getElapsedTime();
					const currentFilter = filterRef.current;

					if (!reducedMotion) {
						stackGroup.rotation.y = t * 0.38 + hoverX * 0.6;
						stackGroup.rotation.x = hoverY * 0.25;
						for (const item of packetCubes) {
							item.mesh.position.y = Math.sin(t * 2.1 + item.phase) * 1.15;
							item.mesh.rotation.y = t * 1.4;
							item.mesh.rotation.x = t * 0.9;
						}
					}

					for (const s of slabs) {
						const isSelected =
							currentFilter === "all" || currentFilter === s.cfg.key;
						const isFocused = currentFilter === s.cfg.key;

						const targetScale = isFocused ? 1.16 : isSelected ? 1 : 0.84;
						s.group.scale.lerp(
							new THREE.Vector3(targetScale, 1, targetScale),
							0.12,
						);
						const targetY = isFocused ? s.cfg.baseY * 1.25 : s.cfg.baseY;
						s.group.position.y += (targetY - s.group.position.y) * 0.12;

						s.fillMat.opacity +=
							((isFocused ? 0.42 : isSelected ? 0.26 : 0.08) -
								s.fillMat.opacity) *
							0.12;
						s.edgeMat.opacity +=
							((isSelected ? 0.95 : 0.28) - s.edgeMat.opacity) * 0.12;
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
				container.removeEventListener("pointermove", onPointerMove);
				resizeObserver.disconnect();
				viewObserver.disconnect();
				themeObserver.disconnect();
				slabGeo.dispose();
				edgeGeo.dispose();
				pillarGeo.dispose();
				pillarMat.dispose();
				cubeGeo.dispose();
				cubeMat.dispose();
				for (const s of slabs) {
					s.fillMat.dispose();
					s.edgeMat.dispose();
				}
				if (renderer) {
					renderer.dispose();
					if (renderer.domElement.parentNode === container) {
						container.removeChild(renderer.domElement);
					}
				}
			};
		} catch {
			return undefined;
		}
	}, []);

	return (
		<div
			ref={containerRef}
			role="img"
			aria-label="3D layered stack sculpture representing Development, Tools, and Networking layers"
			className="h-52 w-full sm:h-56"
		/>
	);
}
