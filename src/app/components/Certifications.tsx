'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, CheckCircle2 } from 'lucide-react';

if (typeof window !== 'undefined') {
	gsap.registerPlugin(ScrollTrigger);
}

export const CERTIFICATIONS = [
	'Introduction to Scrum Master Training',
	'SQL and Relational Databases 101',
	'Deep Learning Fundamentals',
	'Python 101 for Data Science',
	'Supervised Machine Learning: Regression and Classification',
	'Next.js App Router Fundamentals',
	'React Foundations',
	'Docker Essentials: A Developer Introduction',
	'Postman API Fundamentals Student Expert',
];

export default function CertificationsSection() {
	const sectionRef = useRef<HTMLElement>(null);

	useEffect(() => {
		const mm = gsap.matchMedia();
		mm.add('(prefers-reduced-motion: no-preference)', () => {
			gsap.from('[data-cert-row]', {
				opacity: 0,
				x: -12,
				duration: 0.4,
				stagger: 0.05,
				ease: 'power2.out',
				scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
			});
			return () => ScrollTrigger.getAll().forEach((t) => t.kill());
		});
		return () => mm.revert();
	}, []);

	return (
		<section
			id="certifications"
			ref={sectionRef}
			className="relative py-20 px-6 max-w-6xl mx-auto bg-[repeating-linear-gradient(45deg,rgba(243,233,214,0.025)_0px,rgba(243,233,214,0.025)_1px,transparent_1px,transparent_14px)]"
		>
			{/* Header — matches Experience, Projects, and Skills */}
			<div className="flex items-end justify-between gap-4 mb-16 border-b-4 border-royalGold pb-4">
				<div className="flex items-center gap-4">
					<div className="p-3 border-2 border-cornsilk/30 bg-charcoalBrown rotate-2 shadow-[3px_3px_0_0_rgba(0,0,0,0.85)]">
						<Award className="w-6 h-6 text-royalGold" aria-hidden="true" />
					</div>
					<div>
						<h2 className="font-mono text-2xl md:text-4xl font-black uppercase tracking-tight text-cornsilk">
							Certificates<span className="text-royalGold">.</span>&amp; Training
						</h2>
						<p className="text-xs md:text-sm text-drySage font-mono uppercase tracking-[0.18em] mt-1">
							§ Completed Courses &amp; Verified Credentials
						</p>
					</div>
				</div>
				<span className="hidden sm:inline-block font-mono text-xs font-bold uppercase tracking-widest text-charcoalBrown bg-royalGold px-3 py-1 -rotate-2 shrink-0 border-2 border-[#181615]">
					{CERTIFICATIONS.length} Records
				</span>
			</div>

			{/* Ledger index */}
			<div className="relative bg-charcoalBrown/95 border-2 border-cornsilk/25 shadow-[8px_8px_0_0_rgba(0,0,0,0.85)] overflow-hidden">
				<ul className="divide-y-2 divide-dashed divide-cornsilk/15">
					{CERTIFICATIONS.map((cert, idx) => (
						<li
							key={cert}
							data-cert-row
							className="flex items-center justify-between gap-4 px-5 md:px-6 py-4 hover:bg-coffeeBean/55 transition-colors duration-200 group"
						>
							<div className="flex items-center gap-4 min-w-0">
								<span className="font-mono text-xs text-royalGold shrink-0 w-9 border-2 border-cornsilk/25 text-center py-0.5 bg-coffeeBean">
									{String(idx + 1).padStart(2, '0')}
								</span>
								<p className="font-mono text-sm font-medium uppercase tracking-wide text-cornsilk/90 group-hover:text-royalGold transition-colors duration-200">
									{cert}
								</p>
							</div>
							<span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-mutedTeal shrink-0">
								<CheckCircle2 className="w-4 h-4 text-mutedTeal" aria-hidden="true" />
								<span className="hidden sm:inline">Completed</span>
							</span>
						</li>
					))}
				</ul>

				{/* Corner brass rivet accents */}
				<span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-royalGold/60 rounded-full" aria-hidden="true" />
				<span className="absolute bottom-1.5 left-1.5 w-1.5 h-1.5 bg-royalGold/60 rounded-full" aria-hidden="true" />
			</div>
		</section>
	);
}
