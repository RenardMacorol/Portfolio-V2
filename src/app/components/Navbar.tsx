'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import {
	Compass,
	Feather,
	History,
	FolderGit2,
	Wrench,
	Award,
	Menu,
	MapPin,
	Mail,
} from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import {
	Sheet,
	SheetContent,
	SheetHeader,
	SheetTitle,
	SheetDescription,
	SheetTrigger,
} from '@/components/ui/sheet';

const NAV_LINKS = [
	{ id: 'about', href: '#about', index: '01', label: 'About', icon: Feather },
	{ id: 'experience', href: '#experience', index: '02', label: 'Experience', icon: History },
	{ id: 'projects', href: '#projects', index: '03', label: 'Projects', icon: FolderGit2 },
	{ id: 'skills', href: '#skills', index: '04', label: 'Skills', icon: Wrench },
	{ id: 'certifications', href: '#certifications', index: '05', label: 'Certificates', icon: Award },
];

export default function Navbar() {
	const [open, setOpen] = useState(false);
	const [activeId, setActiveId] = useState('about');
	const navRef = useRef<HTMLElement>(null);
	const progressRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const mm = gsap.matchMedia();
		mm.add('(prefers-reduced-motion: no-preference)', () => {
			gsap.from(navRef.current, {
				y: -24,
				opacity: 0,
				duration: 0.6,
				ease: 'power2.out',
			});
		});
		return () => mm.revert();
	}, []);

	// Track active section and reading progress along the ledger
	useEffect(() => {
		const sectionEls = NAV_LINKS.map((item) => document.getElementById(item.id)).filter(
			(el): el is HTMLElement => Boolean(el),
		);

		const observer = new IntersectionObserver(
			(entries) => {
				const visible = entries
					.filter((e) => e.isIntersecting)
					.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
				if (visible.length > 0) {
					setActiveId(visible[0].target.id);
				}
			},
			{
				rootMargin: '-28% 0px -55% 0px',
				threshold: [0.1, 0.35, 0.6],
			},
		);

		sectionEls.forEach((el) => observer.observe(el));

		const updateProgress = () => {
			const bar = progressRef.current;
			if (!bar) return;
			const maxScroll =
				document.documentElement.scrollHeight - window.innerHeight;
			const ratio =
				maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
			bar.style.transform = `scaleX(${ratio})`;
		};

		updateProgress();
		window.addEventListener('scroll', updateProgress, { passive: true });
		window.addEventListener('resize', updateProgress, { passive: true });

		return () => {
			observer.disconnect();
			window.removeEventListener('scroll', updateProgress);
			window.removeEventListener('resize', updateProgress);
		};
	}, []);

	return (
		<header
			ref={navRef}
			className="sticky top-0 z-50 bg-coffeeBean/95 border-b-4 border-royalGold shadow-[0_6px_0_0_rgba(0,0,0,0.6)]"
		>
			<div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
				{/* Atelier Brand Emblem */}
				<Link
					href="/"
					onClick={() => setOpen(false)}
					className="flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royalGold"
				>
					<span className="relative p-2 border-2 border-cornsilk/30 bg-charcoalBrown shadow-[3px_3px_0_0_rgba(0,0,0,0.85)] group-hover:border-royalGold transition-colors">
						<Compass
							className="w-5 h-5 text-royalGold group-hover:rotate-45 transition-transform duration-300"
							aria-hidden="true"
						/>
						<span
							className="absolute top-0.5 right-0.5 w-1 h-1 rounded-full bg-royalGold/70"
							aria-hidden="true"
						/>
					</span>
					<span className="flex flex-col leading-none">
						<span className="font-serif font-bold text-lg sm:text-xl tracking-tight text-cornsilk group-hover:text-royalGold transition-colors">
							Renard<span className="text-mutedTeal">.dev</span>
						</span>
						<span className="font-mono text-[10px] uppercase tracking-[0.18em] text-drySage mt-0.5">
							Software &amp; AI Archive
						</span>
					</span>
				</Link>

				{/* Desktop Folio Index Navigation */}
				<nav aria-label="Primary" className="hidden lg:flex items-center gap-1.5">
					<ul className="flex items-center gap-1.5">
						{NAV_LINKS.map(({ id, href, index, label, icon: Icon }) => {
							const isActive = activeId === id;
							return (
								<li key={id}>
									<Link
										href={href}
										aria-current={isActive ? 'location' : undefined}
										className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider border-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royalGold ${
											isActive
												? 'bg-charcoalBrown border-royalGold text-royalGold shadow-[2px_2px_0_0_rgba(0,0,0,0.85)]'
												: 'border-transparent text-cornsilk/80 hover:border-cornsilk/25 hover:bg-charcoalBrown/80 hover:text-cornsilk'
										}`}
									>
										<span className="text-mutedTeal font-bold">{index}</span>
										<Icon className="w-3.5 h-3.5 text-sandyClay shrink-0" aria-hidden="true" />
										<span>{label}</span>
									</Link>
								</li>
							);
						})}
					</ul>
				</nav>

				{/* Desktop Direct Mail Stamp + Mobile Drawer Trigger */}
				<div className="flex items-center gap-2.5">
					<a
						href="mailto:macorolrenard023@gmail.com"
						className="group hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-charcoalBrown border-2 border-cornsilk/25 text-cornsilk/90 font-mono text-[11px] uppercase tracking-wider shadow-[3px_3px_0_0_rgba(0,0,0,0.85)] hover:border-royalGold hover:bg-royalGold hover:text-charcoalBrown active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royalGold"
					>
						<Mail className="w-3.5 h-3.5 text-royalGold group-hover:text-charcoalBrown shrink-0 transition-colors" aria-hidden="true" />
						<span>Dispatch</span>
					</a>

					<Sheet open={open} onOpenChange={setOpen}>
						<SheetTrigger
							className={buttonVariants({
								variant: 'outline',
								size: 'icon',
								className:
									'lg:hidden rounded-none border-2 border-cornsilk/25 bg-charcoalBrown text-cornsilk shadow-[3px_3px_0_0_rgba(0,0,0,0.85)] hover:border-royalGold hover:text-royalGold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royalGold',
							})}
							aria-label="Open navigation index"
						>
							<Menu className="w-5 h-5" aria-hidden="true" />
						</SheetTrigger>
						<SheetContent
							side="right"
							className="bg-coffeeBean border-l-4 border-royalGold text-cornsilk p-0 flex flex-col justify-between"
						>
							<div>
								<SheetHeader className="border-b-2 border-dashed border-cornsilk/15 p-5 pr-12">
									<SheetTitle className="font-mono text-sm uppercase tracking-[0.2em] text-royalGold">
										Archive Index
									</SheetTitle>
									<SheetDescription className="font-serif italic text-xs text-drySage">
										Jump to any section of the portfolio
									</SheetDescription>
								</SheetHeader>

								<nav aria-label="Mobile" className="p-4">
									<ul className="space-y-2">
										{NAV_LINKS.map(({ id, href, index, label, icon: Icon }) => {
											const isActive = activeId === id;
											return (
												<li key={id}>
													<Link
														href={href}
														onClick={() => setOpen(false)}
														aria-current={isActive ? 'location' : undefined}
														className={`flex items-center justify-between px-3.5 py-2.5 border-2 font-mono text-xs uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royalGold ${
															isActive
																? 'bg-charcoalBrown border-royalGold text-royalGold shadow-[4px_4px_0_0_rgba(0,0,0,0.85)]'
																: 'bg-charcoalBrown/60 border-cornsilk/20 text-cornsilk/85 hover:border-royalGold hover:text-royalGold'
														}`}
													>
														<span className="flex items-center gap-3">
															<span className="text-mutedTeal font-bold">{index}</span>
															<Icon className="w-4 h-4 text-sandyClay" aria-hidden="true" />
															<span>{label}</span>
														</span>
														{isActive && (
															<span className="text-[10px] text-royalGold">●</span>
														)}
													</Link>
												</li>
											);
										})}
									</ul>
								</nav>
							</div>

							{/* Drawer Colophon Details */}
							<div className="p-5 border-t-2 border-dashed border-cornsilk/15 bg-charcoalBrown/80 space-y-3">
								<p className="font-mono text-[11px] uppercase tracking-wider text-drySage flex items-center gap-2">
									<MapPin className="w-3.5 h-3.5 text-cinnamonWood shrink-0" aria-hidden="true" />
									Caloocan City, Philippines
								</p>
								<a
									href="mailto:macorolrenard023@gmail.com"
									onClick={() => setOpen(false)}
									className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 bg-mutedTeal text-charcoalBrown border-2 border-[#181615] font-mono text-xs font-bold uppercase tracking-wider shadow-[3px_3px_0_0_rgba(0,0,0,0.85)] hover:bg-royalGold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royalGold"
								>
									<Mail className="w-3.5 h-3.5" aria-hidden="true" />
									<span>Send Email</span>
								</a>
							</div>
						</SheetContent>
					</Sheet>
				</div>
			</div>

			{/* Scroll reading progress bar along the bottom edge */}
			<div className="h-[3px] w-full bg-[#181615]" aria-hidden="true">
				<div
					ref={progressRef}
					className="h-full w-full bg-mutedTeal origin-left"
					style={{ transform: 'scaleX(0)' }}
				/>
			</div>
		</header>
	);
}
