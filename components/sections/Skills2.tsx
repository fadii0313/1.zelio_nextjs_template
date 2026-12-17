'use client'
import { useState } from 'react'
import Marquee from 'react-fast-marquee'

const topRowSkills = [
	{ label: 'ASP.NET', tip: 'ASP.NET Core & MVC' },
	{ label: 'C#', tip: 'C# / .NET Framework' },
	{ label: 'Web API', tip: 'RESTful Web API' },
	{ label: 'MSSQL', tip: 'MS SQL Server & T-SQL' },
	{ label: 'MySQL', tip: 'MySQL & SSRS' },
	{ label: 'ADO.NET', tip: 'ADO.NET & WinForms' },
]

const bottomRowSkills = [
	{ label: 'Swagger', tip: 'Swagger / OpenAPI' },
	{ label: 'Vertex AI', tip: 'Google Cloud Vertex AI' },
	{ label: 'ADK', tip: 'AI Agent Dev Kit (ADK)' },
	{ label: 'Angular', tip: 'AngularJS / Angular Integration' },
	{ label: 'JMeter', tip: 'JMeter & Postman' },
	{ label: 'IIS / Git', tip: 'IIS, Git & GitHub' },
]

type SkillCategory = 'All' | 'Backend' | 'Database' | 'APIs & AI' | 'Frontend & Tools'

interface SkillItem {
	name: string
	category: Exclude<SkillCategory, 'All'>
	core?: boolean
}

const skillMatrix: SkillItem[] = [
	{ name: 'ASP.NET Core MVC', category: 'Backend', core: true },
	{ name: 'ASP.NET MVC', category: 'Backend', core: true },
	{ name: 'C#', category: 'Backend', core: true },
	{ name: 'Web API', category: 'Backend', core: true },
	{ name: 'ADO.NET', category: 'Backend' },
	{ name: '.NET Framework', category: 'Backend' },
	{ name: 'WinForms', category: 'Backend' },
	{ name: 'MS SQL Server', category: 'Database', core: true },
	{ name: 'Stored Procedures', category: 'Database', core: true },
	{ name: 'Query Optimization (60–80%)', category: 'Database', core: true },
	{ name: 'MySQL', category: 'Database' },
	{ name: 'SSRS', category: 'Database' },
	{ name: 'RESTful APIs', category: 'APIs & AI', core: true },
	{ name: 'B2B / C2C API Integration', category: 'APIs & AI', core: true },
	{ name: 'Swagger / OpenAPI', category: 'APIs & AI' },
	{ name: 'Third-party API Consumption', category: 'APIs & AI' },
	{ name: 'Google Cloud Vertex AI', category: 'APIs & AI', core: true },
	{ name: 'AI Agent Dev (ADK)', category: 'APIs & AI', core: true },
	{ name: 'Gemini Models & Prompting', category: 'APIs & AI' },
	{ name: 'HTML5 / CSS3', category: 'Frontend & Tools' },
	{ name: 'JavaScript / jQuery / AJAX', category: 'Frontend & Tools' },
	{ name: 'Bootstrap', category: 'Frontend & Tools' },
	{ name: 'AngularJS Integration', category: 'Frontend & Tools' },
	{ name: 'IIS & Visual Studio', category: 'Frontend & Tools', core: true },
	{ name: 'Git / GitHub', category: 'Frontend & Tools' },
	{ name: 'Postman & JMeter', category: 'Frontend & Tools' },
	{ name: 'Jira & Agile/Scrum', category: 'Frontend & Tools' },
]

const categories: SkillCategory[] = ['All', 'Backend', 'Database', 'APIs & AI', 'Frontend & Tools']

export default function Skills2() {
	const [activeCat, setActiveCat] = useState<SkillCategory>('All')
	const visibleSkills = activeCat === 'All' ? skillMatrix : skillMatrix.filter((s) => s.category === activeCat)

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
										<span className="text-linear-4 d-flex align-items-center"> Interactive Skill Matrix </span>
									</div>
									<h3>Technical Stack &amp; Practices</h3>
								</div>
								<div className="container mt-6">
									<div className="row align-items-center">
										<div className="col-lg-5">
											<div className="row">
												<div className="col-lg-11 mx-auto overflow-hidden">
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
												<div className="col-lg-9 col-10 mx-auto overflow-hidden">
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

										<div className="col-lg-7 border-start-md mt-lg-0 mt-5 ps-lg-5">
											<div className="d-flex flex-wrap gap-2 mb-4">
												{categories.map((cat) => (
													<button
														key={cat}
														type="button"
														onClick={() => setActiveCat(cat)}
														className={`interactive-tab-btn btn btn-sm border border-1 rounded-2 px-3 py-1 fs-7 font-monospace ${
															activeCat === cat ? 'active text-primary-2' : 'text-300'
														}`}
													>
														{cat}
													</button>
												))}
											</div>

											<div className="d-flex flex-wrap gap-2 mb-4">
												{visibleSkills.map((item) => (
													<span
														key={item.name}
														className="skill-chip border border-1 rounded-2 px-3 py-1 fs-7 font-monospace text-dark d-inline-flex align-items-center gap-2"
													>
														{item.core && <i className="ri-sparkling-2-fill text-primary-2 fs-8" />}
														<span>{item.name}</span>
													</span>
												))}
											</div>

											<p className="fs-7 text-300 mb-0 font-monospace">
												<span className="text-primary-2">Practices:</span> Agile/Scrum • Code Review • OOP • MVC Architecture • SDLC • Cross-team Collaboration
											</p>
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