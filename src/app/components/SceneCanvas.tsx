'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const PALETTE = {
	coffeeBean: 0x2e1e20,
	parchment: 0xf3e9d6,
	agedPaper: 0xe3d2b4,
	ink: 0x1d1613,
	leather: 0x644128,
	darkTimber: 0x3b261c,
	cinnamon: 0xc5694b,
	teal: 0x7ea78e,
	moonlight: 0x9fc2ad,
	gold: 0xc79a3f,
	royalGold: 0xfad264,
	sage: 0xb9be9a,
	amberGlow: 0xffb85c,
};

interface OrbitArtifact {
	mesh: THREE.Group;
	radiusX: number;
	radiusZ: number;
	speed: number;
	tiltY: number;
	phase: number;
	bobAmount: number;
	targetScale: number;
	spinSpeedY: number;
	spinSpeedX: number;
}

interface LanternNode {
	pivot: THREE.Group;
	flame: THREE.Mesh;
	light?: THREE.PointLight;
	phase: number;
}

export default function SceneCanvas() {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;

		const prefersReducedMotion = window.matchMedia(
			'(prefers-reduced-motion: reduce)',
		).matches;

		const width = window.innerWidth;
		const height = window.innerHeight;

		const scene = new THREE.Scene();
		scene.fog = new THREE.FogExp2(PALETTE.coffeeBean, 0.048);

		const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
		camera.position.set(0, 0.35, 9.4);

		const renderer = new THREE.WebGLRenderer({
			canvas,
			antialias: true,
			alpha: true,
			powerPreference: 'high-performance',
		});
		renderer.setSize(width, height);
		renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
		renderer.setClearColor(0x000000, 0);
		renderer.toneMapping = THREE.ACESFilmicToneMapping;
		renderer.toneMappingExposure = 1.08;

		// --- Track textures for complete cleanup ---
		const createdTextures: THREE.Texture[] = [];
		const trackTexture = <T extends THREE.Texture>(tex: T): T => {
			createdTextures.push(tex);
			return tex;
		};

		// --- Atelier Lighting ---
		scene.add(new THREE.HemisphereLight(0xffe7c0, PALETTE.coffeeBean, 0.65));

		const keyLight = new THREE.DirectionalLight(0xffdca8, 1.05);
		keyLight.position.set(4, 6, 5);
		scene.add(keyLight);

		const moonRimLight = new THREE.DirectionalLight(PALETTE.teal, 0.72);
		moonRimLight.position.set(-4.5, 3, -4.5);
		scene.add(moonRimLight);

		const coreLight = new THREE.PointLight(PALETTE.royalGold, 2.7, 11, 1.8);
		coreLight.position.set(0, 0.15, -0.2);
		scene.add(coreLight);

		// --- Procedural Textures ---
		function drawSigilTexture(seed: number, variant: 'floor' | 'inner' | 'halo') {
			const size = 1024;
			const c = document.createElement('canvas');
			c.width = size;
			c.height = size;
			const ctx = c.getContext('2d')!;
			const cx = size / 2;
			const cy = size / 2;

			let s = seed;
			const rand = () => {
				s = (s * 9301 + 49297) % 233280;
				return s / 233280;
			};

			const strokeGold =
				variant === 'halo'
					? 'rgba(250, 210, 100, 0.92)'
					: 'rgba(199, 154, 63, 0.95)';
			const strokeTeal = 'rgba(126, 167, 142, 0.78)';

			ctx.strokeStyle = strokeGold;
			ctx.fillStyle = strokeGold;
			ctx.shadowColor = 'rgba(250, 210, 100, 0.75)';
			ctx.shadowBlur = 12;

			// Concentric ruled rings
			const rings =
				variant === 'floor'
					? [
							{ r: 0.47, w: 3.5 },
							{ r: 0.445, w: 1.5 },
							{ r: 0.39, w: 3 },
							{ r: 0.31, w: 1.6 },
							{ r: 0.22, w: 2.2 },
							{ r: 0.11, w: 1.4 },
						]
					: [
							{ r: 0.46, w: 3 },
							{ r: 0.41, w: 1.6 },
							{ r: 0.29, w: 2.2 },
							{ r: 0.16, w: 1.5 },
						];

			rings.forEach(({ r, w }) => {
				ctx.lineWidth = w;
				ctx.beginPath();
				ctx.arc(cx, cy, size * r, 0, Math.PI * 2);
				ctx.stroke();
			});

			// Fine degree divisions
			const tickCount = 72;
			for (let i = 0; i < tickCount; i++) {
				const a = (i / tickCount) * Math.PI * 2;
				const isMajor = i % 6 === 0;
				const isMid = i % 3 === 0;
				const inner = size * (isMajor ? 0.39 : isMid ? 0.41 : 0.425);
				const outer = size * 0.445;
				ctx.lineWidth = isMajor ? 2.5 : isMid ? 1.6 : 1;
				ctx.beginPath();
				ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
				ctx.lineTo(cx + Math.cos(a) * outer, cy + Math.sin(a) * outer);
				ctx.stroke();
			}

			// Interlocking star polygons (Witch Hat Atelier double-polygon motif)
			const drawStarPolygon = (
				sides: number,
				step: number,
				radiusFactor: number,
				angleOffset: number,
				lineWidth: number,
				color?: string,
			) => {
				const ringR = size * radiusFactor;
				const pts: [number, number][] = [];
				for (let i = 0; i < sides; i++) {
					const a = (i / sides) * Math.PI * 2 + angleOffset;
					pts.push([cx + Math.cos(a) * ringR, cy + Math.sin(a) * ringR]);
				}
				ctx.save();
				if (color) ctx.strokeStyle = color;
				ctx.lineWidth = lineWidth;
				ctx.beginPath();
				if (step === 1) {
					pts.forEach((p, idx) =>
						idx === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]),
					);
				} else {
					for (let i = 0; i < sides; i++) {
						const p = pts[(i * step) % sides];
						if (i === 0) ctx.moveTo(p[0], p[1]);
						else ctx.lineTo(p[0], p[1]);
					}
				}
				ctx.closePath();
				ctx.stroke();
				ctx.restore();
			};

			if (variant === 'floor') {
				drawStarPolygon(8, 3, 0.39, -Math.PI / 2, 2);
				drawStarPolygon(4, 1, 0.31, -Math.PI / 4, 1.8, strokeTeal);
				drawStarPolygon(4, 1, 0.31, 0, 1.8, strokeTeal);
			} else if (variant === 'inner') {
				drawStarPolygon(6, 2, 0.41, 0, 2.2);
				drawStarPolygon(6, 2, 0.41, Math.PI / 6, 1.8, strokeTeal);
			} else {
				drawStarPolygon(5, 2, 0.41, -Math.PI / 2, 2.2);
				drawStarPolygon(3, 1, 0.29, -Math.PI / 2, 1.6, strokeTeal);
				drawStarPolygon(3, 1, 0.29, Math.PI / 2, 1.6, strokeTeal);
			}

			// Moon phases at 4 cardinal points
			for (let i = 0; i < 4; i++) {
				const a = (i / 4) * Math.PI * 2 - Math.PI / 2;
				const r = size * 0.35;
				const mx = cx + Math.cos(a) * r;
				const my = cy + Math.sin(a) * r;
				ctx.save();
				ctx.translate(mx, my);
				ctx.rotate(a + Math.PI / 2);
				ctx.lineWidth = 2;
				ctx.beginPath();
				ctx.arc(0, 0, 18, 0, Math.PI * 2);
				ctx.stroke();
				// Crescent cutout stroke
				ctx.beginPath();
				ctx.arc(6, -2, 14, -Math.PI * 0.7, Math.PI * 0.7);
				ctx.stroke();
				ctx.restore();
			}

			// Calligraphic alchemical glyphs around outer channel
			const glyphCount = 12;
			for (let i = 0; i < glyphCount; i++) {
				const a = (i / glyphCount) * Math.PI * 2 + Math.PI / 12;
				const r = size * 0.265;
				ctx.save();
				ctx.translate(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
				ctx.rotate(a + Math.PI / 2);
				ctx.lineWidth = 2.2;
				const kind = Math.floor(rand() * 4);
				if (kind === 0) {
					// Quill nib glyph
					ctx.beginPath();
					ctx.moveTo(0, -14);
					ctx.lineTo(10, 4);
					ctx.lineTo(0, 14);
					ctx.lineTo(-10, 4);
					ctx.closePath();
					ctx.moveTo(0, -14);
					ctx.lineTo(0, 3);
					ctx.stroke();
				} else if (kind === 1) {
					// Astral eye / sun sigil
					ctx.beginPath();
					ctx.arc(0, 0, 9, 0, Math.PI * 2);
					ctx.moveTo(-14, 0);
					ctx.lineTo(14, 0);
					ctx.moveTo(0, -14);
					ctx.lineTo(0, 14);
					ctx.stroke();
				} else if (kind === 2) {
					// Chalice / alembic mark
					ctx.beginPath();
					ctx.arc(0, -4, 8, 0, Math.PI);
					ctx.moveTo(0, 4);
					ctx.lineTo(0, 13);
					ctx.moveTo(-7, 13);
					ctx.lineTo(7, 13);
					ctx.stroke();
				} else {
					// Diamond rune
					ctx.beginPath();
					ctx.moveTo(0, -12);
					ctx.lineTo(9, 0);
					ctx.lineTo(0, 12);
					ctx.lineTo(-9, 0);
					ctx.closePath();
					ctx.stroke();
				}
				ctx.restore();
			}

			// Stippled inner arc dots
			for (let i = 0; i < 36; i++) {
				const a = (i / 36) * Math.PI * 2;
				const r = size * 0.165;
				ctx.beginPath();
				ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 2.2, 0, Math.PI * 2);
				ctx.fill();
			}

			const tex = trackTexture(new THREE.CanvasTexture(c));
			tex.anisotropy = 4;
			return tex;
		}

		function drawGrimoirePageTexture() {
			const size = 512;
			const c = document.createElement('canvas');
			c.width = size;
			c.height = size;
			const ctx = c.getContext('2d')!;

			ctx.fillStyle = '#eee0c2';
			ctx.fillRect(0, 0, size, size);

			// Aged parchment margin border
			ctx.strokeStyle = 'rgba(100, 65, 40, 0.5)';
			ctx.lineWidth = 4;
			ctx.strokeRect(24, 24, size - 48, size - 48);

			// Gold sigil circle on page
			ctx.strokeStyle = '#9b6d22';
			ctx.lineWidth = 3;
			ctx.beginPath();
			ctx.arc(size / 2, size * 0.38, 92, 0, Math.PI * 2);
			ctx.stroke();
			ctx.beginPath();
			ctx.arc(size / 2, size * 0.38, 66, 0, Math.PI * 2);
			ctx.stroke();

			// Inscribed triangle + cross inside page circle
			ctx.beginPath();
			for (let i = 0; i < 3; i++) {
				const a = (i / 3) * Math.PI * 2 - Math.PI / 2;
				const px = size / 2 + Math.cos(a) * 90;
				const py = size * 0.38 + Math.sin(a) * 90;
				if (i === 0) ctx.moveTo(px, py);
				else ctx.lineTo(px, py);
			}
			ctx.closePath();
			ctx.stroke();

			// Simulated ink script lines below sigil
			ctx.strokeStyle = 'rgba(46, 33, 24, 0.72)';
			ctx.lineWidth = 3;
			for (let row = 0; row < 7; row++) {
				const y = size * 0.63 + row * 24;
				const len = row === 6 ? 180 : 320;
				ctx.beginPath();
				ctx.moveTo(80, y);
				ctx.lineTo(80 + len, y);
				ctx.stroke();
			}

			const tex = trackTexture(new THREE.CanvasTexture(c));
			tex.colorSpace = THREE.SRGBColorSpace;
			return tex;
		}

		function drawWindowGlassTexture() {
			const c = document.createElement('canvas');
			c.width = 512;
			c.height = 512;
			const ctx = c.getContext('2d')!;
			const grad = ctx.createRadialGradient(256, 220, 20, 256, 256, 260);
			grad.addColorStop(0, 'rgba(159, 194, 173, 0.55)');
			grad.addColorStop(0.55, 'rgba(113, 148, 131, 0.28)');
			grad.addColorStop(1, 'rgba(46, 30, 32, 0.08)');
			ctx.fillStyle = grad;
			ctx.fillRect(0, 0, 512, 512);

			// Faint starfield specks through window
			ctx.fillStyle = 'rgba(255, 241, 203, 0.75)';
			let s = 42;
			for (let i = 0; i < 45; i++) {
				s = (s * 9301 + 49297) % 233280;
				const x = (s / 233280) * 512;
				s = (s * 9301 + 49297) % 233280;
				const y = (s / 233280) * 512;
				ctx.beginPath();
				ctx.arc(x, y, (i % 3) + 0.8, 0, Math.PI * 2);
				ctx.fill();
			}

			const tex = trackTexture(new THREE.CanvasTexture(c));
			tex.colorSpace = THREE.SRGBColorSpace;
			return tex;
		}

		// --- Shared Atelier Materials ---
		const brassMat = new THREE.MeshStandardMaterial({
			color: PALETTE.gold,
			roughness: 0.32,
			metalness: 0.78,
		});
		const darkTimberMat = new THREE.MeshStandardMaterial({
			color: PALETTE.darkTimber,
			roughness: 0.86,
			metalness: 0.06,
		});
		const leatherMat = new THREE.MeshStandardMaterial({
			color: PALETTE.leather,
			roughness: 0.78,
			metalness: 0.08,
		});
		const parchmentMat = new THREE.MeshStandardMaterial({
			color: PALETTE.agedPaper,
			roughness: 0.85,
		});
		const inkMat = new THREE.MeshStandardMaterial({
			color: PALETTE.ink,
			roughness: 0.5,
			metalness: 0.2,
		});
		const terracottaMat = new THREE.MeshStandardMaterial({
			color: PALETTE.cinnamon,
			roughness: 0.72,
			metalness: 0.05,
		});

		function makeSigilRing({
			radius,
			y,
			rotationX,
			opacity,
			seed,
			variant,
		}: {
			radius: number;
			y: number;
			rotationX: number;
			opacity: number;
			seed: number;
			variant: 'floor' | 'inner' | 'halo';
		}) {
			const texture = drawSigilTexture(seed, variant);
			const material = new THREE.MeshBasicMaterial({
				map: texture,
				transparent: true,
				opacity,
				blending: THREE.AdditiveBlending,
				depthWrite: false,
				side: THREE.DoubleSide,
			});
			const mesh = new THREE.Mesh(
				new THREE.PlaneGeometry(radius * 2, radius * 2),
				material,
			);
			mesh.rotation.x = rotationX;
			mesh.position.y = y;
			return mesh;
		}

		// --- Master Rig (shifts gently with scroll) ---
		const rig = new THREE.Group();
		scene.add(rig);

		// 1. Grounded Atelier Floor Dais & Layered Drafting Circle
		const floorDais = new THREE.Mesh(
			new THREE.CylinderGeometry(7.2, 7.4, 0.18, 48),
			new THREE.MeshStandardMaterial({
				color: 0x26191a,
				roughness: 0.92,
				metalness: 0.05,
			}),
		);
		floorDais.position.y = -2.35;
		rig.add(floorDais);

		const floorBrassTrim = new THREE.Mesh(
			new THREE.TorusGeometry(4.65, 0.032, 8, 72),
			brassMat,
		);
		floorBrassTrim.rotation.x = Math.PI / 2;
		floorBrassTrim.position.y = -2.24;
		rig.add(floorBrassTrim);

		const floorSigil = makeSigilRing({
			radius: 4.6,
			y: -2.23,
			rotationX: -Math.PI / 2,
			opacity: 0.42,
			seed: 17,
			variant: 'floor',
		});
		rig.add(floorSigil);

		const floorSigilSmall = makeSigilRing({
			radius: 2.55,
			y: -2.2,
			rotationX: -Math.PI / 2,
			opacity: 0.5,
			seed: 53,
			variant: 'inner',
		});
		rig.add(floorSigilSmall);

		// Cardinal brass floor studs
		for (let i = 0; i < 8; i++) {
			const a = (i / 8) * Math.PI * 2;
			const stud = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), brassMat);
			stud.position.set(Math.cos(a) * 4.65, -2.22, Math.sin(a) * 4.65);
			rig.add(stud);
		}

		// 2. Arched Atelier Skylight Window (rear centerpiece backdrop)
		const windowGroup = new THREE.Group();
		windowGroup.position.set(0, 0.55, -5.6);
		rig.add(windowGroup);

		const windowGlass = new THREE.Mesh(
			new THREE.CircleGeometry(2.55, 48),
			new THREE.MeshBasicMaterial({
				map: drawWindowGlassTexture(),
				transparent: true,
				opacity: 0.85,
				depthWrite: false,
			}),
		);
		windowGroup.add(windowGlass);

		const outerWindowArch = new THREE.Mesh(
			new THREE.TorusGeometry(2.55, 0.11, 10, 56),
			darkTimberMat,
		);
		windowGroup.add(outerWindowArch);

		const innerWindowBrassRing = new THREE.Mesh(
			new THREE.TorusGeometry(1.75, 0.035, 8, 48),
			brassMat,
		);
		innerWindowBrassRing.position.z = 0.03;
		windowGroup.add(innerWindowBrassRing);

		// 8 radial astronomical mullions in the rose window
		for (let i = 0; i < 8; i++) {
			const spoke = new THREE.Mesh(
				new THREE.CylinderGeometry(0.022, 0.022, 5.05, 6),
				darkTimberMat,
			);
			spoke.rotation.z = (i / 8) * Math.PI;
			spoke.position.z = 0.02;
			windowGroup.add(spoke);
		}

		// Flanking stone/timber arch columns
		[-2.62, 2.62].forEach((xPos) => {
			const pillar = new THREE.Mesh(
				new THREE.BoxGeometry(0.28, 5.2, 0.32),
				darkTimberMat,
			);
			pillar.position.set(xPos, -1.6, 0);
			windowGroup.add(pillar);
		});

		// Vertical Halo Drafting Circle in front of window
		const haloSigil = makeSigilRing({
			radius: 2.75,
			y: 0.25,
			rotationX: 0,
			opacity: 0.42,
			seed: 89,
			variant: 'halo',
		});
		haloSigil.position.z = -1.75;
		rig.add(haloSigil);

		// 3. Flanking Atelier Bookshelves & Apothecary Alcoves
		function makeBookshelf(seed: number) {
			const shelf = new THREE.Group();
			let s = seed;
			const rand = () => {
				s = (s * 9301 + 49297) % 233280;
				return s / 233280;
			};

			const shelfW = 2.6;
			const shelfH = 4.6;
			const shelfD = 0.62;

			// Backboard & side stiles
			const back = new THREE.Mesh(
				new THREE.BoxGeometry(shelfW, shelfH, 0.08),
				new THREE.MeshStandardMaterial({ color: 0x241715, roughness: 0.95 }),
			);
			back.position.z = -shelfD / 2;
			shelf.add(back);

			[-shelfW / 2 + 0.07, shelfW / 2 - 0.07].forEach((x) => {
				const stile = new THREE.Mesh(
					new THREE.BoxGeometry(0.14, shelfH, shelfD),
					darkTimberMat,
				);
				stile.position.x = x;
				shelf.add(stile);
			});

			// Crown cornice
			const cornice = new THREE.Mesh(
				new THREE.BoxGeometry(shelfW + 0.22, 0.16, shelfD + 0.12),
				darkTimberMat,
			);
			cornice.position.y = shelfH / 2 + 0.04;
			shelf.add(cornice);

			const spineMaterials = [
				leatherMat,
				terracottaMat,
				new THREE.MeshStandardMaterial({ color: 0x4b6456, roughness: 0.78 }),
				new THREE.MeshStandardMaterial({ color: 0x3b2a22, roughness: 0.82 }),
			];

			const plankHeights = [-1.75, -0.65, 0.45, 1.55];
			plankHeights.forEach((y, levelIdx) => {
				const plank = new THREE.Mesh(
					new THREE.BoxGeometry(shelfW - 0.12, 0.1, shelfD),
					darkTimberMat,
				);
				plank.position.y = y;
				shelf.add(plank);

				// Populate shelf with varied books, scrolls, and bottles
				let cursorX = -shelfW / 2 + 0.24;
				while (cursorX < shelfW / 2 - 0.28) {
					const roll = rand();
					if (roll < 0.72) {
						const bw = 0.1 + rand() * 0.09;
						const bh = 0.56 + rand() * 0.28;
						const bd = 0.38 + rand() * 0.08;
						const bookMat = spineMaterials[Math.floor(rand() * spineMaterials.length)];
						const book = new THREE.Mesh(
							new THREE.BoxGeometry(bw, bh, bd),
							bookMat,
						);
						book.position.set(cursorX + bw / 2, y + 0.05 + bh / 2, 0.03);
						if (rand() > 0.84) {
							book.rotation.z = (rand() - 0.5) * 0.16;
						}
						shelf.add(book);

						// Gold spine band accent on select tomes
						if (rand() > 0.55) {
							const band = new THREE.Mesh(
								new THREE.BoxGeometry(bw + 0.008, 0.035, bd + 0.008),
								brassMat,
							);
							band.position.copy(book.position);
							band.position.y += bh * 0.22;
							band.rotation.z = book.rotation.z;
							shelf.add(band);
						}
						cursorX += bw + 0.035;
					} else if (roll < 0.88 && levelIdx !== 3) {
						// Small apothecary jar on shelf
						const jar = new THREE.Mesh(
							new THREE.CylinderGeometry(0.11, 0.11, 0.34, 10),
							new THREE.MeshStandardMaterial({
								color: PALETTE.teal,
								roughness: 0.2,
								transparent: true,
								opacity: 0.75,
							}),
						);
						jar.position.set(cursorX + 0.13, y + 0.22, 0.04);
						const lid = new THREE.Mesh(
							new THREE.CylinderGeometry(0.07, 0.07, 0.08, 8),
							leatherMat,
						);
						lid.position.set(cursorX + 0.13, y + 0.41, 0.04);
						shelf.add(jar, lid);
						cursorX += 0.3;
					} else {
						// Rolled parchment scroll
						const scroll = new THREE.Mesh(
							new THREE.CylinderGeometry(0.055, 0.055, 0.44, 10),
							parchmentMat,
						);
						scroll.rotation.x = Math.PI / 2;
						scroll.position.set(cursorX + 0.08, y + 0.11, 0.04);
						const tie = new THREE.Mesh(
							new THREE.CylinderGeometry(0.06, 0.06, 0.04, 10),
							terracottaMat,
						);
						tie.rotation.x = Math.PI / 2;
						tie.position.copy(scroll.position);
						shelf.add(scroll, tie);
						cursorX += 0.2;
					}
				}
			});

			return shelf;
		}

		const leftShelf = makeBookshelf(101);
		leftShelf.position.set(-4.95, 0.15, -3.55);
		leftShelf.rotation.y = 0.46;
		rig.add(leftShelf);

		const rightShelf = makeBookshelf(209);
		rightShelf.position.set(4.95, 0.15, -3.55);
		rightShelf.rotation.y = -0.46;
		rig.add(rightShelf);

		// 4. Hanging Brass Star-Lanterns
		const lanterns: LanternNode[] = [];
		function makeLantern(x: number, y: number, z: number, phase: number, withLight: boolean) {
			const pivot = new THREE.Group();
			pivot.position.set(x, y, z);

			// Suspension chain rod
			const rod = new THREE.Mesh(
				new THREE.CylinderGeometry(0.015, 0.015, 1.5, 6),
				inkMat,
			);
			rod.position.y = -0.75;
			pivot.add(rod);

			const body = new THREE.Group();
			body.position.y = -1.6;
			pivot.add(body);

			const cap = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.18, 6), brassMat);
			cap.position.y = 0.24;
			const baseCap = new THREE.Mesh(
				new THREE.ConeGeometry(0.2, 0.16, 6),
				brassMat,
			);
			baseCap.rotation.x = Math.PI;
			baseCap.position.y = -0.24;
			body.add(cap, baseCap);

			// Cage ribs
			for (let i = 0; i < 6; i++) {
				const a = (i / 6) * Math.PI * 2;
				const bar = new THREE.Mesh(
					new THREE.CylinderGeometry(0.012, 0.012, 0.36, 5),
					brassMat,
				);
				bar.position.set(Math.cos(a) * 0.18, 0, Math.sin(a) * 0.18);
				body.add(bar);
			}

			const glass = new THREE.Mesh(
				new THREE.CylinderGeometry(0.15, 0.15, 0.32, 6),
				new THREE.MeshStandardMaterial({
					color: PALETTE.parchment,
					emissive: new THREE.Color(PALETTE.amberGlow),
					emissiveIntensity: 0.7,
					transparent: true,
					opacity: 0.65,
					roughness: 0.2,
				}),
			);
			body.add(glass);

			const flame = new THREE.Mesh(
				new THREE.OctahedronGeometry(0.07, 0),
				new THREE.MeshBasicMaterial({ color: PALETTE.royalGold }),
			);
			body.add(flame);

			let light: THREE.PointLight | undefined;
			if (withLight) {
				light = new THREE.PointLight(PALETTE.amberGlow, 2.2, 7.5, 1.8);
				light.position.y = 0;
				body.add(light);
			}

			rig.add(pivot);
			lanterns.push({ pivot, flame, light, phase });
		}

		makeLantern(-3.45, 3.25, -2.2, 0.4, true);
		makeLantern(3.45, 3.25, -2.2, 2.1, true);

		// 5. Centerpiece: Ornate Celestial Armillary & Aether Core
		const cabinet = new THREE.Group();
		cabinet.position.set(0, 0.12, -0.2);
		rig.add(cabinet);

		const armillary = new THREE.Group();
		cabinet.add(armillary);

		const core = new THREE.Mesh(
			new THREE.IcosahedronGeometry(0.46, 1),
			new THREE.MeshStandardMaterial({
				color: PALETTE.royalGold,
				emissive: new THREE.Color(PALETTE.gold),
				emissiveIntensity: 0.78,
				roughness: 0.28,
				metalness: 0.35,
			}),
		);
		armillary.add(core);

		const coreCage = new THREE.Mesh(
			new THREE.OctahedronGeometry(0.62, 0),
			new THREE.MeshBasicMaterial({
				color: PALETTE.royalGold,
				wireframe: true,
				transparent: true,
				opacity: 0.38,
			}),
		);
		armillary.add(coreCage);

		const coreGlow = new THREE.Mesh(
			new THREE.SphereGeometry(0.84, 24, 24),
			new THREE.MeshBasicMaterial({
				color: PALETTE.royalGold,
				transparent: true,
				opacity: 0.11,
				depthWrite: false,
			}),
		);
		armillary.add(coreGlow);

		// 3 Gimballed Armillary Rings
		const ringInner = new THREE.Mesh(
			new THREE.TorusGeometry(0.76, 0.022, 10, 48),
			brassMat,
		);
		ringInner.rotation.set(0.4, 0.2, 0.3);
		armillary.add(ringInner);

		const ringMid = new THREE.Mesh(
			new THREE.TorusGeometry(0.98, 0.026, 10, 56),
			brassMat,
		);
		ringMid.rotation.set(-0.65, 0.45, 0);
		armillary.add(ringMid);

		const ringOuter = new THREE.Group();
		const ringOuterMesh = new THREE.Mesh(
			new THREE.TorusGeometry(1.22, 0.03, 10, 64),
			brassMat,
		);
		ringOuter.add(ringOuterMesh);
		for (let i = 0; i < 12; i++) {
			const a = (i / 12) * Math.PI * 2;
			const pip = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), brassMat);
			pip.position.set(Math.cos(a) * 1.22, Math.sin(a) * 1.22, 0);
			ringOuter.add(pip);
		}
		ringOuter.rotation.set(0.9, -0.3, 0.2);
		armillary.add(ringOuter);

		// Polar Astrolabe Axis Needle + Crescent Finial
		const polarAxis = new THREE.Group();
		const spindle = new THREE.Mesh(
			new THREE.CylinderGeometry(0.016, 0.016, 2.8, 8),
			brassMat,
		);
		const arrowTip = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.18, 8), brassMat);
		arrowTip.position.y = 1.45;
		const finialCrescent = new THREE.Mesh(
			new THREE.TorusGeometry(0.11, 0.018, 8, 24, Math.PI * 1.35),
			brassMat,
		);
		finialCrescent.position.y = -1.42;
		finialCrescent.rotation.z = Math.PI * 0.82;
		polarAxis.add(spindle, arrowTip, finialCrescent);
		polarAxis.rotation.z = -0.32;
		armillary.add(polarAxis);

		// 6. Detailed Multi-Part Orbiting Atelier Artifacts
		const grimoirePageTex = drawGrimoirePageTexture();

		function makeDetailedVial() {
			const g = new THREE.Group();

			// Lathe bulbous potion flask profile
			const flaskPts = [
				new THREE.Vector2(0.001, -0.26),
				new THREE.Vector2(0.14, -0.26),
				new THREE.Vector2(0.19, -0.14),
				new THREE.Vector2(0.17, 0.02),
				new THREE.Vector2(0.065, 0.14),
				new THREE.Vector2(0.065, 0.26),
				new THREE.Vector2(0.095, 0.29),
				new THREE.Vector2(0.055, 0.29),
			];
			const glass = new THREE.Mesh(
				new THREE.LatheGeometry(flaskPts, 20),
				new THREE.MeshStandardMaterial({
					color: PALETTE.teal,
					roughness: 0.14,
					metalness: 0.1,
					transparent: true,
					opacity: 0.68,
				}),
			);

			// Glowing emerald potion liquid inside
			const liquidPts = [
				new THREE.Vector2(0.001, -0.23),
				new THREE.Vector2(0.125, -0.23),
				new THREE.Vector2(0.16, -0.13),
				new THREE.Vector2(0.14, -0.02),
				new THREE.Vector2(0.001, -0.02),
			];
			const liquid = new THREE.Mesh(
				new THREE.LatheGeometry(liquidPts, 16),
				new THREE.MeshStandardMaterial({
					color: PALETTE.moonlight,
					emissive: new THREE.Color(PALETTE.teal),
					emissiveIntensity: 0.65,
					roughness: 0.2,
				}),
			);

			// Parchment label collar & brass wire neck ring
			const label = new THREE.Mesh(
				new THREE.CylinderGeometry(0.184, 0.174, 0.11, 18, 1, true, 0, Math.PI * 1.4),
				parchmentMat,
			);
			label.position.y = -0.07;

			const collar = new THREE.Mesh(
				new THREE.TorusGeometry(0.072, 0.014, 8, 16),
				brassMat,
			);
			collar.rotation.x = Math.PI / 2;
			collar.position.y = 0.21;

			// Cork + red wax seal
			const cork = new THREE.Mesh(
				new THREE.CylinderGeometry(0.058, 0.048, 0.1, 12),
				leatherMat,
			);
			cork.position.y = 0.31;

			const waxSeal = new THREE.Mesh(
				new THREE.CylinderGeometry(0.068, 0.064, 0.035, 12),
				terracottaMat,
			);
			waxSeal.position.y = 0.355;

			g.add(glass, liquid, label, collar, cork, waxSeal);
			return g;
		}

		function makeDetailedQuill() {
			const g = new THREE.Group();

			// Curved rachis spine
			const curve = new THREE.CatmullRomCurve3([
				new THREE.Vector3(0, -0.45, 0),
				new THREE.Vector3(0.02, -0.1, 0.01),
				new THREE.Vector3(0.08, 0.25, 0.02),
				new THREE.Vector3(0.18, 0.52, -0.02),
			]);
			const spine = new THREE.Mesh(
				new THREE.TubeGeometry(curve, 16, 0.013, 8, false),
				parchmentMat,
			);

			// Sculpted feather vane shape
			const vaneShape = new THREE.Shape();
			vaneShape.moveTo(0, -0.12);
			vaneShape.quadraticCurveTo(0.14, 0.06, 0.13, 0.28);
			vaneShape.lineTo(0.07, 0.34);
			vaneShape.lineTo(0.11, 0.38);
			vaneShape.quadraticCurveTo(0.09, 0.56, 0.01, 0.64);
			vaneShape.quadraticCurveTo(-0.08, 0.42, -0.07, 0.16);
			vaneShape.quadraticCurveTo(-0.06, -0.02, 0, -0.12);

			const vaneGeo = new THREE.ExtrudeGeometry(vaneShape, {
				depth: 0.012,
				bevelEnabled: false,
			});
			const vane = new THREE.Mesh(
				vaneGeo,
				new THREE.MeshStandardMaterial({
					color: PALETTE.parchment,
					roughness: 0.65,
					side: THREE.DoubleSide,
				}),
			);
			vane.position.set(0.01, -0.08, -0.005);
			vane.rotation.z = -0.18;

			// Brass ferrule & split ink nib
			const ferrule = new THREE.Mesh(
				new THREE.CylinderGeometry(0.024, 0.018, 0.09, 10),
				brassMat,
			);
			ferrule.position.y = -0.42;

			const nib = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.14, 4), brassMat);
			nib.rotation.x = Math.PI;
			nib.position.y = -0.53;

			const inkDrop = new THREE.Mesh(
				new THREE.SphereGeometry(0.022, 10, 10),
				new THREE.MeshStandardMaterial({
					color: PALETTE.royalGold,
					emissive: new THREE.Color(PALETTE.gold),
					emissiveIntensity: 0.7,
					roughness: 0.15,
				}),
			);
			inkDrop.position.y = -0.6;

			g.add(spine, vane, ferrule, nib, inkDrop);
			return g;
		}

		function makeDetailedBotanical() {
			const g = new THREE.Group();

			const stemCurve = new THREE.CatmullRomCurve3([
				new THREE.Vector3(0, -0.34, 0),
				new THREE.Vector3(0.03, -0.08, 0.02),
				new THREE.Vector3(-0.02, 0.18, -0.01),
				new THREE.Vector3(0.01, 0.42, 0),
			]);
			const stem = new THREE.Mesh(
				new THREE.TubeGeometry(stemCurve, 12, 0.014, 6, false),
				leatherMat,
			);
			g.add(stem);

			const leafShape = new THREE.Shape();
			leafShape.moveTo(0, 0);
			leafShape.quadraticCurveTo(0.11, 0.1, 0.08, 0.24);
			leafShape.quadraticCurveTo(0.03, 0.31, 0, 0.34);
			leafShape.quadraticCurveTo(-0.05, 0.28, -0.08, 0.2);
			leafShape.quadraticCurveTo(-0.09, 0.08, 0, 0);

			const leafGeo = new THREE.ExtrudeGeometry(leafShape, {
				depth: 0.01,
				bevelEnabled: false,
			});
			const leafMat = new THREE.MeshStandardMaterial({
				color: PALETTE.sage,
				roughness: 0.7,
			});

			const placements = [
				{ y: -0.18, rz: -0.85, ry: 0.3, sc: 0.9 },
				{ y: -0.06, rz: 0.85, ry: -0.3, sc: 0.95 },
				{ y: 0.1, rz: -0.75, ry: -0.25, sc: 0.82 },
				{ y: 0.2, rz: 0.7, ry: 0.3, sc: 0.76 },
				{ y: 0.34, rz: 0.05, ry: 0.1, sc: 0.68 },
			];

			placements.forEach(({ y, rz, ry, sc }) => {
				const leaf = new THREE.Mesh(leafGeo, leafMat);
				leaf.position.y = y;
				leaf.rotation.set(0.15, ry, rz);
				leaf.scale.setScalar(sc);
				g.add(leaf);
			});

			// Golden herb berries
			[
				[0.05, 0.03, 0.04],
				[-0.06, 0.16, 0.03],
				[0.04, 0.28, -0.03],
			].forEach(([bx, by, bz]) => {
				const berry = new THREE.Mesh(
					new THREE.SphereGeometry(0.032, 8, 8),
					new THREE.MeshStandardMaterial({
						color: PALETTE.royalGold,
						emissive: new THREE.Color(PALETTE.gold),
						emissiveIntensity: 0.35,
						roughness: 0.3,
					}),
				);
				berry.position.set(bx, by, bz);
				g.add(berry);
			});

			return g;
		}

		function makeDetailedKey() {
			const g = new THREE.Group();

			// Trefoil pierced bow
			[
				[0, 0.28],
				[-0.085, 0.2],
				[0.085, 0.2],
			].forEach(([lx, ly]) => {
				const loop = new THREE.Mesh(
					new THREE.TorusGeometry(0.085, 0.02, 8, 18),
					brassMat,
				);
				loop.position.set(lx, ly, 0);
				g.add(loop);
			});

			const boss = new THREE.Mesh(
				new THREE.OctahedronGeometry(0.055, 0),
				new THREE.MeshStandardMaterial({
					color: PALETTE.teal,
					emissive: new THREE.Color(PALETTE.teal),
					emissiveIntensity: 0.4,
					roughness: 0.2,
				}),
			);
			boss.position.set(0, 0.22, 0);
			g.add(boss);

			// Fluted shaft & decorative collars
			const shaft = new THREE.Mesh(
				new THREE.CylinderGeometry(0.026, 0.022, 0.56, 10),
				brassMat,
			);
			shaft.position.y = -0.13;
			g.add(shaft);

			[0.08, -0.04, -0.38].forEach((cy) => {
				const ring = new THREE.Mesh(
					new THREE.TorusGeometry(0.036, 0.011, 6, 14),
					brassMat,
				);
				ring.rotation.x = Math.PI / 2;
				ring.position.y = cy;
				g.add(ring);
			});

			// Stepped bit wards
			const bitBase = new THREE.Mesh(
				new THREE.BoxGeometry(0.14, 0.13, 0.024),
				brassMat,
			);
			bitBase.position.set(0.07, -0.32, 0);
			const bitTooth = new THREE.Mesh(
				new THREE.BoxGeometry(0.06, 0.05, 0.026),
				brassMat,
			);
			bitTooth.position.set(0.11, -0.22, 0);
			g.add(bitBase, bitTooth);

			return g;
		}

		function makeDetailedCrystalCluster() {
			const g = new THREE.Group();

			const cradle = new THREE.Mesh(
				new THREE.CylinderGeometry(0.17, 0.21, 0.09, 6),
				brassMat,
			);
			cradle.position.y = -0.18;
			g.add(cradle);

			const crystalMat = new THREE.MeshStandardMaterial({
				color: PALETTE.moonlight,
				emissive: new THREE.Color(PALETTE.teal),
				emissiveIntensity: 0.55,
				roughness: 0.16,
				metalness: 0.15,
				transparent: true,
				opacity: 0.86,
			});

			const spires = [
				{ x: 0, z: 0, h: 0.42, r: 0.068, rx: 0, rz: 0 },
				{ x: 0.09, z: 0.04, h: 0.31, r: 0.052, rx: 0.18, rz: -0.28 },
				{ x: -0.08, z: 0.05, h: 0.28, r: 0.048, rx: 0.22, rz: 0.3 },
				{ x: 0.03, z: -0.09, h: 0.25, r: 0.044, rx: -0.28, rz: -0.12 },
				{ x: -0.06, z: -0.07, h: 0.22, r: 0.04, rx: -0.22, rz: 0.26 },
			];

			spires.forEach(({ x, z, h, r, rx, rz }) => {
				const spireGroup = new THREE.Group();
				const shaft = new THREE.Mesh(
					new THREE.CylinderGeometry(r, r * 1.1, h, 6),
					crystalMat,
				);
				shaft.position.y = h / 2;
				const tip = new THREE.Mesh(new THREE.ConeGeometry(r, r * 1.8, 6), crystalMat);
				tip.position.y = h + r * 0.9;
				spireGroup.add(shaft, tip);
				spireGroup.position.set(x, -0.14, z);
				spireGroup.rotation.set(rx, 0, rz);
				g.add(spireGroup);
			});

			return g;
		}

		function makeDetailedGrimoire() {
			const g = new THREE.Group();

			// Spine cylinder + raised binding ribs
			const spine = new THREE.Mesh(
				new THREE.CylinderGeometry(0.055, 0.055, 0.46, 12, 1, false, 0, Math.PI),
				leatherMat,
			);
			spine.rotation.y = Math.PI / 2;
			g.add(spine);

			[-0.16, -0.06, 0.06, 0.16].forEach((ry) => {
				const rib = new THREE.Mesh(
					new THREE.TorusGeometry(0.058, 0.01, 6, 12, Math.PI),
					brassMat,
				);
				rib.rotation.x = Math.PI / 2;
				rib.position.y = ry;
				g.add(rib);
			});

			const pageMat = new THREE.MeshStandardMaterial({
				map: grimoirePageTex,
				roughness: 0.8,
			});

			// Left & right open covers + page blocks angled outward like an open tome
			[-1, 1].forEach((side) => {
				const wing = new THREE.Group();
				wing.rotation.y = side * 0.42;

				const board = new THREE.Mesh(
					new THREE.BoxGeometry(0.32, 0.46, 0.025),
					leatherMat,
				);
				board.position.set(side * 0.17, 0, -0.015);
				wing.add(board);

				// Brass corner clasps
				[-0.21, 0.21].forEach((cy) => {
					const corner = new THREE.Mesh(
						new THREE.BoxGeometry(0.055, 0.055, 0.032),
						brassMat,
					);
					corner.position.set(side * 0.305, cy, -0.015);
					wing.add(corner);
				});

				// Curved page block
				const pages = new THREE.Mesh(
					new THREE.BoxGeometry(0.29, 0.42, 0.036),
					pageMat,
				);
				pages.position.set(side * 0.165, 0, 0.018);
				wing.add(pages);

				g.add(wing);
			});

			// Terracotta silk bookmark ribbon draping down
			const ribbon = new THREE.Mesh(
				new THREE.BoxGeometry(0.035, 0.3, 0.008),
				terracottaMat,
			);
			ribbon.position.set(0.03, -0.26, 0.04);
			ribbon.rotation.z = 0.12;
			g.add(ribbon);

			return g;
		}

		const trinketFactories = [
			makeDetailedVial,
			makeDetailedQuill,
			makeDetailedBotanical,
			makeDetailedKey,
			makeDetailedCrystalCluster,
			makeDetailedGrimoire,
		];

		// Elliptical orbit wide enough to frame the Hero folio on left & right
		const orbits: OrbitArtifact[] = trinketFactories.map((factory, i) => {
			const mesh = factory();
			const radiusX = 2.75 + (i % 3) * 0.55;
			const radiusZ = 1.35 + (i % 2) * 0.45;
			const speed = 0.1 + (i % 3) * 0.025;
			const tiltY = ((i % 2 === 0 ? 1 : -1) * (0.25 + (i % 3) * 0.22));
			const phase = (i / trinketFactories.length) * Math.PI * 2;
			const bobAmount = 0.14 + (i % 3) * 0.04;
			const targetScale = 0.92 + (i % 2) * 0.12;
			mesh.scale.setScalar(prefersReducedMotion ? targetScale : 0.001);
			cabinet.add(mesh);
			return {
				mesh,
				radiusX,
				radiusZ,
				speed,
				tiltY,
				phase,
				bobAmount,
				targetScale,
				spinSpeedY: 0.28 + (i % 3) * 0.08,
				spinSpeedX: 0.14 + (i % 2) * 0.06,
			};
		});

		// 7. Ambient Dust Motes (independent of scroll rig)
		const MOTE_COUNT = 110;
		const moteGeometry = new THREE.BufferGeometry();
		const motePositions = new Float32Array(MOTE_COUNT * 3);
		const moteSpeeds = new Float32Array(MOTE_COUNT);
		for (let i = 0; i < MOTE_COUNT; i++) {
			motePositions[i * 3] = (Math.random() - 0.5) * 11;
			motePositions[i * 3 + 1] = (Math.random() - 0.5) * 6.5;
			motePositions[i * 3 + 2] = (Math.random() - 0.5) * 6;
			moteSpeeds[i] = 0.12 + Math.random() * 0.22;
		}
		moteGeometry.setAttribute(
			'position',
			new THREE.BufferAttribute(motePositions, 3),
		);
		const motes = new THREE.Points(
			moteGeometry,
			new THREE.PointsMaterial({
				color: PALETTE.royalGold,
				size: 0.04,
				transparent: true,
				opacity: 0.55,
				sizeAttenuation: true,
				depthWrite: false,
			}),
		);
		scene.add(motes);

		// --- Interaction & Scroll Tracking ---
		const pointer = { x: 0, y: 0 };
		const handlePointerMove = (e: PointerEvent) => {
			pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
			pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
		};
		window.addEventListener('pointermove', handlePointerMove, { passive: true });

		const scrollYRef = { current: window.scrollY };
		let fadeRangeStart = 0;
		let fadeRangeEnd = 0;

		const computeFadeRange = () => {
			const projectsEl = document.getElementById('projects');
			const experienceEl = document.getElementById('experience');
			const anchor = projectsEl ?? experienceEl;
			const start = anchor
				? anchor.offsetTop + anchor.offsetHeight * 0.75
				: window.innerHeight * 2.5;
			fadeRangeStart = start;
			fadeRangeEnd = start + window.innerHeight * 0.9;
		};
		computeFadeRange();

		const applyScrollOpacity = (scrollY: number) => {
			rig.position.y = -scrollY * 0.0024;
			let opacity = 1;
			if (scrollY > fadeRangeStart && fadeRangeEnd > fadeRangeStart) {
				const t = Math.min(
					1,
					(scrollY - fadeRangeStart) / (fadeRangeEnd - fadeRangeStart),
				);
				opacity = 1 - t * 0.88;
			}
			canvas.style.opacity = String(opacity);
		};

		// Place artifacts cleanly at rest for reduced-motion or initial pose
		const positionArtifacts = (elapsed: number, scaleEase: number) => {
			orbits.forEach((o, i) => {
				const angle = o.phase + elapsed * o.speed;
				const x = Math.cos(angle) * o.radiusX;
				const z = Math.sin(angle) * o.radiusZ;
				const y = Math.sin(elapsed * 0.55 + i) * o.bobAmount + o.tiltY;
				o.mesh.position.set(x, y, z);
				o.mesh.rotation.y = elapsed * o.spinSpeedY + i * 0.8;
				o.mesh.rotation.x = Math.sin(elapsed * o.spinSpeedX + i) * 0.25;
				o.mesh.scale.setScalar(o.targetScale * scaleEase);
			});
		};

		const clock = new THREE.Clock();
		const loadStart = clock.getElapsedTime();
		let frameId = 0;
		let isRunning = false;

		const renderStaticFrame = () => {
			applyScrollOpacity(scrollYRef.current);
			positionArtifacts(0.5, 1);
			camera.position.set(0, 0.35, 9.4);
			camera.lookAt(0, 0.05, 0);
			renderer.render(scene, camera);
		};

		const animate = () => {
			if (!isRunning) return;
			const elapsed = clock.getElapsedTime();
			const introT = Math.min(1, (elapsed - loadStart) / 1.6);
			const eased = 1 - Math.pow(1 - introT, 3);

			applyScrollOpacity(scrollYRef.current);

			// Armillary & Core motion
			core.rotation.x = elapsed * 0.18;
			core.rotation.y = elapsed * 0.24;
			coreCage.rotation.y = -elapsed * 0.32;
			coreCage.rotation.z = elapsed * 0.15;

			ringInner.rotation.x = 0.4 + elapsed * 0.22;
			ringInner.rotation.y = 0.2 + elapsed * 0.16;
			ringMid.rotation.y = 0.45 - elapsed * 0.18;
			ringMid.rotation.z = elapsed * 0.12;
			ringOuter.rotation.z = 0.2 + elapsed * 0.09;
			ringOuter.rotation.x = 0.9 + Math.sin(elapsed * 0.2) * 0.08;

			cabinet.rotation.y = Math.sin(elapsed * 0.08) * 0.12;
			positionArtifacts(elapsed, eased);

			// Hanging lantern sway & warm flame flicker
			lanterns.forEach((l) => {
				l.pivot.rotation.z = Math.sin(elapsed * 0.75 + l.phase) * 0.045;
				l.pivot.rotation.x = Math.cos(elapsed * 0.55 + l.phase) * 0.025;
				const flicker = 1 + Math.sin(elapsed * 4.2 + l.phase) * 0.1;
				l.flame.scale.setScalar(flicker);
				if (l.light) {
					l.light.intensity = 2.1 + Math.sin(elapsed * 3.1 + l.phase) * 0.25;
				}
			});

			// Motes drift
			const positions = motes.geometry.attributes.position.array as Float32Array;
			for (let i = 0; i < MOTE_COUNT; i++) {
				positions[i * 3 + 1] += moteSpeeds[i] * 0.0055;
				if (positions[i * 3 + 1] > 3.4) positions[i * 3 + 1] = -3.4;
			}
			motes.geometry.attributes.position.needsUpdate = true;

			coreLight.intensity = 2.6 + Math.sin(elapsed * 1.4) * 0.25;
			floorSigil.rotation.z = elapsed * 0.03;
			floorSigilSmall.rotation.z = -elapsed * 0.055;
			haloSigil.rotation.z = elapsed * 0.045;
			(haloSigil.material as THREE.MeshBasicMaterial).opacity =
				0.34 + Math.sin(elapsed * 0.9) * 0.08;
			(floorSigil.material as THREE.MeshBasicMaterial).opacity =
				0.34 + Math.sin(elapsed * 0.7 + 1) * 0.06;

			// Pointer parallax
			camera.position.x += (pointer.x * 0.55 - camera.position.x) * 0.04;
			camera.position.y += (-pointer.y * 0.35 + 0.35 - camera.position.y) * 0.04;
			camera.lookAt(0, 0.05, 0);

			renderer.render(scene, camera);
			frameId = requestAnimationFrame(animate);
		};

		const startLoop = () => {
			if (prefersReducedMotion) {
				renderStaticFrame();
				return;
			}
			if (isRunning) return;
			isRunning = true;
			clock.start();
			frameId = requestAnimationFrame(animate);
		};

		const stopLoop = () => {
			isRunning = false;
			if (frameId) {
				cancelAnimationFrame(frameId);
				frameId = 0;
			}
		};

		const handleScroll = () => {
			scrollYRef.current = window.scrollY;
			if (prefersReducedMotion) {
				renderStaticFrame();
			}
		};
		window.addEventListener('scroll', handleScroll, { passive: true });

		const handleVisibility = () => {
			if (document.hidden) {
				stopLoop();
			} else {
				startLoop();
			}
		};
		document.addEventListener('visibilitychange', handleVisibility);

		const handleResize = () => {
			const w = window.innerWidth;
			const h = window.innerHeight;
			camera.aspect = w / h;
			camera.updateProjectionMatrix();
			renderer.setSize(w, h);
			computeFadeRange();
			if (prefersReducedMotion) {
				renderStaticFrame();
			}
		};
		window.addEventListener('resize', handleResize);

		startLoop();

		return () => {
			stopLoop();
			window.removeEventListener('resize', handleResize);
			window.removeEventListener('pointermove', handlePointerMove);
			window.removeEventListener('scroll', handleScroll);
			document.removeEventListener('visibilitychange', handleVisibility);

			createdTextures.forEach((tex) => tex.dispose());
			scene.traverse((obj) => {
				if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
					obj.geometry?.dispose();
					const material = obj.material as THREE.Material | THREE.Material[];
					if (Array.isArray(material)) material.forEach((m) => m.dispose());
					else material?.dispose();
				}
			});
			renderer.dispose();
		};
	}, []);

	return (
		<div className="fixed inset-0 -z-10 bg-coffeeBean pointer-events-none">
			<canvas
				ref={canvasRef}
				className="w-full h-full transition-opacity duration-300"
				aria-hidden="true"
			/>
		</div>
	);
}
