'use client'
import { useState } from 'react'

interface ExperienceItem {
	id: string
	company: string
	shortLocation: string
	period: string
	role: string
	highlights: string[]
	stack: string[]
	iconClass: string
}

const experiences: ExperienceItem[] = [
	{
		id: 'ppra',
		company: 'PPRA (EPADS National Platform)',
		shortLocation: 'Islamabad, Pakistan',
		period: 'Mar 2025 – Present',
		role: 'Senior Software Engineer (.NET / Backend Architecture & Integrations)',
		highlights: [
			'Architected core backend services and RESTful APIs in Visual Studio (C# / .NET 8) supporting 9,800+ public agencies, 43,000+ vendors, and 526,000+ annual transactions worth Rs. 1,408B at 99.9% uptime.',
			'Designed secure API gateways and middleware via WSO2 connecting national identity, tax, and banking systems (NADRA biometric, FBR, SECP, 1Link) with automated retries and audit trails.',
			'Refactored critical MS SQL Server stored procedures, execution plans, and indexing strategies, achieving a verified 60% to 80% query latency reduction under peak concurrent load.',
			'Coordinated cross-functional delivery across backend, frontend, and QA teams; instituted Clean Architecture standards, code reviews, and xUnit integration testing.',
		],
		stack: ['C# / .NET 8', 'ASP.NET Core', 'MS SQL Server', 'WSO2 API Gateway', 'Clean Architecture', 'xUnit'],
		iconClass: 'ri-government-fill',
	},
	{
		id: 'komatsu',
		company: 'Komatsu Pakistan Soft',
		shortLocation: 'Islamabad, Pakistan',
		period: 'Jan 2023 – Feb 2025',
		role: 'Software Engineer (.NET Core & Enterprise Systems)',
		highlights: [
			'Developed and maintained C# and .NET Core enterprise systems for international equipment telemetry, pricing, and quotation pipelines with 99.9% availability.',
			'Refactored legacy relational database models for reporting consistency and automated CI/CD release workflows using Git and Docker to shorten deployment cycles.',
		],
		stack: ['C#', '.NET Core', 'SQL Server', 'Docker', 'Git CI/CD', 'Enterprise Telemetry'],
		iconClass: 'ri-settings-5-fill',
	},
	{
		id: 'appinsnap',
		company: 'App in Snap',
		shortLocation: 'Islamabad, Pakistan',
		period: 'Jan 2021 – Dec 2022',
		role: 'Software Engineer (C# / .NET MVC, Web API & SQL Server)',
		highlights: [
			'Built commercial web portals and secure API endpoints using Visual Studio, C#, ASP.NET MVC, Web API, Dapper, and MS SQL Server.',
			'Implemented role-based access control (RBAC), JWT authentication, and transactional data safeguards across multi-user client applications.',
		],
		stack: ['C#', 'ASP.NET MVC', 'Web API', 'Dapper', 'MS SQL Server', 'RBAC & JWT'],
		iconClass: 'ri-code-box-fill',
	},
]

export default function Experience2() {
	const [selectedId, setSelectedId] = useState<string>('ppra')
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
									<span className="text-linear-4 d-flex align-items-center"> Experience </span>
								</div>
								<h3>
									Nearly 6
									<span className="text-300"> years of </span>
									enterprise
									<span className="text-300">
										{' '}.NET <br />
										architecture &amp; technical delivery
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
															borderColor: isActive ? '#a8ff53' : undefined,
															cursor: 'pointer',
														}}
													>
														<div className="d-flex align-items-center gap-2">
															<div className="icon-shape icon-md rounded-2 bg-3 border border-1 flex-shrink-0">
																<i className={`${exp.iconClass} text-primary-2 fs-5`} />
															</div>
															<div className="d-flex flex-column ms-2">
																<h5 className="mb-1 fs-6">{exp.company}</h5>
																<span className="text-300 fs-7">{exp.period}</span>
															</div>
														</div>
													</button>
												)
											})}
										</div>
									</div>
									<div className="col-lg-8 ps-lg-5 mt-5 mt-lg-0">
										<h6 className="text-linear-4">{current.role}</h6>
										<p className="text-300 fs-7 mb-0">{current.shortLocation} • {current.period}</p>
										<ul className="mt-4">
											{current.highlights.map((point, idx) => (
												<li key={idx} className="text-dark mb-3">
													{point}
												</li>
											))}
										</ul>
										<div className="d-flex flex-wrap align-items-center gap-3 mt-7">
											{current.stack.map((tech) => (
												<span key={tech} className="text-300 border border-1 px-3 py-1 rounded-1">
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