'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FolderGit2, Binary, Cpu, ShieldCheck, BarChart3, Compass, ServerOff, Layers } from 'lucide-react';

if (typeof window !== 'undefined') {
	gsap.registerPlugin(ScrollTrigger);
}

type BlueprintKind = 'siamese' | 'thesis' | 'ojt' | 'hcm' | 'atelier';

interface ProjectEntry {
	title: string;
	category: string;
	role: string;
	description: string;
	stack: string[];
	statusLabel: string;
	archiveStamp: string;
	icon: typeof Binary;
	entryNo: string;
	blueprint: BlueprintKind;
	featured?: boolean;
}

export const ledger: ProjectEntry[] = [
	{
		title: 'Logo Verification System',
		category: 'Computer Vision & Mobile App',
		role: 'ML & Backend Developer',
		description:
			'Compares a queried brand logo against reference marks to verify authenticity. Uses a Siamese ResNet50 model with Multi-Head Cross-Attention served by a Flask API to a Flutter mobile client.',
		stack: ['ResNet50', 'Cross-Attention', 'Flask API', 'Flutter', 'Python', 'Google Colab'],
		statusLabel: 'Local Server · Thesis Prototype',
		archiveStamp: 'Archived',
		icon: Binary,
		entryNo: '01',
		blueprint: 'siamese',
	},
	{
		title: 'TheCICS — Thesis Management System',
		category: 'Full-Stack Web Platform',
		role: 'Scrum Master & Lead Architect',
		description:
			'Coordinates thesis submissions, adviser reviews, and approval stages for students and faculty. Built around structured manuscript tracking and clear sprint-driven delivery.',
		stack: ['Next.js', 'Tailwind CSS', 'Supabase', 'Agile / Scrum'],
		statusLabel: 'No Public Server · Academic Build',
		archiveStamp: 'Archived',
		icon: Cpu,
		entryNo: '02',
		blueprint: 'thesis',
	},
	{
		title: 'OJTLINK — OJT Tracking Platform',
		category: 'University Registry System',
		role: 'Lead Developer & Planner',
		description:
			'Centralizes student internship tracking for New Era University—streamlining daily hour logs, compliance document checks, and coordinator approvals on a real-time SQL database.',
		stack: ['React', 'Tailwind CSS', 'Supabase', 'SQL', 'Project Planning'],
		statusLabel: 'No Public Server · University Build',
		archiveStamp: 'Archived',
		icon: ShieldCheck,
		entryNo: '03',
		blueprint: 'ojt',
	},
	{
		title: 'Human Capital Management System',
		category: 'Workforce & KPI Dashboard',
		role: 'Full-Stack Developer',
		description:
			'Tracks employee time-in and time-out records and turns attendance logs into clear KPI performance charts for management review.',
		stack: ['React', 'Tailwind CSS', 'Express.js', 'NoSQL', 'JavaScript', 'GCP'],
		statusLabel: 'No Public Server · Internal Build',
		archiveStamp: 'Archived',
		icon: BarChart3,
		entryNo: '04',
		blueprint: 'hcm',
	},
	{
		title: 'Witch Hat Atelier Portfolio',
		category: '3D Web & Adaptive UI',
		role: 'Designer & Full-Stack Developer',
		description:
			'This portfolio site—combining Witch Hat Atelier workshop visuals with Neo-Brutalist ledger cards. Probes device specs to serve either a custom Three.js 3D chamber or a lightweight engraved SVG fallback without loading WebGL on low-end hardware.',
		stack: ['Next.js', 'React', 'TypeScript', 'Three.js', 'Tailwind CSS', 'GSAP'],
		statusLabel: 'Active Site · Adaptive 3D / SVG Lite',
		archiveStamp: 'Current',
		icon: Compass,
		entryNo: '05',
		blueprint: 'atelier',
		featured: true,
	},
];

function ProjectBlueprint({ kind }: { kind: BlueprintKind }) {
	return (
		<svg
			viewBox="0 0 480 220"
			className="w-full h-full block"
			aria-hidden="true"
		>
			<defs>
				<pattern id={`grid-${kind}`} width="24" height="24" patternUnits="userSpaceOnUse">
					<path
						d="M 24 0 L 0 0 0 24"
						fill="none"
						stroke="#DAAF74"
						strokeOpacity="0.1"
						strokeWidth="1"
					/>
				</pattern>
			</defs>

			<rect width="480" height="220" fill="#231719" />
			<rect width="480" height="220" fill={`url(#grid-${kind})`} />

			{/* Corner calibration ticks */}
			<path d="M 14 26 L 14 14 L 26 14" fill="none" stroke="#FAD264" strokeOpacity="0.55" strokeWidth="1.5" />
			<path d="M 454 14 L 466 14 L 466 26" fill="none" stroke="#FAD264" strokeOpacity="0.55" strokeWidth="1.5" />
			<path d="M 14 194 L 14 206 L 26 206" fill="none" stroke="#FAD264" strokeOpacity="0.55" strokeWidth="1.5" />
			<path d="M 454 206 L 466 206 L 466 194" fill="none" stroke="#FAD264" strokeOpacity="0.55" strokeWidth="1.5" />

			{kind === 'siamese' && (
				<g fontFamily="monospace" fontSize="10" fill="#FFF1CB">
					<rect x="34" y="42" width="84" height="52" fill="#2B3630" stroke="#7EA78E" strokeWidth="2" />
					<circle cx="76" cy="64" r="12" fill="none" stroke="#FAD264" strokeWidth="1.5" />
					<text x="76" y="88" textAnchor="middle" fill="#B9BE9A">REF LOGO</text>

					<rect x="34" y="126" width="84" height="52" fill="#2B3630" stroke="#7EA78E" strokeWidth="2" />
					<polygon points="76,136 88,158 64,158" fill="none" stroke="#FAD264" strokeWidth="1.5" />
					<text x="76" y="172" textAnchor="middle" fill="#B9BE9A">QUERY IMG</text>

					<path d="M 118 68 L 166 68 M 118 152 L 166 152" stroke="#DAAF74" strokeWidth="1.5" strokeDasharray="4 3" />
					<rect x="166" y="46" width="96" height="44" fill="#2E1E20" stroke="#FAD264" strokeWidth="2" />
					<text x="214" y="72" textAnchor="middle" fill="#FAD264">RESNET50</text>
					<rect x="166" y="130" width="96" height="44" fill="#2E1E20" stroke="#FAD264" strokeWidth="2" />
					<text x="214" y="156" textAnchor="middle" fill="#FAD264">RESNET50</text>

					<path d="M 262 68 L 296 110 M 262 152 L 296 110" stroke="#7EA78E" strokeWidth="1.8" />
					<circle cx="328" cy="110" r="34" fill="#2B3630" stroke="#FAD264" strokeWidth="2" />
					<circle cx="328" cy="110" r="26" fill="none" stroke="#7EA78E" strokeDasharray="3 3" strokeWidth="1.2" />
					<text x="328" y="107" textAnchor="middle" fill="#FFF1CB">CROSS</text>
					<text x="328" y="120" textAnchor="middle" fill="#FAD264">ATTN</text>

					<path d="M 362 110 L 392 110" stroke="#FAD264" strokeWidth="2" />
					<rect x="392" y="84" width="58" height="52" fill="#2B3630" stroke="#C5694B" strokeWidth="2" />
					<text x="421" y="107" textAnchor="middle" fill="#FAD264">MATCH</text>
					<text x="421" y="122" textAnchor="middle" fill="#FFF1CB">SCORE</text>
				</g>
			)}

			{kind === 'thesis' && (
				<g fontFamily="monospace" fontSize="10" fill="#FFF1CB">
					{[
						{ x: 36, label: '01 DRAFT', sub: 'Student', stroke: '#7EA78E' },
						{ x: 152, label: '02 REVIEW', sub: 'Adviser', stroke: '#DAAF74' },
						{ x: 268, label: '03 AUDIT', sub: 'Panel', stroke: '#C5694B' },
						{ x: 384, label: '04 SEALED', sub: 'Archive', stroke: '#FAD264' },
					].map((node, i) => (
						<g key={node.label}>
							<rect x={node.x} y="74" width="76" height="66" fill="#2B3630" stroke={node.stroke} strokeWidth="2" />
							<line x1={node.x} y1="98" x2={node.x + 76} y2="98" stroke={node.stroke} strokeOpacity="0.45" strokeDasharray="3 3" />
							<text x={node.x + 38} y="90" textAnchor="middle" fill="#FAD264">{node.label}</text>
							<text x={node.x + 38} y="120" textAnchor="middle" fill="#FFF1CB">{node.sub}</text>
							{i < 3 && (
								<path
									d={`M ${node.x + 76} 107 L ${node.x + 116} 107`}
									stroke="#DAAF74"
									strokeWidth="2"
									strokeDasharray="4 3"
								/>
							)}
						</g>
					))}
					<rect x="130" y="164" width="220" height="24" fill="#2E1E20" stroke="#7EA78E" strokeWidth="1.5" />
					<text x="240" y="180" textAnchor="middle" fill="#7EA78E">SUPABASE LEDGER &amp; SPRINT QUEUE</text>
				</g>
			)}

			{kind === 'ojt' && (
				<g fontFamily="monospace" fontSize="10" fill="#FFF1CB">
					<rect x="38" y="42" width="120" height="136" fill="#2B3630" stroke="#7EA78E" strokeWidth="2" />
					<text x="98" y="64" textAnchor="middle" fill="#FAD264">TRAINEE LOGS</text>
					{[84, 106, 128, 150].map((y, idx) => (
						<g key={y}>
							<rect x="52" y={y} width="12" height="12" fill="none" stroke="#7EA78E" strokeWidth="1.5" />
							<line x1="72" y1={y + 6} x2={136 - idx * 8} y2={y + 6} stroke="#FFF1CB" strokeOpacity="0.65" strokeWidth="2" />
						</g>
					))}

					<path d="M 158 110 L 204 110" stroke="#FAD264" strokeWidth="2" />
					<circle cx="244" cy="110" r="38" fill="#2E1E20" stroke="#FAD264" strokeWidth="2" />
					<text x="244" y="106" textAnchor="middle" fill="#FAD264">SQL</text>
					<text x="244" y="121" textAnchor="middle" fill="#B9BE9A">VERIFY</text>
					<path d="M 282 110 L 326 110" stroke="#FAD264" strokeWidth="2" />

					<rect x="326" y="54" width="116" height="46" fill="#2B3630" stroke="#DAAF74" strokeWidth="2" />
					<text x="384" y="81" textAnchor="middle" fill="#FFF1CB">HOURS LEDGER</text>

					<rect x="326" y="120" width="116" height="46" fill="#2B3630" stroke="#C5694B" strokeWidth="2" />
					<text x="384" y="147" textAnchor="middle" fill="#FAD264">COMPLIANCE OK</text>
				</g>
			)}

			{kind === 'hcm' && (
				<g fontFamily="monospace" fontSize="10" fill="#FFF1CB">
					<rect x="36" y="48" width="136" height="124" fill="#2B3630" stroke="#DAAF74" strokeWidth="2" />
					<text x="104" y="70" textAnchor="middle" fill="#FAD264">ATTENDANCE</text>
					<rect x="52" y="84" width="104" height="24" fill="#2E1E20" stroke="#7EA78E" strokeWidth="1.5" />
					<text x="104" y="100" textAnchor="middle" fill="#7EA78E">TIME IN  08:00</text>
					<rect x="52" y="118" width="104" height="24" fill="#2E1E20" stroke="#C5694B" strokeWidth="1.5" />
					<text x="104" y="134" textAnchor="middle" fill="#DAAF74">TIME OUT 17:00</text>

					<path d="M 172 110 L 214 110" stroke="#FAD264" strokeWidth="2" strokeDasharray="4 3" />

					<rect x="214" y="42" width="230" height="136" fill="#2B3630" stroke="#FAD264" strokeWidth="2" />
					<text x="329" y="64" textAnchor="middle" fill="#FFF1CB">KPI ANALYTICS DASHBOARD</text>
					<line x1="238" y1="154" x2="422" y2="154" stroke="#DAAF74" strokeOpacity="0.6" strokeWidth="1.5" />
					{[
						{ x: 254, h: 42, color: '#7EA78E' },
						{ x: 288, h: 64, color: '#FAD264' },
						{ x: 322, h: 52, color: '#DAAF74' },
						{ x: 356, h: 74, color: '#7EA78E' },
						{ x: 390, h: 60, color: '#C5694B' },
					].map((bar) => (
						<rect
							key={bar.x}
							x={bar.x}
							y={154 - bar.h}
							width="22"
							height={bar.h}
							fill={bar.color}
							fillOpacity="0.82"
							stroke="#181615"
							strokeWidth="1.5"
						/>
					))}
				</g>
			)}

			{kind === 'atelier' && (
				<g fontFamily="monospace" fontSize="10" fill="#FFF1CB">
					{/* Spec Probe Node */}
					<rect x="30" y="76" width="96" height="68" fill="#2B3630" stroke="#DAAF74" strokeWidth="2" />
					<text x="78" y="102" textAnchor="middle" fill="#FAD264">SPEC PROBE</text>
					<text x="78" y="120" textAnchor="middle" fill="#B9BE9A">GPU / MOTION</text>

					{/* Branch Paths */}
					<path d="M 126 96 L 176 66 M 126 124 L 176 154" stroke="#DAAF74" strokeWidth="1.8" strokeDasharray="4 3" />

					{/* 3D WebGL Renderer */}
					<rect x="176" y="38" width="114" height="54" fill="#2E1E20" stroke="#FAD264" strokeWidth="2" />
					<text x="233" y="61" textAnchor="middle" fill="#FAD264">3D ATELIER</text>
					<text x="233" y="77" textAnchor="middle" fill="#FFF1CB">THREE.JS</text>

					{/* Engraved Lite Fallback */}
					<rect x="176" y="128" width="114" height="54" fill="#2E1E20" stroke="#7EA78E" strokeWidth="2" />
					<text x="233" y="151" textAnchor="middle" fill="#7EA78E">SVG LITE</text>
					<text x="233" y="167" textAnchor="middle" fill="#FFF1CB">LOW-SPEC</text>

					{/* Convergence into Armillary / UI */}
					<path d="M 290 66 L 336 110 M 290 154 L 336 110" stroke="#FAD264" strokeWidth="1.8" />
					<circle cx="388" cy="110" r="46" fill="#2B3630" stroke="#FAD264" strokeWidth="2" />
					<circle cx="388" cy="110" r="34" fill="none" stroke="#7EA78E" strokeWidth="1.5" strokeDasharray="4 3" />
					<polygon points="388,78 408,110 388,142 368,110" fill="none" stroke="#DAAF74" strokeWidth="1.5" />
					<text x="388" y="113" textAnchor="middle" fill="#FFF1CB">UI</text>
				</g>
			)}
		</svg>
	);
}

export default function Projects() {
	const sectionRef = useRef<HTMLElement>(null);

	useEffect(() => {
		const mm = gsap.matchMedia();
		mm.add('(prefers-reduced-motion: no-preference)', () => {
			const cards = gsap.utils.toArray<HTMLElement>('[data-project-card]');
			cards.forEach((card, i) => {
				gsap.from(card, {
					opacity: 0,
					y: 36,
					rotate: i % 2 === 0 ? -1 : 1,
					duration: 0.6,
					ease: 'power2.out',
					delay: (i % 2) * 0.1,
					scrollTrigger: { trigger: card, start: 'top 85%' },
				});
			});
			return () => ScrollTrigger.getAll().forEach((t) => t.kill());
		});
		return () => mm.revert();
	}, []);

	return (
		<section
			id="projects"
			ref={sectionRef}
			className="relative py-20 px-6 max-w-6xl mx-auto bg-[repeating-linear-gradient(45deg,rgba(243,233,214,0.025)_0px,rgba(243,233,214,0.025)_1px,transparent_1px,transparent_14px)]"
		>
			{/* Header — brutalist atelier ledger header */}
			<div className="flex items-end justify-between gap-4 mb-16 border-b-4 border-royalGold pb-4">
				<div className="flex items-center gap-4">
					<div className="p-3 border-2 border-cornsilk/30 bg-charcoalBrown rotate-2 shadow-[3px_3px_0_0_rgba(0,0,0,0.85)]">
						<FolderGit2 className="w-6 h-6 text-mutedTeal" aria-hidden="true" />
					</div>
					<div>
						<h2 className="font-mono text-2xl md:text-4xl font-black uppercase tracking-tight text-cornsilk">
							Selected<span className="text-royalGold">.</span>Projects
						</h2>
						<p className="text-xs md:text-sm text-drySage font-mono uppercase tracking-[0.18em] mt-1">
							§ Built Systems &amp; Architecture Schematics
						</p>
					</div>
				</div>
				<span className="hidden sm:inline-block font-mono text-xs font-bold uppercase tracking-widest text-charcoalBrown bg-royalGold px-3 py-1 -rotate-2 shrink-0 border-2 border-[#181615]">
					{ledger.length} Systems
				</span>
			</div>

			{/* Grid */}
			<div className="grid md:grid-cols-2 gap-x-8 gap-y-14">
				{ledger.map((project) => {
					const TechIcon = project.icon;
					const isFeatured = Boolean(project.featured);

					return (
						<article
							key={project.title}
							data-project-card
							className={`relative group flex flex-col ${isFeatured ? 'md:col-span-2' : ''}`}
						>
							{/* Entry stamp tag */}
							<span className="absolute -top-4 -left-1 md:left-2 font-mono text-[10px] md:text-xs uppercase tracking-widest bg-coffeeBean border-2 border-cornsilk/30 text-royalGold px-2 py-0.5 rotate-[-2deg] z-20">
								Blueprint No. {project.entryNo}
							</span>

							<div
								className={`relative flex-1 bg-charcoalBrown/95 border-2 flex flex-col justify-between shadow-[8px_8px_0_0_rgba(0,0,0,0.85)] hover:shadow-[11px_11px_0_0_rgba(0,0,0,0.9)] hover:-translate-x-[2px] hover:-translate-y-[2px] transition-all duration-300 ease-out overflow-hidden ${
									isFeatured ? 'border-royalGold/55 md:grid md:grid-cols-[1.05fr_1fr]' : 'border-cornsilk/25'
								}`}
							>
								{/* Engraved Atelier Blueprint Plate */}
								<div
									className={`relative bg-[#231719] overflow-hidden border-dashed border-cornsilk/15 ${
										isFeatured
											? 'aspect-[24/11] md:aspect-auto md:h-full border-b-2 md:border-b-0 md:border-r-2'
											: 'aspect-[24/11] w-full border-b-2'
									}`}
								>
									<ProjectBlueprint kind={project.blueprint} />
									<div className="absolute top-3 right-3 z-10 p-1.5 bg-coffeeBean border-2 border-cornsilk/25">
										<TechIcon className="w-4 h-4 text-sandyClay group-hover:text-royalGold transition-colors" aria-hidden="true" />
									</div>
								</div>

								<div className="flex flex-col justify-between flex-1">
									{/* Header */}
									<div className="p-5 md:p-6 border-b-2 border-dashed border-cornsilk/15">
										<div className="flex flex-wrap items-center justify-between gap-2 mb-3">
											<span className="inline-block font-mono text-[10px] font-bold tracking-wider text-charcoalBrown bg-sandyClay px-2 py-0.5 uppercase border border-[#181615]">
												{project.category}
											</span>
											<span className="font-mono text-[11px] text-mutedTeal uppercase tracking-wider">
												Role: {project.role}
											</span>
										</div>
										<h3 className="font-mono text-lg md:text-xl font-bold uppercase tracking-wide text-cornsilk group-hover:text-royalGold transition-colors duration-200">
											{project.title}
										</h3>
									</div>

									{/* Body */}
									<div className="p-5 md:p-6 flex-grow flex flex-col justify-between gap-5">
										<p className="text-cornsilk/85 text-sm md:text-[15px] leading-relaxed font-serif">
											{project.description}
										</p>
										<ul aria-label={`${project.title} stack`} className="flex flex-wrap gap-2">
											{project.stack.map((tech) => (
												<li
													key={tech}
													className="font-mono text-[11px] uppercase tracking-wider border-2 border-cornsilk/25 bg-coffeeBean/60 text-cornsilk/80 px-2.5 py-1"
												>
													{tech}
												</li>
											))}
										</ul>
									</div>

									{/* Footer — non-link deployment status stamp */}
									<div className="flex items-center justify-between gap-3 text-xs font-mono border-t-2 border-dashed border-cornsilk/15 px-5 py-4 md:px-6 bg-coffeeBean/55">
										<span className="inline-flex items-center gap-2 uppercase tracking-wider text-drySage">
											{isFeatured ? (
												<Layers className="w-3.5 h-3.5 text-mutedTeal shrink-0" aria-hidden="true" />
											) : (
												<ServerOff className="w-3.5 h-3.5 text-cinnamonWood shrink-0" aria-hidden="true" />
											)}
											{project.statusLabel}
										</span>
										<span
											className={`font-mono text-[10px] uppercase tracking-widest border px-2 py-0.5 ${
												isFeatured
													? 'text-royalGold border-royalGold/50 bg-charcoalBrown'
													: 'text-cornsilk/65 border-cornsilk/20'
											}`}
										>
											{project.archiveStamp}
										</span>
									</div>
								</div>

								{/* Corner brass rivet accents */}
								<span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-royalGold/60 rounded-full z-10" aria-hidden="true" />
								<span className="absolute bottom-1.5 left-1.5 w-1.5 h-1.5 bg-royalGold/60 rounded-full z-10" aria-hidden="true" />
							</div>
						</article>
					);
				})}
			</div>
		</section>
	);
}
