'use client';

import { useEffect, useRef } from 'react';

const MOTE_SEEDS = [
	{ left: '12%', top: '76%', delay: '0s', duration: '11s', size: 3 },
	{ left: '21%', top: '34%', delay: '-3s', duration: '13s', size: 2 },
	{ left: '29%', top: '62%', delay: '-6s', duration: '10s', size: 3 },
	{ left: '38%', top: '22%', delay: '-2s', duration: '14s', size: 2 },
	{ left: '47%', top: '82%', delay: '-8s', duration: '12s', size: 3 },
	{ left: '54%', top: '18%', delay: '-4s', duration: '15s', size: 2 },
	{ left: '63%', top: '70%', delay: '-7s', duration: '11s', size: 3 },
	{ left: '72%', top: '28%', delay: '-1s', duration: '13s', size: 2 },
	{ left: '81%', top: '58%', delay: '-5s', duration: '12s', size: 3 },
	{ left: '88%', top: '38%', delay: '-9s', duration: '14s', size: 2 },
];

export default function SceneCanvasLite() {
	const layerRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const layer = layerRef.current;
		if (!layer) return;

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

		const updateOpacity = () => {
			const scrollY = window.scrollY;
			let opacity = 1;
			if (scrollY > fadeRangeStart && fadeRangeEnd > fadeRangeStart) {
				const t = Math.min(
					1,
					(scrollY - fadeRangeStart) / (fadeRangeEnd - fadeRangeStart),
				);
				opacity = 1 - t * 0.88;
			}
			layer.style.opacity = String(opacity);
		};

		computeFadeRange();
		updateOpacity();

		window.addEventListener('scroll', updateOpacity, { passive: true });
		window.addEventListener('resize', computeFadeRange, { passive: true });

		return () => {
			window.removeEventListener('scroll', updateOpacity);
			window.removeEventListener('resize', computeFadeRange);
		};
	}, []);

	return (
		<div
			className="fixed inset-0 -z-10 bg-coffeeBean pointer-events-none overflow-hidden select-none"
			aria-hidden="true"
		>
			{/* Candlelit vignette + subtle moonlight arch glow (pure CSS gradients, zero blur filters) */}
			<div
				ref={layerRef}
				className="relative w-full h-full transition-opacity duration-300"
				style={{
					background:
						'radial-gradient(ellipse 68% 54% at 50% 42%, rgba(250, 210, 100, 0.11) 0%, rgba(126, 167, 142, 0.06) 42%, rgba(46, 30, 32, 0.92) 85%, #2E1E20 100%)',
				}}
			>
				{/* Engraved Atelier Chamber SVG */}
				<svg
					viewBox="0 0 1440 900"
					preserveAspectRatio="xMidYMid slice"
					className="w-full h-full opacity-90"
				>
					<defs>
						<pattern
							id="atelier-hatch"
							width="8"
							height="8"
							patternUnits="userSpaceOnUse"
							patternTransform="rotate(35)"
						>
							<line
								x1="0"
								y1="0"
								x2="0"
								y2="8"
								stroke="#DAAF74"
								strokeOpacity="0.12"
								strokeWidth="1"
							/>
						</pattern>
						<radialGradient id="window-moon" cx="50%" cy="42%" r="50%">
							<stop offset="0%" stopColor="#9FC2AD" stopOpacity="0.22" />
							<stop offset="65%" stopColor="#7EA78E" stopOpacity="0.08" />
							<stop offset="100%" stopColor="#2E1E20" stopOpacity="0" />
						</radialGradient>
						<radialGradient id="lantern-amber" cx="50%" cy="50%" r="50%">
							<stop offset="0%" stopColor="#FAD264" stopOpacity="0.45" />
							<stop offset="45%" stopColor="#C79A3F" stopOpacity="0.14" />
							<stop offset="100%" stopColor="#2E1E20" stopOpacity="0" />
						</radialGradient>
					</defs>

					{/* Rear Arched Atelier Rose Window */}
					<g opacity="0.65">
						<circle cx="720" cy="360" r="245" fill="url(#window-moon)" />
						<circle
							cx="720"
							cy="360"
							r="235"
							fill="none"
							stroke="#644128"
							strokeWidth="8"
						/>
						<circle
							cx="720"
							cy="360"
							r="218"
							fill="none"
							stroke="#DAAF74"
							strokeOpacity="0.45"
							strokeWidth="1.5"
						/>
						<circle
							cx="720"
							cy="360"
							r="150"
							fill="none"
							stroke="#7EA78E"
							strokeOpacity="0.35"
							strokeWidth="1.5"
						/>
						{/* Window pillars */}
						<line
							x1="485"
							y1="360"
							x2="485"
							y2="840"
							stroke="#644128"
							strokeWidth="8"
						/>
						<line
							x1="955"
							y1="360"
							x2="955"
							y2="840"
							stroke="#644128"
							strokeWidth="8"
						/>
						{/* Rose window radial spokes */}
						{[0, 30, 60, 90, 120, 150].map((deg) => (
							<line
								key={deg}
								x1="720"
								y1="125"
								x2="720"
								y2="595"
								stroke="#644128"
								strokeOpacity="0.7"
								strokeWidth="2"
								transform={`rotate(${deg} 720 360)`}
							/>
						))}
					</g>

					{/* Left Bookshelf & Apothecary Alcove (engraved linework) */}
					<g opacity="0.55" transform="translate(55, 130)">
						<rect
							x="0"
							y="0"
							width="230"
							height="630"
							fill="url(#atelier-hatch)"
							stroke="#644128"
							strokeWidth="3"
						/>
						{[140, 290, 440, 580].map((y) => (
							<line
								key={y}
								x1="0"
								y1={y}
								x2="230"
								y2={y}
								stroke="#DAAF74"
								strokeOpacity="0.45"
								strokeWidth="3"
							/>
						))}
						{/* Books row 1 */}
						<rect x="18" y="64" width="22" height="76" fill="#644128" stroke="#DAAF74" strokeOpacity="0.4" />
						<rect x="44" y="52" width="26" height="88" fill="#C5694B" fillOpacity="0.5" stroke="#DAAF74" strokeOpacity="0.4" />
						<rect x="74" y="72" width="18" height="68" fill="#7EA78E" fillOpacity="0.4" stroke="#DAAF74" strokeOpacity="0.4" />
						<rect x="98" y="60" width="28" height="80" fill="#644128" stroke="#DAAF74" strokeOpacity="0.4" />
						{/* Rolled scrolls + jar row 2 */}
						<circle cx="46" cy="268" r="14" fill="none" stroke="#FFF1CB" strokeOpacity="0.45" strokeWidth="1.5" />
						<circle cx="78" cy="268" r="14" fill="none" stroke="#FFF1CB" strokeOpacity="0.45" strokeWidth="1.5" />
						<path
							d="M150 288 L150 246 L162 232 L174 232 L186 246 L186 288 Z"
							fill="#7EA78E"
							fillOpacity="0.28"
							stroke="#7EA78E"
							strokeOpacity="0.6"
							strokeWidth="1.5"
						/>
						{/* Books row 3 */}
						<rect x="24" y="360" width="24" height="80" fill="#644128" stroke="#DAAF74" strokeOpacity="0.4" />
						<rect x="52" y="372" width="20" height="68" fill="#C5694B" fillOpacity="0.45" stroke="#DAAF74" strokeOpacity="0.4" />
						<rect x="80" y="352" width="30" height="88" fill="#7EA78E" fillOpacity="0.35" stroke="#DAAF74" strokeOpacity="0.4" />
					</g>

					{/* Right Bookshelf & Apothecary Alcove */}
					<g opacity="0.55" transform="translate(1155, 130)">
						<rect
							x="0"
							y="0"
							width="230"
							height="630"
							fill="url(#atelier-hatch)"
							stroke="#644128"
							strokeWidth="3"
						/>
						{[140, 290, 440, 580].map((y) => (
							<line
								key={y}
								x1="0"
								y1={y}
								x2="230"
								y2={y}
								stroke="#DAAF74"
								strokeOpacity="0.45"
								strokeWidth="3"
							/>
						))}
						<rect x="110" y="60" width="24" height="80" fill="#644128" stroke="#DAAF74" strokeOpacity="0.4" />
						<rect x="138" y="48" width="28" height="92" fill="#7EA78E" fillOpacity="0.35" stroke="#DAAF74" strokeOpacity="0.4" />
						<rect x="172" y="68" width="22" height="72" fill="#C5694B" fillOpacity="0.45" stroke="#DAAF74" strokeOpacity="0.4" />
						<circle cx="155" cy="268" r="14" fill="none" stroke="#FFF1CB" strokeOpacity="0.45" strokeWidth="1.5" />
						<circle cx="187" cy="268" r="14" fill="none" stroke="#FFF1CB" strokeOpacity="0.45" strokeWidth="1.5" />
						<rect x="30" y="362" width="26" height="78" fill="#644128" stroke="#DAAF74" strokeOpacity="0.4" />
						<rect x="62" y="350" width="24" height="90" fill="#C5694B" fillOpacity="0.45" stroke="#DAAF74" strokeOpacity="0.4" />
					</g>

					{/* Hanging Brass Star-Lanterns */}
					{[340, 1100].map((lx) => (
						<g key={lx} opacity="0.82">
							<circle cx={lx} cy="165" r="78" fill="url(#lantern-amber)" />
							<line
								x1={lx}
								y1="0"
								x2={lx}
								y2="122"
								stroke="#DAAF74"
								strokeOpacity="0.5"
								strokeWidth="1.5"
							/>
							<polygon
								points={`${lx},122 ${lx - 18},142 ${lx + 18},142`}
								fill="none"
								stroke="#FAD264"
								strokeWidth="1.5"
							/>
							<rect
								x={lx - 14}
								y="142"
								width="28"
								height="38"
								fill="#FAD264"
								fillOpacity="0.16"
								stroke="#FAD264"
								strokeWidth="1.5"
							/>
							<polygon
								points={`${lx},196 ${lx - 15},180 ${lx + 15},180`}
								fill="none"
								stroke="#FAD264"
								strokeWidth="1.5"
							/>
							<circle cx={lx} cy="161" r="4" fill="#FAD264" />
						</g>
					))}

					{/* Floor Grounding Horizon & Perspective Magic Circle */}
					<g transform="translate(720, 745) scale(1, 0.28)" opacity="0.55">
						<circle
							cx="0"
							cy="0"
							r="430"
							fill="none"
							stroke="#C79A3F"
							strokeWidth="2.5"
						/>
						<circle
							cx="0"
							cy="0"
							r="380"
							fill="none"
							stroke="#DAAF74"
							strokeDasharray="10 8"
							strokeWidth="2"
						/>
						<circle
							cx="0"
							cy="0"
							r="260"
							fill="none"
							stroke="#7EA78E"
							strokeWidth="2"
						/>
						<polygon
							points="0,-380 268,-268 380,0 268,268 0,380 -268,268 -380,0 -268,-268"
							fill="none"
							stroke="#FAD264"
							strokeOpacity="0.5"
							strokeWidth="1.8"
						/>
					</g>

					{/* Central Witch Hat Atelier Celestial Sigil Mandala */}
					<g transform="translate(720, 390)">
						<g className="atelier-spin-slow">
							<circle
								cx="0"
								cy="0"
								r="268"
								fill="none"
								stroke="#C79A3F"
								strokeOpacity="0.45"
								strokeWidth="1.8"
							/>
							<circle
								cx="0"
								cy="0"
								r="248"
								fill="none"
								stroke="#FAD264"
								strokeOpacity="0.35"
								strokeWidth="1.2"
								strokeDasharray="4 10"
							/>
							{/* 8-Pointed Star Polygon */}
							<polygon
								points="0,-248 68,-68 248,0 68,68 0,248 -68,68 -248,0 -68,-68"
								fill="none"
								stroke="#DAAF74"
								strokeOpacity="0.35"
								strokeWidth="1.5"
							/>
							{/* Cardinal Crescent Moons */}
							{[0, 90, 180, 270].map((deg) => (
								<g key={deg} transform={`rotate(${deg}) translate(0, -258)`}>
									<circle
										cx="0"
										cy="0"
										r="10"
										fill="none"
										stroke="#FAD264"
										strokeOpacity="0.7"
										strokeWidth="1.5"
									/>
									<path
										d="M 4 -8 A 9 9 0 0 1 4 8"
										fill="none"
										stroke="#FAD264"
										strokeOpacity="0.7"
										strokeWidth="1.5"
									/>
								</g>
							))}
						</g>

						<g className="atelier-spin-reverse">
							<circle
								cx="0"
								cy="0"
								r="182"
								fill="none"
								stroke="#7EA78E"
								strokeOpacity="0.42"
								strokeWidth="1.5"
							/>
							<polygon
								points="0,-182 158,91 -158,91"
								fill="none"
								stroke="#FAD264"
								strokeOpacity="0.32"
								strokeWidth="1.3"
							/>
							<polygon
								points="0,182 158,-91 -158,-91"
								fill="none"
								stroke="#7EA78E"
								strokeOpacity="0.32"
								strokeWidth="1.3"
							/>
						</g>
					</g>

					{/* Flanking Engraved Atelier Artifacts (Left: Vial & Quill, Right: Grimoire & Key) */}
					{/* Left Upper: Alchemical Flask */}
					<g transform="translate(360, 285) rotate(-10)" opacity="0.72">
						<path
							d="M -10 -44 L 10 -44 L 10 -22 L 32 10 C 36 32, 22 48, 0 48 C -22 48, -36 32, -32 10 L -10 -22 Z"
							fill="#7EA78E"
							fillOpacity="0.16"
							stroke="#7EA78E"
							strokeWidth="2"
						/>
						<path
							d="M -25 18 C -26 34, -15 43, 0 43 C 15 43, 26 34, 25 18 Z"
							fill="#7EA78E"
							fillOpacity="0.32"
						/>
						<rect x="-8" y="-56" width="16" height="12" fill="#644128" stroke="#DAAF74" strokeWidth="1.5" />
					</g>

					{/* Left Lower: Feathered Quill */}
					<g transform="translate(385, 535) rotate(22)" opacity="0.72">
						<path
							d="M 0 58 L 0 -52 C 18 -38, 22 -8, 12 22 L 0 34"
							fill="#FFF1CB"
							fillOpacity="0.14"
							stroke="#FFF1CB"
							strokeOpacity="0.75"
							strokeWidth="1.8"
						/>
						<path
							d="M 0 -52 C -14 -34, -16 -4, -9 24 L 0 34"
							fill="none"
							stroke="#FFF1CB"
							strokeOpacity="0.55"
							strokeWidth="1.4"
						/>
						<polygon points="-3,58 3,58 0,74" fill="#FAD264" />
					</g>

					{/* Right Upper: Illuminated Open Grimoire */}
					<g transform="translate(1075, 290) rotate(10)" opacity="0.76">
						<path
							d="M 0 -24 C -22 -32, -48 -28, -64 -20 L -64 36 C -48 28, -22 24, 0 32 C 22 24, 48 28, 64 36 L 64 -20 C 48 -28, 22 -32, 0 -24 Z"
							fill="#644128"
							fillOpacity="0.35"
							stroke="#DAAF74"
							strokeWidth="2"
						/>
						<line x1="0" y1="-24" x2="0" y2="32" stroke="#FAD264" strokeWidth="1.8" />
						<circle cx="-32" cy="4" r="14" fill="none" stroke="#FAD264" strokeOpacity="0.65" strokeWidth="1.2" />
						<line x1="16" y1="-6" x2="50" y2="-6" stroke="#FFF1CB" strokeOpacity="0.5" strokeWidth="1.5" />
						<line x1="16" y1="6" x2="50" y2="6" stroke="#FFF1CB" strokeOpacity="0.5" strokeWidth="1.5" />
						<line x1="16" y1="18" x2="40" y2="18" stroke="#FFF1CB" strokeOpacity="0.5" strokeWidth="1.5" />
					</g>

					{/* Right Lower: Ornate Skeleton Key */}
					<g transform="translate(1055, 540) rotate(-26)" opacity="0.75">
						<circle cx="0" cy="-32" r="12" fill="none" stroke="#FAD264" strokeWidth="2" />
						<circle cx="-11" cy="-22" r="9" fill="none" stroke="#FAD264" strokeWidth="1.8" />
						<circle cx="11" cy="-22" r="9" fill="none" stroke="#FAD264" strokeWidth="1.8" />
						<line x1="0" y1="-14" x2="0" y2="48" stroke="#FAD264" strokeWidth="3" />
						<rect x="0" y="30" width="14" height="6" fill="#FAD264" />
						<rect x="0" y="40" width="10" height="6" fill="#FAD264" />
					</g>
				</svg>

				{/* Lightweight CSS-compositor floating dust motes (paused under reduced-motion) */}
				<div className="absolute inset-0 overflow-hidden">
					{MOTE_SEEDS.map((mote, idx) => (
						<span
							key={idx}
							className="atelier-mote absolute rounded-full bg-royalGold"
							style={{
								left: mote.left,
								top: mote.top,
								width: `${mote.size}px`,
								height: `${mote.size}px`,
								animationDelay: mote.delay,
								animationDuration: mote.duration,
							}}
						/>
					))}
				</div>
			</div>
		</div>
	);
}
