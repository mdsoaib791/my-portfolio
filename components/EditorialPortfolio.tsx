'use client'

import { ArrowDownRight, Check, Copy, Menu, Moon, Sun, X } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useState } from 'react'

const EMAIL = 'mdsoaib791@gmail.com'
const THEME_STORAGE_KEY = 'portfolio-theme'

const skillGroups = [
	{
		category: 'frontend',
		title: 'Frontend & Mobile',
		items: [
			'React.js',
			'Next.js',
			'TypeScript',
			'JavaScript (ES6+)',
			'React Native',
			'Expo',
			'Tailwind CSS',
			'shadcn/ui',
			'SCSS',
			'Bootstrap',
			'HTML5',
			'CSS3',
		],
	},
	{
		category: 'arch',
		title: 'Architecture & Build',
		items: [
			'Monorepo',
			'Turborepo',
			'pnpm workspaces',
			'Micro-Frontends',
			'Webpack',
			'Vite',
			'Electron',
			'Babel',
			'NPM',
			'Git / GitHub',
		],
	},
	{
		category: 'design',
		title: 'UI/UX & Design',
		items: [
			'Figma',
			'Adobe XD',
			'Adobe Photoshop',
			'Adobe Illustrator',
			'Design Systems',
			'Wireframing',
			'Responsive & Mobile-First UI',
			'WCAG / ARIA Accessibility',
		],
	},
	{
		category: 'state',
		title: 'State, Data & Real-Time',
		items: [
			'Redux Toolkit',
			'Context API',
			'TanStack Query',
			'Axios / Fetch',
			'Inversify (DI)',
			'SignalR',
			'Socket.io',
			'JWT',
			'NextAuth',
		],
	},
	{
		category: 'ai',
		title: 'AI-Assisted & APIs',
		items: [
			'AI / LLM API Integrations',
			'GitHub Copilot',
			'Claude Code',
			'ChatGPT',
			'Jest',
			'React Testing Library',
		],
	},
]

const projects = [
	{
		id: 'tci',
		title: 'Transcription Certification Institute (TCI)',
		platforms: ['web', 'mobile'],
		badges: ['Web', 'Mobile (iOS & Android)'],
		description:
			'Student and admin dashboards for course, module, and certification-quiz management serving 2k+ active users; centralized API layer with Inversify (DI) and custom hooks removing duplicated fetch logic across 15+ components.',
		details:
			'Student and admin dashboards for course, module, and certification-quiz management serving 2k+ active users; centralized API layer with Inversify (DI), custom hooks removing duplicated fetch logic across 15+ components, TanStack Query + Axios, NextAuth, and memoized tables.',
		tech: [
			'TypeScript',
			'Next.js',
			'React Native',
			'Redux Toolkit',
			'TanStack Query',
			'Axios',
			'Webpack',
			'Inversify',
			'NextAuth',
			'Tailwind CSS',
		],
	},
	{
		id: 'repugen',
		title: 'RepuGen — Healthcare Engagement Platform',
		platforms: ['mobile', 'desktop', 'web'],
		badges: ['Mobile (iOS & Android)', 'Desktop (macOS & Windows)'],
		description:
			'Cross-platform app for medical providers built with React.js, React Native, Expo, Vite, and Electron from a shared codebase; real-time chat via SignalR across Agile/Scrum sprints.',
		details:
			'Cross-platform app for medical providers built with React.js, React Native, Expo, Vite, and Electron from a shared codebase; real-time chat via SignalR across Agile/Scrum sprints.',
		tech: [
			'TypeScript',
			'React.js',
			'React Native',
			'Expo',
			'Vite',
			'Electron',
			'Redux Toolkit',
			'TanStack Query',
			'Axios',
			'Webpack',
			'Inversify',
			'SignalR',
			'shadcn/ui',
			'Tailwind CSS',
		],
	},
	{
		id: 'gmr',
		title: 'GMR Transcription — Mobile App',
		platforms: ['mobile'],
		badges: ['Mobile (iOS & Android)'],
		description:
			'Cross-device mobile app for order tracking using React Native and Expo; efficient REST API handling with Axios and TanStack Query reducing API calls by 40%.',
		details:
			'Cross-device mobile app for order tracking using React Native and Expo; efficient REST API handling with Axios and TanStack Query reducing API calls by 40%.',
		tech: ['TypeScript', 'React Native', 'Expo', 'Redux Toolkit', 'TanStack Query', 'Axios', 'Tailwind CSS'],
	},
]

const navItems = [
	['Skills', 'architecture'],
	['Career', 'career'],
	['Work', 'projects'],
	['Contact', 'contact'],
]

const webProjects = [
	{ domain: 'healthcaredms.com', url: 'https://www.healthcaredms.com/' },
	{ domain: 'nj365urgentcare.com', url: 'https://nj365urgentcare.com/' },
	{ domain: 'divahairlko.com', url: 'https://www.divahairlko.com/' },
	{ domain: 'drsoodaesthetics.com', url: 'https://www.drsoodaesthetics.com/' },
	{ domain: 'firstbittech.com', url: 'https://www.firstbittech.com/' },
	{ domain: 'joinstratosphere.com', url: 'https://www.joinstratosphere.com/' },
	{ domain: 'transcriptioncertificationinstitute.org', url: 'https://www.transcriptioncertificationinstitute.org/' },
	{ domain: 'manehair.com', url: 'https://manehair.com/' },
	{ domain: 'canngenins.com', url: 'https://www.canngenins.com/' },
	{ domain: 'greenfieldins.com', url: 'https://www.greenfieldins.com/' },
	{ domain: 'icinssolutions.com', url: 'https://icinssolutions.com/' },
	{ domain: 'vrcis.com', url: 'https://www.vrcis.com/' },
	{ domain: 'vcindustrycouncil.org', url: 'https://www.vcindustrycouncil.org/' },
	{ domain: 'caionline.org', url: 'https://www.caionline.org/' },
	{ domain: 'rmainsagency.com', url: 'https://www.rmainsagency.com/' },
	{ domain: 'mercuryinsurance.com', url: 'https://www.mercuryinsurance.com/' },
	{ domain: 'essentialcarenyc.com', url: 'https://essentialcarenyc.com/' },
	{ domain: 'jainsuranceagency.com', url: 'https://www.jainsuranceagency.com/' },
	{ domain: 'gmrwebteam.com', url: 'https://www.gmrwebteam.com/' },
	{ domain: 'wellspringhealthservices.com', url: 'https://www.wellspringhealthservices.com/' },
	{ domain: 'klarsonpinw.com', url: 'https://www.klarsonpinw.com/' },
	{ domain: 'smilearizonadentistry.com', url: 'https://www.smilearizonadentistry.com/' },
	{ domain: 'pscdx.com', url: 'https://www.pscdx.com/' },
	{ domain: 'confidantepsychiatryservices.org', url: 'https://www.confidantepsychiatryservices.org/' },
	{ domain: 'jppsychiatry.net', url: 'https://www.jppsychiatry.net/' },
	{ domain: 'jkcounseling.com', url: 'https://jkcounseling.com/' },
	{ domain: 'nstulsa.com', url: 'https://www.nstulsa.com/' },
	{ domain: 'michiganneurologyassociates.com', url: 'https://www.michiganneurologyassociates.com/' },
	{ domain: 'cohamed.com', url: 'https://www.cohamed.com/' },
	{ domain: 'lavkochgaway.com', url: 'https://www.lavkochgaway.com/' },
	{ domain: 'remagin.com', url: 'https://www.remagin.com/' },
	{ domain: 'tampachildrensent.com', url: 'https://www.tampachildrensent.com/' },
	{ domain: 'apexinterventionalpain.com', url: 'https://apexinterventionalpain.com/' },
	{ domain: 'greateratlantapain.com', url: 'https://greateratlantapain.com/' },
	{ domain: 'fccmg.com', url: 'https://www.fccmg.com/' },
	{ domain: 'getwelluc.org', url: 'https://getwelluc.org/' },
	{ domain: 'meturgentcare.com', url: 'https://www.meturgentcare.com/' },
	{ domain: 'zola-vitality.com', url: 'https://www.zola-vitality.com/' },
]

export default function EditorialPortfolio() {
	const [menuOpen, setMenuOpen] = useState(false)
	const [projectFilter, setProjectFilter] = useState('all')
	const [archiveOpen, setArchiveOpen] = useState(false)
	const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null)
	const [copied, setCopied] = useState(false)
	const [activeSection, setActiveSection] = useState('about')
	const [scrollProgress, setScrollProgress] = useState(0)

	useEffect(() => {
		const saved = localStorage.getItem(THEME_STORAGE_KEY)
		const shouldUseDark = saved ? saved === 'dark' : false
		document.documentElement.classList.toggle('dark', shouldUseDark)
	}, [])

	useEffect(() => {
		const sections = document.querySelectorAll<HTMLElement>('.reveal')
		if (!('IntersectionObserver' in window)) {
			sections.forEach((section) => section.classList.add('is-visible'))
			return
		}

		const observer = new IntersectionObserver((entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					entry.target.classList.add('is-visible')
					observer.unobserve(entry.target)
				}
			})
		}, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' })

		sections.forEach((section) => observer.observe(section))
		return () => observer.disconnect()
	}, [])

	useEffect(() => {
		if (!selectedProject && !archiveOpen) return
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				setSelectedProject(null)
				setArchiveOpen(false)
			}
		}
		document.addEventListener('keydown', onKeyDown)
		document.body.style.overflow = 'hidden'
		return () => {
			document.removeEventListener('keydown', onKeyDown)
			document.body.style.overflow = ''
		}
	}, [selectedProject, archiveOpen])

	useEffect(() => {
		const updateScroll = () => {
			const scrollable = document.documentElement.scrollHeight - window.innerHeight
			setScrollProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0)

			const sections = navItems
				.map(([, id]) => document.getElementById(id))
				.filter((section): section is HTMLElement => Boolean(section))
			const current = window.scrollY < 120 ? { id: 'about', distance: 0 } : sections.reduce((closest, section) => {
				const distance = Math.abs(section.getBoundingClientRect().top - 140)
				return distance < closest.distance ? { id: section.id, distance } : closest
			}, { id: 'about', distance: Number.POSITIVE_INFINITY })
			setActiveSection(current.id)
		}

		updateScroll()
		window.addEventListener('scroll', updateScroll, { passive: true })
		return () => window.removeEventListener('scroll', updateScroll)
	}, [])

	const toggleTheme = () => {
		const next = !document.documentElement.classList.contains('dark')
		document.documentElement.classList.toggle('dark', next)
		localStorage.setItem(THEME_STORAGE_KEY, next ? 'dark' : 'light')
	}

	const copyEmail = async () => {
		try {
			await navigator.clipboard.writeText(EMAIL)
		} catch {
			const input = document.createElement('textarea')
			input.value = EMAIL
			document.body.appendChild(input)
			input.select()
			document.execCommand('copy')
			input.remove()
		}
		setCopied(true)
		window.setTimeout(() => setCopied(false), 2000)
	}

	const closeMenu = () => setMenuOpen(false)

	return (
		<>
			<header className="sticky top-0 z-40 border-b border-border-warm/70 bg-paper/90 backdrop-blur-xl dark:border-dark-border/70 dark:bg-dark-canvas/90">
				<div className="absolute inset-x-0 bottom-0 h-px bg-transparent">
					<div className="h-px bg-accent transition-[width] duration-150 dark:bg-accent-dark" style={{ width: `${scrollProgress}%` }} />
				</div>
				<nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8" aria-label="Primary navigation">
					<a href="#top" className="text-lg font-semibold tracking-tight text-ink transition hover:text-accent dark:text-white dark:hover:text-accent-dark" onClick={closeMenu}>soaib.</a>

					<div className="nav-pill hidden items-center gap-1 rounded-full border border-border-warm bg-white/70 p-1.5 text-sm font-medium text-ink-muted md:flex dark:border-dark-border dark:bg-dark-surface/50 dark:text-slate-300">
						{navItems.map(([label, id]) => (
							<a key={id} href={`#${id}`} aria-current={activeSection === id ? 'location' : undefined} className={`nav-link rounded-full px-4 py-2 transition hover:text-ink dark:hover:text-white ${activeSection === id ? 'is-active bg-paper text-ink dark:bg-white/10 dark:text-white' : ''}`}>{label}</a>
						))}
					</div>

					<div className="flex items-center gap-2.5">
						<button type="button" onClick={toggleTheme} aria-label="Toggle light and dark mode" className="inline-flex h-10 items-center gap-2 rounded-full border border-border-warm bg-white px-4 text-xs font-medium text-ink transition hover:border-ink dark:border-dark-border dark:bg-dark-surface/70 dark:text-slate-200 dark:hover:border-slate-500">
							<Sun className="hidden h-4 w-4 dark:block" />
							<Moon className="h-4 w-4 dark:hidden" />
							<span className="hidden sm:inline"><span className="dark:hidden">Dark mode</span><span className="hidden dark:inline">Light mode</span></span>
						</button>
						<button type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label="Toggle navigation" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-warm bg-white text-ink md:hidden dark:border-dark-border dark:bg-dark-surface dark:text-slate-200">
							{menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
						</button>
					</div>
				</nav>

				{menuOpen && (
					<div id="mobile-navigation" className="border-t border-border-warm bg-paper px-4 py-4 md:hidden dark:border-dark-border dark:bg-dark-canvas">
						<div className="flex flex-col gap-3 text-sm font-medium">
							{navItems.map(([label, id]) => (
								<a key={id} href={`#${id}`} onClick={closeMenu} className="py-1 text-ink-muted dark:text-slate-300">{label}</a>
							))}
						</div>
					</div>
				)}
			</header>

			<main id="top" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-0">
				<section id="about" className="hero-section py-6 sm:py-8">
					<div className="hero-banner grid gap-5 lg:grid-cols-[minmax(0,1fr)_18.75rem]">
						<div className="hero-copy-card rounded-3xl border border-border-warm bg-white px-7 py-10 sm:px-12 sm:py-14 lg:px-16 lg:py-16 dark:border-dark-border dark:bg-dark-surface">
							<div className="availability-pill mb-7 inline-flex items-center gap-3 text-sm text-ink-muted dark:text-slate-400">
								<span className="availability-dot h-2.5 w-2.5 rounded-full bg-lime-500" />Open to Senior Frontend &amp; Design Engineer roles
							</div>
							<h1 className="hero-title text-4xl font-semibold leading-[1.04] tracking-[-0.05em] sm:text-6xl lg:text-7xl">
								Design-minded.<br /><span className="hero-accent">Engineering-led.</span>
							</h1>
							<p className="mt-8 max-w-2xl text-base leading-[1.8] text-ink-muted sm:text-lg dark:text-slate-300">
								I’m <strong className="font-semibold text-ink dark:text-white">Md Soaib Ansari</strong>. For 5+ years I’ve shipped scalable web, iOS, Android, macOS and Windows apps, bridging Figma product design with enterprise frontend architecture: monorepos, micro-frontends and AI-assisted workflows.
							</p>
							<div className="mt-8 flex flex-wrap items-center gap-3.5">
								<a href="#projects" className="hero-primary inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-white transition hover:bg-accent dark:bg-lime-300 dark:text-dark-canvas dark:hover:bg-lime-200">
									View selected work <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
								</a>
								<button type="button" onClick={copyEmail} className="hero-secondary inline-flex items-center gap-2 rounded-full border border-border-warm bg-transparent px-5 py-3 text-sm font-medium text-ink transition hover:border-ink dark:border-dark-border dark:text-slate-100 dark:hover:border-slate-500">
									{copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}{copied ? 'Copied!' : 'Copy email'}
								</button>
							</div>
						</div>
						<aside className="hero-profile-card rounded-3xl p-8 text-white sm:p-9" aria-label="Profile snapshot">
							<div className="hero-monogram font-mono text-7xl font-medium leading-none tracking-[-0.08em]">SA</div>
							<div className="hero-profile-copy">
								<h2 className="text-2xl font-semibold leading-[1.15] tracking-tight">From first sketch to shipped product.</h2>
								<p className="mt-4 text-sm leading-relaxed text-white/85">Thoughtful interfaces, backed by systems that scale.</p>
							</div>
							<div className="hero-profile-facts border-t border-white/50 pt-5 text-sm">
								<p>Patna, India</p>
								<p className="mt-1">Web · Mobile · Desktop</p>
							</div>
						</aside>
					</div>

					<div className="stats-grid mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
						{[
							['5+ Yrs', 'Experience'],
							['~3.2s → ~1.4s', 'Dashboard Load Time'],
							['40%', 'Fewer Redundant API Calls'],
							['20–40%', 'Bundle Reduction'],
						].map(([value, label], index) => (
							<div key={label} className="stats-item rounded-3xl border border-border-warm bg-white p-5 sm:p-6 dark:border-dark-border dark:bg-dark-surface">
								<div className={`font-mono font-semibold tracking-tight text-ink dark:text-white ${index === 1 ? 'text-xl sm:text-2xl text-accent dark:text-accent-dark' : 'text-2xl sm:text-3xl'}`}>{value}</div>
								<div className="mt-1 text-xs text-ink-muted sm:text-sm dark:text-slate-400">{label}</div>
							</div>
						))}
					</div>
				</section>

				<section id="architecture" className="reveal section-block py-16 sm:py-20">
					<div className="section-heading mb-8">
						<h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Skills &amp; tech stack</h2>
						<p className="mt-3 text-base text-ink-muted dark:text-slate-400">What I use to take a product from design to release.</p>
					</div>
					<div className="grid gap-5 sm:grid-cols-2">
						{skillGroups.map((group) => (
							<div key={group.category} className={`hairline-card skill-card rounded-3xl border border-border-warm bg-white p-6 sm:p-8 dark:border-dark-border dark:bg-dark-surface ${group.category === 'ai' ? 'sm:col-span-2' : ''}`}>
								<h3 className="text-lg font-semibold tracking-tight text-accent dark:text-accent-dark">{group.title}</h3>
								<div className="mt-4 flex flex-wrap gap-2">
									{group.items.map((item) => <span key={item} className="skill-tag rounded-full border border-border-warm px-3 py-1.5 text-xs font-medium text-ink-muted dark:border-dark-border dark:text-slate-200">{item}</span>)}
								</div>
								{group.category === 'ai' && <p className="mt-4 text-sm leading-relaxed text-ink-muted dark:text-slate-400">Daily AI-assisted engineering for code generation, refactoring, test writing, debugging and faster PR reviews, while maintaining strict architectural standards.</p>}
							</div>
						))}
					</div>
				</section>

				<section id="career" className="reveal section-block py-16 sm:py-20">
					<div className="mb-10">
						<h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Three roles, one team</h2>
						<p className="mt-3 text-base text-ink-muted dark:text-slate-400">FirstBit Digital Technologies · Patna · Full-time · 2 promotions (Dec 2021 – Present)</p>
					</div>
					<div className="grid gap-8 md:grid-cols-3">
						{[
							['Junior UI/UX Designer', 'Dec 2021 – 2023', 'Created wireframes, mockups and pixel-perfect UI designs in Figma, Photoshop and Illustrator. Built responsive interfaces with HTML5, CSS3, SCSS, Bootstrap, JavaScript and React.js.'],
							['UI/UX Designer', '2023 – 2026', 'Owned end-to-end UI/UX design, design systems and prototypes in Figma and Adobe XD. Translated designs into reusable React.js, Next.js, Tailwind CSS and shadcn/ui component libraries, and collaborated in Agile sprints to improve usability and Core Web Vitals.'],
							['Mobile App Developer', '2026 – Present', 'Leading end-to-end engineering and UI/UX delivery for web, mobile and desktop apps. Architecting monorepo (Turborepo, pnpm workspaces) and micro-frontend setups with React.js, Next.js, React Native, Expo, Vite, Electron, AI/LLM APIs, Copilot and Claude Code.'],
						].map(([role, period, copy], index) => (
							<article key={role} className={`career-role ${index === 2 ? 'is-current' : ''}`}>
								<div className="career-period">{period}</div>
								<h3 className="mt-5 text-xl font-semibold tracking-tight">{role}</h3>
								<p className="mt-4 text-sm leading-relaxed text-ink-muted dark:text-slate-400">{copy}</p>
							</article>
						))}
					</div>
					<div className="education-card mt-12 flex flex-col justify-between gap-2 border-t border-border-warm pt-5 sm:flex-row sm:items-center dark:border-dark-border"><h3 className="text-sm font-medium">Jawaharlal Nehru Technological University, Hyderabad</h3><span className="font-mono text-xs text-ink-muted dark:text-slate-400">Education · 2014 – 2018</span></div>
				</section>

				<section id="projects" className="reveal section-block py-16 sm:py-20">
					<div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
						<div><h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Selected work</h2></div>
						<div className="flex flex-wrap gap-2">
							{[
								['all', 'All'],
								['web', 'Web'],
								['mobile', 'Mobile (iOS/Android)'],
								['desktop', 'Desktop'],
							].map(([value, label]) => (
								<button key={value} type="button" aria-pressed={projectFilter === value} onClick={() => setProjectFilter(value)} className={`rounded-full border px-4 py-2 text-xs font-medium transition ${projectFilter === value ? 'border-lime-300 bg-lime-300 text-dark-canvas' : 'border-border-warm bg-transparent text-ink-muted hover:border-ink dark:border-dark-border dark:text-slate-300 dark:hover:border-slate-500'}`}>{label}</button>
							))}
						</div>
					</div>
					<div className="grid gap-6">
						{projects.filter((project) => projectFilter === 'all' || project.platforms.includes(projectFilter)).map((project) => (
							<article key={project.id} className="project-card hairline-card grid overflow-hidden rounded-3xl border border-border-warm bg-white dark:border-dark-border dark:bg-dark-surface md:grid-cols-2">
								<div className="project-copy flex flex-col justify-between p-6 sm:p-8 lg:p-10">
									<div>
										<div className="flex flex-wrap gap-2 font-mono text-[10px] uppercase tracking-wider text-accent dark:text-accent-dark">{project.badges.map((badge) => <span key={badge}>{badge}</span>)}</div>
										<h3 className="mt-5 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">{project.title}</h3>
										<p className="mt-4 text-sm leading-relaxed text-ink-muted dark:text-slate-300">{project.description}</p>
									</div>
									<div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border-warm pt-5 dark:border-dark-border">
										<span className="font-mono text-[11px] text-ink-muted dark:text-slate-400">{project.tech.slice(0, 3).join(' · ')}</span>
										<button type="button" onClick={() => setSelectedProject(project)} className="project-detail-button inline-flex items-center gap-1.5 text-sm font-medium">View details <ArrowDownRight className="h-4 w-4" aria-hidden="true" /></button>
									</div>
								</div>
								<div className={`project-visual project-visual--${project.id}`} aria-hidden="true">
									<div className="project-window">
										<div className="project-window-bar"><i /><i /><i /></div>
										<div className="project-window-body">
											<div className="project-window-sidebar"><i /><i /><i /><i /></div>
											<div className="project-window-main">
												<span className="project-window-title" />
												<div className="project-metrics"><i /><i /><i /></div>
												<div className="project-chart"><i /><i /><i /><i /><i /><i /><i /></div>
											</div>
										</div>
									</div>
									<div className="project-phone"><i /><span /><span /><span /></div>
								</div>
							</article>
						))}
					</div>

					{projectFilter !== 'web' && (
						<div className="mt-8 mb-6">
							<button type="button" onClick={() => setArchiveOpen(true)} className="inline-flex items-center gap-2 rounded-full border border-border-warm px-4 py-2.5 text-xs font-semibold text-ink transition hover:border-lime-300 hover:text-accent dark:border-dark-border dark:text-slate-100 dark:hover:text-accent-dark">
								View 38 Responsive Websites <span aria-hidden="true">↗</span>
							</button>
						</div>
					)}

					{(projectFilter === 'web') && (
						<div className="mt-12">
							<div className="mb-6 flex items-end justify-between gap-4">
								<div>
									<div className="font-mono text-xs uppercase tracking-widest text-accent dark:text-accent-dark">Web Design Archive</div>
									<h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">38 Responsive Websites</h3>
								</div>
								<span className="hidden font-mono text-xs text-ink-muted sm:block dark:text-slate-400">Selected client work</span>
							</div>
							<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
								{webProjects.map((project) => (
									<a key={project.domain} href={project.url} target="_blank" rel="noopener noreferrer" className="hairline-card group overflow-hidden rounded-2xl border border-border-warm bg-white dark:border-dark-border dark:bg-dark-surface" aria-label={`Visit ${project.domain}`}>
										<div className="relative aspect-16/10 overflow-hidden bg-slate-100 dark:bg-dark-canvas">
											<Image src={`/projects/${project.domain}.jpg`} alt={`Screenshot of ${project.domain}`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-105" />
										</div>
										<div className="flex items-center justify-between gap-3 border-t border-border-warm px-4 py-3 dark:border-dark-border">
											<span className="truncate text-xs font-semibold">{project.domain}</span>
											<span className="text-accent dark:text-accent-dark">↗</span>
										</div>
									</a>
								))}
							</div>
						</div>
					)}
				</section>

				<section id="contact" className="reveal py-16 sm:py-24">
					<div className="contact-panel rounded-3xl p-7 sm:p-10 lg:p-14">
						<h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">Let’s work together.</h2>
						<p className="contact-copy mt-5 max-w-xl text-base leading-relaxed">Open to Senior Frontend Engineer, Design Engineer and cross-platform product opportunities, remote or relocation.</p>
						<div className="contact-links mt-10 grid gap-x-12 sm:grid-cols-2">
							<div className="contact-link-row flex items-center justify-between gap-4"><a href={`mailto:${EMAIL}`}>{EMAIL} <span aria-hidden="true">↗</span></a><button type="button" onClick={copyEmail}>{copied ? 'Copied' : 'Copy'}</button></div>
							<div className="contact-link-row"><a href="tel:+917020081640">+91 7020081640 <span aria-hidden="true">↗</span></a></div>
							<div className="contact-link-row"><a href="https://www.linkedin.com/in/md-soaib-ansari/" target="_blank" rel="noopener noreferrer">linkedin.com/in/md-soaib-ansari <span aria-hidden="true">↗</span></a></div>
							<div className="contact-link-row"><a href="https://github.com/mdsoaib791" target="_blank" rel="noopener noreferrer">github.com/mdsoaib791 <span aria-hidden="true">↗</span></a></div>
						</div>
						<div className="mt-8 text-sm">Patna, Bihar, India</div>
					</div>
				</section>
			</main>

			<footer className="site-footer mx-auto flex max-w-5xl flex-col gap-2 border-t border-border-warm px-4 py-7 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 dark:border-dark-border dark:text-slate-400"><span>© 2026 Md Soaib Ansari</span><span>Patna, Bihar, India</span></footer>

			{selectedProject && (
				<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProject(null) }}>
					<div role="dialog" aria-modal="true" aria-labelledby="project-modal-title" className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border-warm bg-white p-6 shadow-2xl sm:p-8 dark:border-dark-border dark:bg-dark-surface">
						<button type="button" onClick={() => setSelectedProject(null)} aria-label="Close modal" className="absolute right-4 top-4 rounded-full border border-border-warm p-2 text-ink-muted hover:text-ink dark:border-dark-border dark:text-slate-400 dark:hover:text-white"><X className="h-4 w-4" /></button>
						<div className="flex flex-wrap gap-1.5 font-mono text-[10px] uppercase tracking-wider text-accent dark:text-accent-dark">{selectedProject.badges.map((badge) => <span key={badge} className="rounded bg-accent/10 px-2 py-0.5 dark:bg-accent-dark/15">{badge}</span>)}</div>
						<h3 id="project-modal-title" className="mt-3 pr-10 text-2xl font-semibold">{selectedProject.title}</h3>
						<p className="mt-3 text-sm leading-relaxed text-ink-muted dark:text-slate-300">{selectedProject.details}</p>
						<div className="mt-5"><div className="font-mono text-[11px] uppercase tracking-widest text-ink-muted dark:text-slate-400">Tech Stack</div><div className="mt-2.5 flex flex-wrap gap-2">{selectedProject.tech.map((item) => <span key={item} className="rounded border border-border-warm bg-paper px-2.5 py-1 text-xs font-medium dark:border-dark-border dark:bg-dark-canvas">{item}</span>)}</div></div>
					</div>
				</div>
			)}

			{archiveOpen && (
				<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setArchiveOpen(false) }}>
					<div role="dialog" aria-modal="true" aria-labelledby="archive-modal-title" className="relative flex max-h-[85vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-border-warm bg-white shadow-2xl dark:border-dark-border dark:bg-dark-surface">
						<div className="relative border-b border-border-warm px-5 py-5 pr-14 sm:px-8 sm:py-6 dark:border-dark-border">
							<button type="button" onClick={() => setArchiveOpen(false)} aria-label="Close modal" className="absolute right-4 top-4 rounded-full border border-border-warm p-2 text-ink-muted hover:text-ink dark:border-dark-border dark:text-slate-400 dark:hover:text-white"><X className="h-4 w-4" /></button>
							<h3 id="archive-modal-title" className="text-xl font-semibold sm:text-2xl">Web Design Archive</h3>
							<p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted dark:text-slate-300">A curated collection of 38 responsive websites designed and developed for various clients.</p>
						</div>
						<div className="overflow-y-auto p-4 sm:p-6">
							<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
								{webProjects.map((project) => (
									<a key={project.domain} href={project.url} target="_blank" rel="noopener noreferrer" className="group relative block overflow-hidden rounded-2xl border border-border-warm bg-white dark:border-dark-border dark:bg-dark-surface" aria-label={`Visit ${project.domain}`}>
										<div className="relative aspect-16/10 overflow-hidden bg-slate-100 dark:bg-dark-canvas">
											<Image src={`/projects/${project.domain}.jpg`} alt={`Screenshot of ${project.domain}`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-105" />
										</div>
										<div className="flex items-center justify-between gap-3 border-t border-border-warm px-4 py-3 dark:border-dark-border">
											<span className="truncate text-xs font-semibold">{project.domain}</span>
											<span className="text-accent dark:text-accent-dark">↗</span>
										</div>
									</a>
								))}
							</div>
						</div>
					</div>
				</div>
			)}
		</>
	)
}
