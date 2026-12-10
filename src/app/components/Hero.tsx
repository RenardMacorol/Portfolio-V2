'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Scroll, Compass, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function Hero() {
	const [chamberView, setChamberView] = useState(false);
	const badgeRef = useRef<HTMLDivElement>(null);
	const headlineRef = useRef<HTMLHeadingElement>(null);
	const bodyRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const mm = gsap.matchMedia();
		mm.add('(prefers-reduced-motion: no-preference)', () => {
			const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
			tl.from(badgeRef.current, { opacity: 0, y: 12, duration: 0.5 })
				.from(
					headlineRef.current?.querySelectorAll('[data-line]') ?? [],
					{ opacity: 0, y: 18, duration: 0.55, stagger: 0.1 },
					'-=0.25',
				)
				.from(bodyRef.current, { opacity: 0, y: 10, duration: 0.45 }, '-=0.2');
			return () => tl.kill();
		});
		return () => mm.revert();
	}, []);

	return (
		<section
			id="about"
			className="relative min-h-[88vh] flex items-center justify-center px-6 py-12 overflow-hidden"
		>
			<div
				className={`relative z-10 w-full mx-auto transition-all duration-300 ease-out border-2 border-cornsilk/25 bg-charcoalBrown/85 shadow-[8px_8px_0_0_rgba(0,0,0,0.85)] rounded-none ${
					chamberView ? 'max-w-xl p-5 md:p-6' : 'max-w-2xl p-6 md:p-10'
				}`}
			>
				{/* Corner brass rivets */}
				<span className="absolute top-2 left-2 w-1.5 h-1.5 rounded-full bg-royalGold/70" aria-hidden="true" />
				<span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-royalGold/70" aria-hidden="true" />
				<span className="absolute bottom-2 left-2 w-1.5 h-1.5 rounded-full bg-royalGold/70" aria-hidden="true" />
				<span className="absolute bottom-2 right-2 w-1.5 h-1.5 rounded-full bg-royalGold/70" aria-hidden="true" />

				{/* Ledger Top Bar */}
				<div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b-2 border-dashed border-cornsilk/15">
					<div ref={badgeRef}>
						<Badge
							variant="outline"
							className="font-mono text-[11px] uppercase tracking-widest text-royalGold border-2 border-cornsilk/25 bg-coffeeBean rounded-none gap-2 px-2.5 py-1"
						>
							<Compass className="w-3.5 h-3.5 text-mutedTeal" data-icon="inline-start" aria-hidden="true" />
							Backend &amp; Deep Learning Developer
						</Badge>
					</div>

					<button
						type="button"
						onClick={() => setChamberView((v) => !v)}
						aria-expanded={!chamberView}
						className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 border-2 border-cornsilk/20 bg-coffeeBean/90 text-cornsilk/85 hover:border-royalGold hover:text-royalGold shadow-[3px_3px_0_0_rgba(0,0,0,0.8)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royalGold cursor-pointer"
					>
						{chamberView ? (
							<>
								<Eye className="w-3.5 h-3.5 text-royalGold" aria-hidden="true" />
								<span>Show Details</span>
							</>
						) : (
							<>
								<EyeOff className="w-3.5 h-3.5 text-mutedTeal" aria-hidden="true" />
								<span>View Atelier</span>
							</>
						)}
					</button>
				</div>

				{/* Headline */}
				<div className="text-center">
					<p className="font-mono text-[11px] uppercase tracking-[0.22em] text-drySage mb-2">
						Folio 00 // Atelier Archive
					</p>

					<h1
						ref={headlineRef}
						className={`font-serif font-semibold text-cornsilk tracking-tight leading-tight ${
							chamberView ? 'text-2xl md:text-3xl mb-1' : 'text-4xl md:text-5xl mb-5'
						}`}
					>
						<span data-line className="block">
							Welcome to the Atelier. I am
						</span>
						<span data-line className="block text-royalGold italic">
							Renard Macorol
						</span>
					</h1>
				</div>

				{/* Summary & Primary CTAs */}
				{!chamberView && (
					<div ref={bodyRef} className="text-center">
						<p className="font-mono text-[11px] md:text-xs uppercase tracking-[0.18em] text-sandyClay mb-4">
							Backend APIs · Relational Databases · Applied Machine Learning
						</p>
						<p className="font-serif text-base md:text-lg text-cornsilk/85 max-w-xl mx-auto mb-8 leading-relaxed">
							I build dependable backend systems, full-stack web tools, and computer vision models—turning complex workflows and data into clear, working software.
						</p>

						<div className="flex justify-center items-center pt-5 border-t-2 border-dashed border-cornsilk/15">
							<Button
								size="lg"
								nativeButton={false}
								className="gap-2 rounded-none border-2 border-[#181615] bg-mutedTeal text-charcoalBrown font-mono text-xs uppercase tracking-wider font-bold shadow-[3px_3px_0_0_rgba(0,0,0,0.85)] hover:bg-royalGold active:translate-x-[2px] active:translate-y-[2px] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royalGold"
								render={
									<a href="#projects">
										<Scroll className="w-4 h-4" data-icon="inline-start" aria-hidden="true" />
										Browse Projects
									</a>
								}
							/>
						</div>
					</div>
				)}
			</div>
		</section>
	);
}
