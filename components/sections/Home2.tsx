import Link from 'next/link'
import Marquee from 'react-fast-marquee'

const heroBadges = ['C#', '.NET 8', 'MSSQL', 'PGSQL', 'WSO2', 'Docker', 'React']

export default function Home2() {
	return (
		<>
			<section id="about" className="section-hero-2 position-relative pt-130 pb-3">
				<div className="container hero-2">
					<div className="border border-1 rounded-3">
						<div className="box-linear-animation position-relative z-1">
							<div className="row align-items-end py-60">
								<div className="col-lg-5 ps-lg-5 text-lg-start text-center">
									<div className="position-relative mb-lg-0 mb-5">
										<img src="assets/imgs/home-page-2/hero-1/fahad-hero.png" alt="Muhammad Fahad Ashraf" />
										<div className="position-absolute end-0 top-100 translate-middle-y icon-decorate">
											<img src="assets/imgs/home-page-2/hero-1/icon.svg" alt="Code icon" />
										</div>
									</div>
								</div>
								<div className="col-lg-6 mx-lg-auto col-md-12">
									<div className="p-lg-0 p-md-8 p-3">
										<div className="text-secondary-2 d-flex align-items-center">
											&lt;span&gt;
											<div className="text-dark">
												<div className="typewriter">
													<h1 className="fs-6 fw-medium">Hey, I’m Muhammad Fahad Ashraf</h1>
												</div>
											</div>
											&lt;/span&gt;
										</div>
										<h1 className="fs-50 my-3">
											Senior <span className="text-linear-4">{'{'}Software Engineer{'}'}</span> &amp; .NET Backend Architect<span className="flicker">_</span>
										</h1>
										<p className="mb-6 text-secondary-2">
											&lt;p&gt;
											<span className="text-dark">Nearly 6 years architecting enterprise </span>
											<span className="text-secondary-2">C# / .NET 8</span>,{' '}
											<span className="text-secondary-2">ASP.NET Core</span>,{' '}
											<span className="text-secondary-2">SQL Server</span>, and{' '}
											<span className="text-secondary-2">REST/SOAP APIs</span>
											<span className="text-dark"> — core backend architect on Pakistan’s national e-procurement platform (EPADS/PPRA).</span>
											&lt;/p&gt;
										</p>
										<div className="row">
											<div className="col-7">
												<Marquee className="carouselTicker carouselTicker-left position-relative z-1 mt-lg-0 mt-8">
													<ul className="carouselTicker__list">
														{heroBadges.map((badge) => (
															<li key={badge} className="carouselTicker__item">
																<span
																	className="brand-logo icon_60 icon-shape rounded-3 text-dark fw-semibold text-center px-1"
																	style={{ lineHeight: 1.15, fontSize: '11px' }}
																>
																	{badge}
																</span>
															</li>
														))}
													</ul>
												</Marquee>
											</div>
											<div className="col-5 d-flex align-items-end">
												<span className="fs-6 text-300 mb-2">...Islamabad, PK</span>
											</div>
										</div>
										<div className="d-flex flex-wrap gap-3 mt-4">
											<Link href="#portfolio" className="btn text-300 ps-0">
												<i className="ri-briefcase-4-line text-primary-2 me-1" />
												[ View Experience ]
											</Link>
											<Link href="#contact" className="btn text-300 ps-0">
												<i className="ri-mail-send-line text-primary-2 me-1" />
												[ Contact Me ]
											</Link>
											<a href="https://github.com/fadii0313" target="_blank" rel="noopener noreferrer" className="btn text-300 ps-0">
												<i className="ri-github-fill text-primary-2 me-1" />
												[ GitHub ]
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