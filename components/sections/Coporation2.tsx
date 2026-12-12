import Marquee from "react-fast-marquee";

const integrations = [
	"EPADS / PPRA",
	"NADRA Biometric",
	"FBR Tax Gateway",
	"SECP Registry",
	"1Link Banking",
	"WSO2 API Gateway",
];

const stackBadges = [
	"C# / .NET 8",
	"ASP.NET Core MVC",
	"MS SQL Server",
	"PostgreSQL & Redis",
	"Docker & CI/CD",
	"Vertex AI & Gemini ADK",
];

export default function Coporation2() {
	return (
		<>
			<section className="section-coporation">
				<div className="container pt-5">
					<div className="row">
						<div className="col-lg-8">
							<div className="rounded-3 border border-1 position-relative overflow-hidden">
								<div className="box-linear-animation">
									<div className="p-lg-8 p-md-6 p-3">
										<div className="d-flex align-items-center">
											<svg className="text-primary-2 me-2" xmlns="http://www.w3.org/2000/svg" width={5} height={6} viewBox="0 0 5 6" fill="none">
												<circle cx="2.5" cy={3} r="2.5" fill="#A8FF53" />
											</svg>
											<span className="text-linear-4 d-flex align-items-center"> Enterprise Scale </span>
										</div>
										<h3 className="fw-medium">
											Architecting systems for <span className="text-300">Rs. 1,408B+ <br /></span> annual volume <span className="text-300">at 99.9% uptime_</span>
										</h3>
										<div className="my-5 border border-1 rounded-2 p-3">
											<Marquee className="carouselTicker carouselTicker-left position-relative z-1">
												<ul className="carouselTicker__list m-0">
													{integrations.map((item) => (
														<li key={item} className="carouselTicker__item mx-3">
															<span className="text-300 border border-1 rounded-2 px-3 py-1 fs-7 fw-medium">{item}</span>
														</li>
													))}
												</ul>
											</Marquee>
											<Marquee className="carouselTicker carouselTicker-right position-relative z-1 mt-3" direction="right">
												<ul className="carouselTicker__list m-0">
													{stackBadges.map((item) => (
														<li key={item} className="carouselTicker__item mx-3">
															<span className="text-secondary-2 border border-1 rounded-2 px-3 py-1 fs-7 fw-medium">{item}</span>
														</li>
													))}
												</ul>
											</Marquee>
										</div>
										<div className="d-flex flex-column flex-md-row align-items-center gap-3">
											<div>
												<div className="circle-1 position-relative z-0">
													<div className="circle-2 position-absolute top-50 start-50 translate-middle z-1">
														<div className="position-absolute top-50 start-50 translate-middle z-2">
															<img className="w-100 h-100 rounded-circle" src="assets/imgs/coporation/fahad-avatar.png" alt="Muhammad Fahad Ashraf" />
															<svg className="text-primary-2 position-absolute bottom-0 end-0" xmlns="http://www.w3.org/2000/svg" width={9} height={9} viewBox="0 0 5 6" fill="none">
																<circle cx="2.5" cy={3} r="2.5" fill="#A8FF53" />
															</svg>
														</div>
													</div>
												</div>
											</div>
											<div className="d-flex flex-column gap-2">
												<a href="https://www.linkedin.com/in/m-fahad-ashraf" target="_blank" rel="noopener noreferrer">
													<i className="ri-linkedin-box-fill" />
													<span className="text-300"> [linkedin] <span className="text-secondary-2">linkedin.com/in/m-fahad-ashraf</span></span>
												</a>
												<a href="tel:+923136722180">
													<i className="ri-phone-fill" />
													<span className="text-300"> [phone] <span className="text-secondary-2">+92 313 672 2180</span></span>
												</a>
												<a href="mailto:muhammadfahadashraf@gmail.com">
													<i className="ri-mail-fill" />
													<span className="text-300"> [email] <span className="text-secondary-2">muhammadfahadashraf@gmail.com</span></span>
												</a>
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
						</div>
						<div className="col-lg-4 pt-lg-0 pt-5">
							<div className="bg-3 rounded-3 border border-1 p-md-6 p-3 position-relative h-100 overflow-hidden">
								<div className="d-flex align-items-center">
									<svg className="text-primary-2 me-2" xmlns="http://www.w3.org/2000/svg" width={5} height={6} viewBox="0 0 5 6" fill="none">
										<circle cx="2.5" cy={3} r="2.5" fill="#A8FF53" />
									</svg>
									<span className="text-linear-4 d-flex align-items-center"> Engineering Milestones </span>
								</div>
								<div className="h-100 position-relative">
									<ul className="ps-3 d-flex flex-column justify-content-around h-100 position-relative">
										<li className="position-relative z-1">
											<div className="d-flex align-items-center gap-2">
												<p className="text-300 text-nowrap mb-0">2026:</p>
												<span className="text-dark">Google Cloud Certified — Gemini, Vertex AI &amp; ADK</span>
											</div>
										</li>
										<li className="position-relative z-1">
											<div className="d-flex align-items-center gap-2">
												<p className="text-300 text-nowrap mb-0">2025:</p>
												<span className="text-dark">EPADS National Platform (.NET 8, 9,800+ agencies)</span>
											</div>
										</li>
										<li className="position-relative z-1">
											<div className="d-flex align-items-center gap-2">
												<p className="text-300 text-nowrap mb-0">2025:</p>
												<span className="text-dark">WSO2 Gateways (NADRA, FBR, SECP, 1Link)</span>
											</div>
										</li>
										<li className="position-relative z-1">
											<div className="d-flex align-items-center gap-2">
												<p className="text-300 text-nowrap mb-0">2023:</p>
												<span className="text-dark">Komatsu Soft — .NET Core Telemetry &amp; CI/CD</span>
											</div>
										</li>
										<li className="position-relative z-1">
											<div className="d-flex align-items-center gap-2">
												<p className="text-300 text-nowrap mb-0">2021:</p>
												<span className="text-dark">App in Snap — ASP.NET MVC, Web API &amp; RBAC</span>
											</div>
										</li>
									</ul>
									<div className="line-left position-absolute border-start z-0" />
								</div>
								<div className="bg-overlay position-absolute bottom-0 start-0 z-1" />
							</div>
						</div>
					</div>
				</div>
			</section>
		</>
	)
}