'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { History, Shield, Library, Cpu } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

if (typeof window !== 'undefined') {
	gsap.registerPlugin(ScrollTrigger);
}

const experiences = [
	{
		role: 'Programmer Intern',
		org: 'Department of Labor and Employment (DOLE)',
		date: 'Jul 2026 — Present',
		current: true,
		entryNo: '01',
		points: [
			{
				icon: Cpu,
				text: 'Assist with programming, system analysis, testing, debugging, and ongoing updates to internal information systems and digital services.',
			},
			{
				icon: Library,
				text: 'Support database maintenance, application testing, and clear technical and user documentation.',
			},
			{
				icon: Shield,
				text: 'Provide frontline ICT troubleshooting and technical assistance for day-to-day office operations.',
			},
		],
		stack: ['Vue.js', 'SQLite', 'Azure', 'System Analysis', 'Tech Support'],
	},
	{
		role: 'C# Backend Developer (OJT)',
		org: 'Simplevia Technologies Inc.',
		date: '2025',
		current: false,
		entryNo: '02',
		points: [
			{
				icon: Shield,
				text: 'Designed and managed relational MySQL databases to keep client data structured, accurate, and consistent with project requirements.',
			},
			{
				icon: Library,
				text: 'Built C# backend API endpoints and integrated database queries to support core application workflows.',
			},
		],
		stack: ['C#', 'MySQL', 'Relational Databases', 'Backend APIs', 'Git'],
	},
];

export default function Experience() {
	const sectionRef = useRef<HTMLElement>(null);
	const spineRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const mm = gsap.matchMedia();
		mm.add('(prefers-reduced-motion: no-preference)', () => {
			gsap.from(spineRef.current, {
				scaleY: 0,
				transformOrigin: 'top',
				duration: 1,
				ease: 'power2.out',
				scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
			});

			const cards = gsap.utils.toArray<HTMLElement>('[data-exp-card]');
			cards.forEach((card, i) => {
				gsap.from(card, {
					opacity: 0,
					y: 36,
					rotate: i % 2 === 0 ? -1.2 : 1.2,
					duration: 0.6,
					ease: 'power2.out',
					scrollTrigger: { trigger: card, start: 'top 85%' },
					delay: i * 0.1,
				});
			});

			return () => ScrollTrigger.getAll().forEach((t) => t.kill());
		});
		return () => mm.revert();
	}, []);

	return (
		<section
			id="experience"
			ref={sectionRef}
			className="relative py-20 px-6 max-w-6xl mx-auto bg-[repeating-linear-gradient(45deg,rgba(243,233,214,0.025)_0px,rgba(243,233,214,0.025)_1px,transparent_1px,transparent_14px)]"
		>
			{/* Header — brutalist atelier ledger header */}
			<div className="flex items-end justify-between gap-4 mb-16 border-b-4 border-royalGold pb-4">
				<div className="flex items-center gap-4">
					<div className="p-3 border-2 border-cornsilk/30 bg-charcoalBrown rotate-[-2deg] shadow-[3px_3px_0_0_rgba(0,0,0,0.85)]">
						<History className="w-6 h-6 text-mutedTeal" aria-hidden="true" />
					</div>
					<div>
						<h2 className="font-mono text-2xl md:text-4xl font-black uppercase tracking-tight text-cornsilk">
							Work<span className="text-royalGold">.</span>Experience
						</h2>
						<p className="text-xs md:text-sm text-drySage font-mono uppercase tracking-[0.18em] mt-1">
							§ Field Log — Internships &amp; Backend Roles
						</p>
					</div>
				</div>
				<span className="hidden sm:inline-block font-mono text-xs font-bold uppercase tracking-widest text-charcoalBrown bg-royalGold px-3 py-1 rotate-2 shrink-0 border-2 border-[#181615]">
					2 Roles
				</span>
			</div>

			{/* Timeline */}
			<div className="relative pl-8 ml-3 md:ml-4 space-y-14">
				<div
					ref={spineRef}
					className="absolute left-0 top-0 bottom-0 w-1.5 bg-brownBark"
					aria-hidden="true"
				/>

				{experiences.map(({ role, org, date, current, points, stack, entryNo }) => (
					<article key={role} data-exp-card className="relative group">
						{/* Wax-seal node */}
						<div
							aria-hidden="true"
							className={`absolute -left-[41px] top-8 w-6 h-6 rotate-45 border-2 transition-colors ${
								current
									? 'bg-royalGold border-cornsilk shadow-[0_0_0_4px_rgba(199,154,63,0.25)]'
									: 'bg-charcoalBrown border-brownBark group-hover:bg-sandyClay'
							}`}
						/>

						{/* Entry stamp tag */}
						<span className="absolute -top-4 -left-1 md:left-2 font-mono text-[10px] md:text-xs uppercase tracking-widest bg-coffeeBean border-2 border-cornsilk/30 text-royalGold px-2 py-0.5 rotate-[-2deg] z-10">
							Entry No. {entryNo}
						</span>

						<div
							className={`relative bg-charcoalBrown/95 border-2 rounded-none transition-all duration-300 ease-out shadow-[8px_8px_0_0_rgba(0,0,0,0.85)] hover:shadow-[11px_11px_0_0_rgba(0,0,0,0.9)] hover:-translate-x-[2px] hover:-translate-y-[2px] ${
								current ? 'border-mutedTeal/60' : 'border-cornsilk/25'
							}`}
						>
							{/* Header */}
							<div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 p-5 md:p-6 border-b-2 border-dashed border-cornsilk/15">
								<div>
									<h3 className="font-mono text-lg md:text-xl font-bold uppercase tracking-wide text-cornsilk group-hover:text-royalGold transition-colors duration-200">
										{role}
									</h3>
									<p className={`font-serif italic text-sm md:text-base mt-1 ${current ? 'text-mutedTeal' : 'text-sandyClay'}`}>
										{org}
									</p>
								</div>
								<Badge
									variant="outline"
									className="font-mono text-xs rounded-none bg-coffeeBean text-royalGold border-2 border-cornsilk/25 self-start sm:self-auto shrink-0 px-2.5 py-1"
								>
									{date}
								</Badge>
							</div>

							{/* Body */}
							<div className="p-5 md:p-6">
								<ul className="space-y-3 text-cornsilk/85 text-sm md:text-[15px] leading-relaxed">
									{points.map(({ icon: Icon, text }, i) => (
										<li key={i} className="flex items-start gap-3">
											<Icon className="w-4 h-4 text-mutedTeal shrink-0 mt-1" aria-hidden="true" />
											<span>{text}</span>
										</li>
									))}
								</ul>
							</div>

							{/* Footer — stack tags */}
							<ul
								aria-label={`${role} technologies`}
								className="flex flex-wrap gap-2 border-t-2 border-dashed border-cornsilk/15 p-5 md:p-6"
							>
								{stack.map((tech) => (
									<li
										key={tech}
										className="font-mono text-[11px] uppercase tracking-wider rounded-none border-2 border-cornsilk/25 bg-coffeeBean/60 text-cornsilk/80 px-2.5 py-1"
									>
										{tech}
									</li>
								))}
							</ul>

							{/* Corner brass rivet accents */}
							<span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-royalGold/60 rounded-full" aria-hidden="true" />
							<span className="absolute bottom-1.5 left-1.5 w-1.5 h-1.5 bg-royalGold/60 rounded-full" aria-hidden="true" />
						</div>
					</article>
				))}
			</div>
		</section>
	);
}
