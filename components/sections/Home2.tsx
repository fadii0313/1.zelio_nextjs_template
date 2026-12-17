'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'

const heroPills = ['ASP.NET Core', 'C#', 'Web API', 'SQL Server', 'Vertex AI', 'IIS']

const rotatingFocus = [
	'ASP.NET Core MVC & Web API Architecture',
	'MS SQL Server Tuning (60–80% Latency Cut)',
	'National B2B/C2C APIs (FBR, NADRA, SECP)',
	'Google Cloud AI & Gemini Agent Dev (ADK)',
]

export default function Home2() {
	const [focusIndex, setFocusIndex] = useState(0)

	useEffect(() => {
		const timer = setInterval(() => {
			setFocusIndex((prev) => (prev + 1) % rotatingFocus.length)
		}, 2800)
		return () => clearInterval(timer)
	}, [])

	return (
		<>
			<section id="about" className="section-hero-2 position-relative pt-130 pb-3">
				<div className="container hero-2">
					<div className="border border-1 rounded-3">
						<div className="box-linear-animation position-relative z-1">
							<div className="row align-items-center py-60 px-lg-5 px-3">
								<div className="col-lg-5 text-center mb-lg-0 mb-6">
									<div className="position-relative d-inline-block hero-avatar-glow">
										<img
											src="assets/imgs/home-page-2/hero-1/fahad-hero.png"
											alt="Fahad Ashraf"
											className="img-fluid"
											style={{ maxWidth: '420px', width: '100%' }}
										/>
										<div
											className="position-absolute start-50 top-100 translate-middle"
											style={{ zIndex: 2 }}
										>
											<img
												src="assets/imgs/home-page-2/hero-1/icon.svg"
												alt="Code badge"
												style={{ width: '64px', height: 'auto' }}
											/>
										</div>
									</div>
								</div>
								<div className="col-lg-7 ps-lg-5 col-md-12">
									<div className="p-lg-0 p-md-4 p-2">
										<div className="d-inline-flex align-items-center gap-2 border border-1 rounded-pill px-3 py-1 bg-3 mb-3">
											<span className="status-dot-pulse" />
											<span className="fs-7 font-monospace text-dark fw-medium">
												Available for Remote • Islamabad, Pakistan
											</span>
										</div>

										<div className="text-secondary-2 d-flex align-items-center flex-wrap font-monospace fs-7">
											<span>&lt;span&gt;</span>
											<div className="text-dark mx-1">
												<div className="typewriter">
													<h1 className="fs-6 fw-medium mb-0">Hey, I’m Fahad Ashraf</h1>
												</div>
											</div>
											<span>&lt;/span&gt;</span>
										</div>

										<h1 className="fs-50 my-3 lh-sm">
											<span className="text-linear-4">{'{'}Back-End{'}'}</span> Engineer &amp; .NET Specialist<span className="flicker">_</span>
										</h1>

										<div className="d-flex align-items-center gap-2 mb-3 font-monospace fs-6">
											<span className="text-primary-2 fw-bold">&gt;_</span>
											<span className="text-primary-2 fw-medium">{rotatingFocus[focusIndex]}</span>
										</div>

										<p className="mb-5 text-secondary-2 font-monospace fs-7 lh-lg">
											&lt;p&gt;
											<span className="text-dark">
												5+ years architecting high-performance enterprise systems in{' '}
											</span>
											<span className="text-secondary-2">ASP.NET Core MVC</span>,{' '}
											<span className="text-secondary-2">C#</span>,{' '}
											<span className="text-secondary-2">Web API</span>, and{' '}
											<span className="text-secondary-2">SQL Server</span>
											<span className="text-dark">
												{' '}— building Pakistan’s national e-procurement platform (EPADS/PPRA) serving 9,800+ agencies &amp; Rs. 1,408B annual volume.
											</span>
											&lt;/p&gt;
										</p>

										<div className="d-flex flex-wrap align-items-center gap-2 mb-5">
											{heroPills.map((pill) => (
												<span
													key={pill}
													className="skill-chip border border-1 rounded-2 px-3 py-1 bg-3 text-dark fw-medium fs-7 font-monospace"
												>
													{pill}
												</span>
											))}
										</div>

										<div className="d-flex flex-wrap align-items-center gap-3 pt-1">
											<a
												href="assets/Fahad_Ashraf_CV.pdf"
												target="_blank"
												rel="noopener noreferrer"
												className="btn btn-primary-2 rounded-2 d-inline-flex align-items-center gap-2 font-monospace fs-7 px-4 py-2"
											>
												<i className="ri-download-line fs-6" />
												<span>Download CV</span>
											</a>
											<Link
												href="#portfolio"
												className="btn border border-1 bg-3 text-dark rounded-2 d-inline-flex align-items-center gap-2 font-monospace fs-7 px-3 py-2"
											>
												<i className="ri-briefcase-4-line text-primary-2 fs-6" />
												<span>Experience</span>
											</Link>
											<Link
												href="#contact"
												className="btn border border-1 bg-3 text-dark rounded-2 d-inline-flex align-items-center gap-2 font-monospace fs-7 px-3 py-2"
											>
												<i className="ri-mail-send-line text-primary-2 fs-6" />
												<span>Let’s Connect</span>
											</Link>
											<a
												href="https://github.com/fadii0313"
												target="_blank"
												rel="noopener noreferrer"
												className="btn border border-1 bg-3 text-dark rounded-2 d-inline-flex align-items-center gap-2 font-monospace fs-7 px-3 py-2"
											>
												<i className="ri-github-fill text-primary-2 fs-6" />
												<span>GitHub</span>
											</a>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
				<div className="background position-absolute top-0 start-0 w-100 h-100">
					<img className="bg-w" src="assets/imgs/home-page-2/hero-1/bg.png" alt="background" />
					<img className="bg-d" src="assets/imgs/home-page-2/hero-1/bg-dark.png" alt="background dark" />
				</div>
			</section>
		</>
	)
}