'use client'
import { useState } from "react";
import Marquee from "react-fast-marquee";

const integrations = [
	"EPads (PPRA)",
	"FBR API",
	"NADRA API",
	"SECP API",
	"PEC API",
	"Komatsu CPQ",
	"DEMS",
	"OAS",
	"GCUK Security (UK)",
	"ACC Energy API",
	"System Castle (USA)",
];

const stackBadges = [
	"ASP.NET Core MVC",
	"C# / Web API",
	"MS SQL Server",
	"Stored Procedures",
	"Swagger / OpenAPI",
	"Vertex AI & ADK",
	"IIS & Git",
];

export default function Coporation2() {
	const [activeTab, setActiveTab] = useState<'milestones' | 'json'>('milestones');
	const [copied, setCopied] = useState<'email' | 'phone' | null>(null);

	const copyText = (text: string, type: 'email' | 'phone') => {
		navigator.clipboard?.writeText(text);
		setCopied(type);
		setTimeout(() => setCopied(null), 1800);
	};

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
											<span className="text-linear-4 d-flex align-items-center"> Production Scale </span>
										</div>
										<h3 className="fw-medium">
											Powering <span className="text-300">Rs. 1,408B <br /></span> in FY 2024–25 across <span className="text-300">43,000+ vendors_</span>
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
															<img className="w-100 h-100 rounded-circle" src="assets/imgs/coporation/fahad-avatar.png" alt="Fahad Ashraf" />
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
												<div className="d-flex align-items-center gap-2 flex-wrap">
													<a href="tel:+923136722180">
														<i className="ri-phone-fill" />
														<span className="text-300"> [phone] <span className="text-secondary-2">+92 313 672 2180</span></span>
													</a>
													<button
														type="button"
														onClick={() => copyText('+92 313 672 2180', 'phone')}
														className="btn btn-sm border border-1 px-2 py-0 fs-8 font-monospace text-300"
													>
														{copied === 'phone' ? 'Copied ✓' : 'Copy'}
													</button>
												</div>
												<div className="d-flex align-items-center gap-2 flex-wrap">
													<a href="mailto:muhammadfahadashraf@gmail.com">
														<i className="ri-mail-fill" />
														<span className="text-300"> [email] <span className="text-secondary-2">muhammadfahadashraf@gmail.com</span></span>
													</a>
													<button
														type="button"
														onClick={() => copyText('muhammadfahadashraf@gmail.com', 'email')}
														className="btn btn-sm border border-1 px-2 py-0 fs-8 font-monospace text-300"
													>
														{copied === 'email' ? 'Copied ✓' : 'Copy'}
													</button>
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
						</div>
						<div className="col-lg-4 pt-lg-0 pt-5">
							<div className="bg-3 rounded-3 border border-1 p-md-6 p-3 position-relative h-100 overflow-hidden d-flex flex-column">
								<div className="d-flex align-items-center justify-content-between gap-2 mb-3">
									<div className="d-flex align-items-center">
										<svg className="text-primary-2 me-2" xmlns="http://www.w3.org/2000/svg" width={5} height={6} viewBox="0 0 5 6" fill="none">
											<circle cx="2.5" cy={3} r="2.5" fill="#A8FF53" />
										</svg>
										<span className="text-linear-4 d-flex align-items-center">
											{activeTab === 'milestones' ? 'Career Log' : 'fahad.json'}
										</span>
									</div>
									<div className="d-flex gap-1">
										<button
											type="button"
											onClick={() => setActiveTab('milestones')}
											className={`interactive-tab-btn btn btn-sm border border-1 px-2 py-0 fs-8 font-monospace ${activeTab === 'milestones' ? 'active text-primary-2' : 'text-300'}`}
										>
											log
										</button>
										<button
											type="button"
											onClick={() => setActiveTab('json')}
											className={`interactive-tab-btn btn btn-sm border border-1 px-2 py-0 fs-8 font-monospace ${activeTab === 'json' ? 'active text-primary-2' : 'text-300'}`}
										>
											json
										</button>
									</div>
								</div>

								{activeTab === 'milestones' ? (
									<div className="h-100 position-relative">
										<ul className="ps-3 d-flex flex-column justify-content-around h-100 position-relative">
											<li className="position-relative z-1">
												<div className="d-flex align-items-center gap-2">
													<p className="text-300 text-nowrap mb-0">2026:</p>
													<span className="text-dark">Google Cloud Credly Verified — ADK &amp; Vertex AI</span>
												</div>
											</li>
											<li className="position-relative z-1">
												<div className="d-flex align-items-center gap-2">
													<p className="text-300 text-nowrap mb-0">2025:</p>
													<span className="text-dark">EPads (PPRA) — 9,800+ agencies, 526K+ txns</span>
												</div>
											</li>
											<li className="position-relative z-1">
												<div className="d-flex align-items-center gap-2">
													<p className="text-300 text-nowrap mb-0">2025:</p>
													<span className="text-dark">B2B/C2C APIs — FBR, NADRA, SECP, PEC</span>
												</div>
											</li>
											<li className="position-relative z-1">
												<div className="d-flex align-items-center gap-2">
													<p className="text-300 text-nowrap mb-0">2023:</p>
													<span className="text-dark">Komatsu Soft — End-to-End CPQ &amp; QA Scripts</span>
												</div>
											</li>
											<li className="position-relative z-1">
												<div className="d-flex align-items-center gap-2">
													<p className="text-300 text-nowrap mb-0">2021:</p>
													<span className="text-dark">App in Snap — C#, ASP.NET, HTML/CSS &amp; jQuery</span>
												</div>
											</li>
										</ul>
										<div className="line-left position-absolute border-start z-0" />
									</div>
								) : (
									<pre className="font-monospace fs-8 text-dark mb-0 overflow-auto" style={{ lineHeight: 1.65 }}>
{`{
  "name": "Fahad Ashraf",
  "role": "Back-End Engineer",
  "experience": "5+ years",
  "core": [".NET Core", "C#", "SQL Server"],
  "flagship": "EPads (PPRA)",
  "sqlSpeedup": "60–80% faster",
  "cloudAI": ["Vertex AI", "Gemini ADK"],
  "remoteReady": true
}`}
									</pre>
								)}
							</div>
						</div>
					</div>
				</div>
			</section>
		</>
	)
}