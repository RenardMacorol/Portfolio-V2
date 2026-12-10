'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, MapPin, Compass, GitMerge, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

if (typeof window !== 'undefined') {
	gsap.registerPlugin(ScrollTrigger);
}

export default function Footer() {
	const footerRef = useRef<HTMLElement>(null);

	useEffect(() => {
		const mm = gsap.matchMedia();
		mm.add('(prefers-reduced-motion: no-preference)', () => {
			gsap.from(footerRef.current, {
				opacity: 0,
				y: 16,
				duration: 0.55,
				ease: 'power2.out',
				scrollTrigger: { trigger: footerRef.current, start: 'top 95%' },
			});
		});
		return () => mm.revert();
	}, []);

	return (
		<footer
			ref={footerRef}
			className="relative border-t-4 border-royalGold bg-coffeeBean text-cornsilk/85 py-14 px-6"
		>
			<div className="max-w-6xl mx-auto">
				<div className="relative bg-charcoalBrown border-2 border-cornsilk/25 p-6 md:p-8 shadow-[8px_8px_0_0_rgba(0,0,0,0.85)]">
					{/* Corner brass rivets */}
					<span className="absolute top-2 left-2 w-1.5 h-1.5 bg-royalGold/70 rounded-full" aria-hidden="true" />
					<span className="absolute top-2 right-2 w-1.5 h-1.5 bg-royalGold/70 rounded-full" aria-hidden="true" />
					<span className="absolute bottom-2 left-2 w-1.5 h-1.5 bg-royalGold/70 rounded-full" aria-hidden="true" />
					<span className="absolute bottom-2 right-2 w-1.5 h-1.5 bg-royalGold/70 rounded-full" aria-hidden="true" />

					<div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b-2 border-dashed border-cornsilk/15">
						<div>
							<p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mutedTeal mb-1">
								Colophon // Direct Contact
							</p>
							<p className="font-serif text-xl font-semibold text-cornsilk">
								Renard B. Macorol
							</p>
							<p className="text-xs text-drySage mt-1.5 flex items-center gap-1.5 font-mono uppercase tracking-wider">
								<MapPin className="w-3.5 h-3.5 text-cinnamonWood shrink-0" aria-hidden="true" />
								Caloocan City, Philippines
							</p>
						</div>

						<div className="flex flex-wrap items-center gap-3">
							<Button
								size="sm"
								nativeButton={false}
								className="gap-2 rounded-none border-2 border-[#181615] bg-mutedTeal text-charcoalBrown font-mono text-xs uppercase tracking-wider font-bold shadow-[3px_3px_0_0_rgba(0,0,0,0.85)] hover:bg-royalGold active:translate-x-[2px] active:translate-y-[2px] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royalGold"
								render={
									<a href="mailto:macorolrenard023@gmail.com">
										<Mail className="w-3.5 h-3.5" data-icon="inline-start" aria-hidden="true" />
										<span className="lowercase">macorolrenard023@gmail.com</span>
									</a>
								}
							/>
							<Button
								size="sm"
								variant="outline"
								nativeButton={false}
								className="gap-2 rounded-none border-2 border-cornsilk/25 bg-coffeeBean text-cornsilk font-mono text-xs uppercase tracking-wider font-bold shadow-[3px_3px_0_0_rgba(0,0,0,0.85)] hover:border-royalGold hover:bg-royalGold hover:text-charcoalBrown active:translate-x-[2px] active:translate-y-[2px] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royalGold"
								render={
									<a
										href="https://github.com/RenardMacorol"
										target="_blank"
										rel="noopener noreferrer"
									>
										<GitMerge className="w-3.5 h-3.5 text-sandyClay" data-icon="inline-start" aria-hidden="true" />
										<span>GitHub Profile</span>
										<ArrowUpRight className="w-3.5 h-3.5" data-icon="inline-end" aria-hidden="true" />
									</a>
								}
							/>
						</div>
					</div>

					<div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-5 text-xs font-mono uppercase tracking-widest text-drySage">
						<span className="inline-flex items-center gap-2">
							<Compass className="w-3.5 h-3.5 text-royalGold" aria-hidden="true" />
							Atelier Portfolio Archive
						</span>
						<span>© {new Date().getFullYear()} Renard Macorol</span>
					</div>
				</div>
			</div>
		</footer>
	);
}
