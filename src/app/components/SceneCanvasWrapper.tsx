'use client';

import { useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import { Sparkles, Feather } from 'lucide-react';
import SceneCanvasLite from './SceneCanvasLite';

const SceneCanvas = dynamic(() => import('./SceneCanvas'), {
	ssr: false,
	loading: () => <SceneCanvasLite />,
});

type RenderMode = '3d' | 'lite';

interface NetworkInformationLike {
	saveData?: boolean;
	effectiveType?: string;
}

interface NavigatorWithSpecs extends Navigator {
	deviceMemory?: number;
	connection?: NetworkInformationLike;
}

interface CapabilityReport {
	recommendLite: boolean;
	webglAvailable: boolean;
	reason: string;
}

const STORAGE_KEY = 'atelier-scene-mode';
const MODE_EVENT = 'atelier-scene-mode-change';

const SSR_REPORT: CapabilityReport = {
	recommendLite: true,
	webglAvailable: false,
	reason: 'ssr',
};

let cachedClientReport: CapabilityReport | null = null;

function getClientReport(): CapabilityReport {
	if (typeof window === 'undefined') return SSR_REPORT;
	if (cachedClientReport) return cachedClientReport;

	const prefersReducedMotion = window.matchMedia(
		'(prefers-reduced-motion: reduce)',
	).matches;
	if (prefersReducedMotion) {
		cachedClientReport = {
			recommendLite: true,
			webglAvailable: true,
			reason: 'Reduced motion preference active',
		};
		return cachedClientReport;
	}

	const nav = navigator as NavigatorWithSpecs;
	if (nav.connection?.saveData) {
		cachedClientReport = {
			recommendLite: true,
			webglAvailable: true,
			reason: 'Data-saver mode active',
		};
		return cachedClientReport;
	}
	if (
		nav.connection?.effectiveType &&
		['slow-2g', '2g', '3g'].includes(nav.connection.effectiveType)
	) {
		cachedClientReport = {
			recommendLite: true,
			webglAvailable: true,
			reason: 'Conserving bandwidth on slow connection',
		};
		return cachedClientReport;
	}

	const lowMemory =
		typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 4;
	const cores = nav.hardwareConcurrency;
	const lowCores =
		typeof cores === 'number' &&
		(cores <= 2 || (cores <= 4 && (lowMemory || window.innerWidth < 768)));

	if (lowMemory || lowCores) {
		cachedClientReport = {
			recommendLite: true,
			webglAvailable: true,
			reason: 'Optimized for lightweight device specs',
		};
		return cachedClientReport;
	}

	// Probe WebGL hardware acceleration without creating a persistent context
	try {
		const probe = document.createElement('canvas');
		const gl =
			(probe.getContext('webgl2', {
				failIfMajorPerformanceCaveat: true,
			}) as WebGL2RenderingContext | null) ||
			(probe.getContext('webgl', {
				failIfMajorPerformanceCaveat: true,
			}) as WebGLRenderingContext | null);

		if (!gl) {
			cachedClientReport = {
				recommendLite: true,
				webglAvailable: false,
				reason: 'Hardware-accelerated WebGL unavailable',
			};
			return cachedClientReport;
		}

		const maxTex = gl.getParameter(gl.MAX_TEXTURE_SIZE) as number;
		const debugExt = gl.getExtension('WEBGL_debug_renderer_info');
		const rendererName = debugExt
			? String(gl.getParameter(debugExt.UNMASKED_RENDERER_WEBGL) || '')
			: '';

		const isSoftwareRenderer =
			/swiftshader|llvmpipe|softpipe|software|microsoft basic render|mesa offscreen/i.test(
				rendererName,
			);

		const loseExt = gl.getExtension('WEBGL_lose_context');
		loseExt?.loseContext();

		if (isSoftwareRenderer || maxTex < 4096) {
			cachedClientReport = {
				recommendLite: true,
				webglAvailable: true,
				reason: 'Software or low-tier GPU detected',
			};
			return cachedClientReport;
		}

		cachedClientReport = {
			recommendLite: false,
			webglAvailable: true,
			reason: 'Hardware-accelerated 3D ready',
		};
		return cachedClientReport;
	} catch {
		cachedClientReport = {
			recommendLite: true,
			webglAvailable: false,
			reason: 'WebGL probe restricted',
		};
		return cachedClientReport;
	}
}

function subscribeMode(callback: () => void): () => void {
	const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
	const handleMotionChange = () => {
		cachedClientReport = null;
		callback();
	};
	window.addEventListener('storage', callback);
	window.addEventListener(MODE_EVENT, callback);
	mql.addEventListener('change', handleMotionChange);

	return () => {
		window.removeEventListener('storage', callback);
		window.removeEventListener(MODE_EVENT, callback);
		mql.removeEventListener('change', handleMotionChange);
	};
}

function getModeSnapshot(): RenderMode {
	const report = getClientReport();
	let saved: string | null = null;
	try {
		saved = window.localStorage.getItem(STORAGE_KEY);
	} catch {
		saved = null;
	}

	if (saved === '3d' && report.webglAvailable) return '3d';
	if (saved === 'lite') return 'lite';
	return report.recommendLite ? 'lite' : '3d';
}

function getServerModeSnapshot(): RenderMode {
	return 'lite';
}

const emptySubscribe = () => () => {};

export default function SceneCanvasWrapper() {
	const isClient = useSyncExternalStore(
		emptySubscribe,
		() => true,
		() => false,
	);
	const mode = useSyncExternalStore(
		subscribeMode,
		getModeSnapshot,
		getServerModeSnapshot,
	);
	const report = useSyncExternalStore(
		subscribeMode,
		getClientReport,
		() => SSR_REPORT,
	);

	const toggleMode = () => {
		const next: RenderMode = mode === '3d' ? 'lite' : '3d';
		if (next === '3d' && !report.webglAvailable) return;
		try {
			window.localStorage.setItem(STORAGE_KEY, next);
		} catch {
			// Ignore storage errors in restricted browsing modes
		}
		window.dispatchEvent(new Event(MODE_EVENT));
	};

	return (
		<>
			{mode === '3d' ? <SceneCanvas /> : <SceneCanvasLite />}

			{/* Subtle Neo-Brutalist Atelier Renderer Toggle */}
			{isClient && (
				<div className="fixed bottom-4 right-4 z-30">
					<button
						type="button"
						onClick={toggleMode}
						disabled={mode === 'lite' && !report.webglAvailable}
						title={
							mode === 'lite'
								? `${report.reason}. ${report.webglAvailable ? 'Click to switch to 3D Atelier.' : 'WebGL unavailable.'}`
								: 'Running 3D Atelier Chamber. Click to switch to Engraved Lite mode.'
						}
						aria-label={
							mode === '3d'
								? 'Switch Atelier backdrop to lightweight engraved mode'
								: 'Switch Atelier backdrop to full 3D chamber'
						}
						className="group flex items-center gap-2 px-3 py-1.5 bg-coffeeBean/90 border-2 border-cornsilk/25 text-cornsilk/85 font-mono text-[11px] uppercase tracking-wider shadow-[3px_3px_0_0_rgba(0,0,0,0.85)] hover:border-royalGold hover:text-royalGold active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-colors focus-visible:outline-2 focus-visible:outline-royalGold disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
					>
						{mode === '3d' ? (
							<>
								<Sparkles className="w-3.5 h-3.5 text-royalGold" aria-hidden="true" />
								<span>Atelier: 3D</span>
							</>
						) : (
							<>
								<Feather className="w-3.5 h-3.5 text-mutedTeal" aria-hidden="true" />
								<span>Atelier: Lite</span>
							</>
						)}
					</button>
				</div>
			)}
		</>
	);
}
