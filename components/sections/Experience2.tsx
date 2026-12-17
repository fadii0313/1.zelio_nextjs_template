'use client'
import { ReactNode, useState } from 'react'

interface ExperienceItem {
	id: string
	company: string
	shortLocation: string
	period: string
	role: string
	highlights: ReactNode[]
	stack: string[]
	iconClass: string
}

const experiences: ExperienceItem[] = [
	{
		id: 'epads',
		company: 'EPads (PPRA) — National E-Procurement',
		shortLocation: 'Islamabad, Pakistan',
		period: 'Mar 2025 – Present',
		role: 'Back-End Engineer',
		highlights: [
			<>
				Develop and maintain scalable backend modules using <span className="text-secondary-2">ASP.NET Core MVC</span> and <span className="text-secondary-2">Web API</span> — platform serves <strong className="text-primary-2">9,800+ agencies</strong>, <strong className="text-primary-2">43,000+ vendors</strong>, and <strong className="text-primary-2">526,000+ transactions (Rs. 1,408B)</strong> in FY 2024-25.
			</>,
			<>
				Optimized stored procedures and SQL Server queries, achieving a <strong className="text-primary-2">60–80% reduction</strong> in query execution time, significantly improving system stability under production load.
			</>,
			<>
				Integrated B2B and C2C third-party APIs (<span className="text-secondary-2">FBR, NADRA, SECP, PEC</span>) enabling real-time data verification and seamless cross-system exchange at national scale.
			</>,
			<>
				Collaborated with Angular frontend teams across departments, maintaining consistent API contracts and clear technical documentation.
			</>,
			<>
				Created and maintained API specs, database schemas, and system flowcharts — enabling distributed team onboarding and long-term maintainability.
			</>,
		],
		stack: ['ASP.NET Core MVC', 'C#', 'Web API', 'SQL Server', 'Stored Procedures', 'Angular', 'Git', 'IIS'],
		iconClass: 'ri-government-fill',
	},
	{
		id: 'komatsu',
		company: 'Komatsu Pakistan Soft (Pvt.) Ltd.',
		shortLocation: 'Islamabad, Pakistan',
		period: 'Jan 2023 – Feb 2025',
		role: 'Associate Software Engineer',
		highlights: [
			<>
				Led end-to-end development of a <strong className="text-primary-2">CPQ (Configure, Price, Quote)</strong> solution — streamlined product configuration, pricing, and quote generation; integrated third-party platforms.
			</>,
			<>
				Optimized <span className="text-secondary-2">SQL queries</span> and database architecture, improving system response times and reliability under production load.
			</>,
			<>
				Reduced manual testing cycles by implementing <strong className="text-primary-2">automation scripts</strong> and conducting thorough QA for bug-free releases.
			</>,
			<>
				Mentored junior developers and engaged directly with clients to translate business requirements into detailed technical specifications.
			</>,
		],
		stack: ['ASP.NET MVC', 'C#', 'SQL Server', 'Web API', 'AJAX', 'JavaScript', 'jQuery', 'Bootstrap', 'Git'],
		iconClass: 'ri-settings-5-fill',
	},
	{
		id: 'appinsnap',
		company: 'App in Snap (Pvt.) Ltd.',
		shortLocation: 'Islamabad, Pakistan',
		period: 'Jan 2021 – Dec 2022',
		role: 'Software Developer → Intern',
		highlights: [
			<>
				Built and maintained responsive web applications in <span className="text-secondary-2">C#, ASP.NET, HTML/CSS, and jQuery</span>; resolved front-end/back-end integration issues in Agile sprint cycles.
			</>,
			<>
				Managed version control with Git, executed unit tests, and maintained technical documentation across the development lifecycle.
			</>,
		],
		stack: ['C#', 'ASP.NET', 'SQL', 'HTML', 'CSS', 'jQuery', 'Git'],
		iconClass: 'ri-code-box-fill',
	},
	{
		id: 'freelance',
		company: 'Freelance & Global Consulting',
		shortLocation: 'UK • USA • Pakistan Clients',
		period: 'International Consulting',
		role: 'Freelance Back-End & Integration Consultant',
		highlights: [
			<>
				<strong className="text-primary-2">GCUK Security Group</strong> (<a href="https://gpcs.uk/" target="_blank" rel="noopener noreferrer" className="text-secondary-2 text-decoration-underline">gpcs.uk</a>) — Delivered client platform solution for a UK-based security group.
			</>,
			<>
				<strong className="text-primary-2">ACC Energy API Integration</strong> — Built third-party <span className="text-secondary-2">ACC Energy API</span> integration for UK and local client workflows.
			</>,
			<>
				<strong className="text-primary-2">System Castle (USA)</strong> — Technical consulting for a US-based company covering hiring, recruitment, and documentation processes.
			</>,
		],
		stack: ['RESTful APIs', 'ACC Energy API', 'UK Client Delivery', 'USA Consulting', 'Hiring & Docs Process'],
		iconClass: 'ri-global-line',
	},
]

export default function Experience2() {
	const [selectedId, setSelectedId] = useState<string>('epads')
	const current = experiences.find((item) => item.id === selectedId) || experiences[0]

	return (
		<>
			<section id="portfolio" className="section-experience pt-5">
				<div className="container">
					<div className="rounded-3 border border-1 position-relative overflow-hidden">
						<div className="box-linear-animation position-relative z-1">
							<div className="p-lg-8 p-md-6 p-3 position-relative z-1">
								<div className="d-flex align-items-center">
									<svg className="text-primary-2 me-2" xmlns="http://www.w3.org/2000/svg" width={5} height={6} viewBox="0 0 5 6" fill="none">
										<circle cx="2.5" cy={3} r="2.5" fill="#A8FF53" />
									</svg>
									<span className="text-linear-4 d-flex align-items-center"> Professional Experience </span>
								</div>
								<h3>
									5+
									<span className="text-300"> years of </span>
									Back-End
									<span className="text-300">
										{' '}.NET <br />
										&amp; enterprise SQL delivery
									</span>
								</h3>
								<div className="row mt-5">
									<div className="col-lg-4">
										<div className="d-flex flex-column gap-2">
											{experiences.map((exp) => {
												const isActive = exp.id === selectedId
												return (
													<button
														key={exp.id}
														type="button"
														onClick={() => setSelectedId(exp.id)}
														className={`technology border rounded-3 p-3 text-start bg-transparent ${isActive ? 'border-primary-2' : 'border-1'}`}
														style={{
															borderColor: isActive ? 'var(--tc-theme-primary-2)' : undefined,
															borderLeftWidth: isActive ? '4px' : undefined,
															cursor: 'pointer',
														}}
													>
														<div className="d-flex align-items-center gap-2">
															<div className="icon-shape icon-md rounded-2 bg-3 border border-1 flex-shrink-0">
																<i className={`${exp.iconClass} text-primary-2 fs-5`} />
															</div>
															<div className="d-flex flex-column ms-2">
																<h5 className="mb-1 fs-6">{exp.company}</h5>
																<span className="text-300 fs-7 font-monospace">{exp.period}</span>
															</div>
														</div>
													</button>
												)
											})}
										</div>
									</div>
									<div className="col-lg-8 ps-lg-5 mt-5 mt-lg-0">
										<div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
											<h6 className="text-linear-4 mb-0">{current.role}</h6>
											<span className="border border-1 rounded-pill px-3 py-1 fs-8 font-monospace text-primary-2 bg-3">
												{current.period}
											</span>
										</div>
										<p className="text-300 fs-7 mt-1 mb-0">{current.shortLocation}</p>
										<ul className="mt-4">
											{current.highlights.map((point, idx) => (
												<li key={idx} className="text-dark mb-3">
													{point}
												</li>
											))}
										</ul>
										<div className="d-flex flex-wrap align-items-center gap-2 mt-5">
											{current.stack.map((tech) => (
												<span key={tech} className="skill-chip text-300 border border-1 px-3 py-1 rounded-2 fs-7 font-monospace bg-3">
													{tech}
												</span>
											))}
										</div>
									</div>
								</div>
							</div>
							<img className="position-absolute top-0 start-0 z-0" src="assets/imgs/home-page-2/services/bg.png" alt="background" />
						</div>
					</div>
				</div>
			</section>
		</>
	)
}