import Marquee from 'react-fast-marquee'

const topRowSkills = [
	{ label: 'C# / .NET 8', tip: 'C# & .NET 8' },
	{ label: 'ASP.NET', tip: 'ASP.NET Core & MVC' },
	{ label: 'EF Core', tip: 'Entity Framework Core' },
	{ label: 'Dapper', tip: 'Dapper Micro-ORM' },
	{ label: 'MSSQL', tip: 'MS SQL Server' },
	{ label: 'PGSQL', tip: 'PostgreSQL' },
]

const bottomRowSkills = [
	{ label: 'WSO2', tip: 'WSO2 API Gateway' },
	{ label: 'Redis', tip: 'Redis Caching' },
	{ label: 'Docker', tip: 'Docker & CI/CD' },
	{ label: 'React', tip: 'React & Node.js' },
	{ label: 'xUnit', tip: 'xUnit Testing' },
	{ label: 'Vertex AI', tip: 'Gemini & Vertex AI' },
]

export default function Skills2() {
	return (
		<>
			<section id="skills" className="section-skills-2 pt-5">
				<div className="container">
					<div className="rounded-3 bg-3 border border-1 position-relative overflow-hidden">
						<div className="position-relative z-1 py-60">
							<div className="position-relative z-1">
								<div className="text-center">
									<div className="d-flex align-items-center justify-content-center">
										<svg className="text-primary-2 me-2" xmlns="http://www.w3.org/2000/svg" width={5} height={6} viewBox="0 0 5 6" fill="none">
											<circle cx="2.5" cy={3} r="2.5" fill="#A8FF53" />
										</svg>
										<span className="text-linear-4 d-flex align-items-center"> Technical Stack </span>
									</div>
									<h3>Core Competencies</h3>
								</div>
								<div className="container mt-8">
									<div className="row">
										<div className="col-lg-6">
											<div className="row">
												<div className="col-lg-10 col-md-9 mx-auto overflow-hidden">
													<Marquee className="carouselTicker carouselTicker-right position-relative z-1" direction="right">
														<ul className="carouselTicker__list m-0">
															{topRowSkills.map((skill) => (
																<li key={skill.label} className="carouselTicker__item mt-6">
																	<span
																		className="brand-logo icon_80 icon-shape rounded-3 px-2 text-dark fw-semibold text-center"
																		style={{ lineHeight: 1.15, fontSize: '12px' }}
																	>
																		{skill.label}
																	</span>
																	<span className="tool-tip">{skill.tip}</span>
																</li>
															))}
														</ul>
													</Marquee>
												</div>
												<div className="col-lg-8 col-md-7 col-10 mx-auto overflow-hidden">
													<Marquee className="carouselTicker carouselTicker-left position-relative z-1">
														<ul className="carouselTicker__list m-0">
															{bottomRowSkills.map((skill) => (
																<li key={skill.label} className="carouselTicker__item mt-6">
																	<span
																		className="brand-logo icon_80 icon-shape rounded-3 px-2 text-dark fw-semibold text-center"
																		style={{ lineHeight: 1.15, fontSize: '12px' }}
																	>
																		{skill.label}
																	</span>
																	<span className="tool-tip">{skill.tip}</span>
																</li>
															))}
														</ul>
													</Marquee>
												</div>
											</div>
										</div>
										<div className="col-lg-6 border-start-md mt-lg-0 mt-5">
											<div className="row">
												<div className="col-md-10 mx-auto">
													<div className="h-100 position-relative">
														<ul className="ps-3 d-flex flex-column justify-content-between h-100 position-relative">
															<li className="mb-3">
																<div className="d-flex flex-column flex-md-row gap-2">
																	<p className="text-dark text-nowrap mb-0">Architecture:</p>
																	<span className="text-300">Clean Architecture, DDD, Microservices, Technical Project Management, Code Reviews, Agile/Scrum</span>
																</div>
															</li>
															<li className="mb-3">
																<div className="d-flex flex-column flex-md-row gap-2">
																	<p className="text-dark text-nowrap mb-0">Microsoft Stack:</p>
																	<span className="text-300">Visual Studio, C#, ASP.NET MVC, ASP.NET Core / .NET 8, Web API, EF Core, Dapper, React, Node.js</span>
																</div>
															</li>
															<li className="mb-3">
																<div className="d-flex flex-column flex-md-row gap-2">
																	<p className="text-dark text-nowrap mb-0">API Gateways:</p>
																	<span className="text-300">RESTful &amp; SOAP Integrations, WSO2 API Gateway, Webhooks, OAuth 2.0, JWT, RBAC (NADRA, FBR, SECP, 1Link)</span>
																</div>
															</li>
															<li className="mb-3">
																<div className="d-flex flex-column flex-md-row gap-2">
																	<p className="text-dark text-nowrap mb-0">Databases:</p>
																	<span className="text-300">MS SQL Server (T-SQL, Stored Procedures, Execution Plans, Index Tuning), PostgreSQL, Redis Caching</span>
																</div>
															</li>
															<li className="mb-3">
																<div className="d-flex flex-column flex-md-row gap-2">
																	<p className="text-dark text-nowrap mb-0">DevOps &amp; AI:</p>
																	<span className="text-300">Docker, GitHub Actions CI/CD, Git, xUnit Integration Testing, Google Cloud Vertex AI / Gemini ADK</span>
																</div>
															</li>
														</ul>
													</div>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
						<div className="position-absolute d-none d-md-block decorate">
							<div className="rotateme">
								<div className="circle-1-1" />
								<div className="circle-1-2 position-absolute top-50 start-50 translate-middle">
									<svg className="mb-5 position-absolute bottom-0 start-0" xmlns="http://www.w3.org/2000/svg" width={9} height={9} viewBox="0 0 9 9" fill="none">
										<circle cx="4.5" cy="4.5" r="4.5" fill="#636366" />
									</svg>
								</div>
								<div className="circle-1-3 position-absolute top-50 start-50 translate-middle">
									<svg className="mb-3 position-absolute bottom-0 end-0" xmlns="http://www.w3.org/2000/svg" width={9} height={9} viewBox="0 0 9 9" fill="none">
										<circle cx="4.5" cy="4.5" r="4.5" fill="#636366" />
									</svg>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
		</>
	)
}