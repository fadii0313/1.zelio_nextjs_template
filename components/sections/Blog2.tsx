import Link from "next/link";

const focusAreas = [
	{
		img: "assets/imgs/home-page-2/blog/img-1.png",
		tag: "EPads (PPRA)",
		meta: "ASP.NET Core MVC • Web API",
		title: "National E-Procurement Scale",
		description: "Building backend modules serving 9,800+ government agencies and 43,000+ vendors, processing 526,000+ transactions (Rs. 1,408B) in FY 2024-25.",
		href: "#portfolio",
	},
	{
		img: "assets/imgs/home-page-2/blog/img-2.png",
		tag: "SQL Tuning",
		meta: "MS SQL Server • Stored Procedures",
		title: "60–80% Query Execution Speedup",
		description: "Stored procedure engineering and database query optimization under heavy production load, improving system stability and response times.",
		href: "#services",
	},
	{
		img: "assets/imgs/home-page-2/blog/img-3.png",
		tag: "B2B / C2C APIs",
		meta: "FBR • NADRA • SECP • PEC",
		title: "National API & AI Integrations",
		description: "Real-time cross-system verification via B2B/C2C RESTful APIs alongside Google Cloud Certified AI Agent (ADK) and Vertex AI workflows.",
		href: "#projects",
	},
];

export default function Blog2() {
	return (
		<>
			<section id="blog" className="section-blog-2 position-relative pt-60 pb-60">
				<div className="container">
					<div className="text-center">
						<div className="d-flex align-items-center justify-content-center">
							<svg className="text-primary-2 me-2" xmlns="http://www.w3.org/2000/svg" width={5} height={6} viewBox="0 0 5 6" fill="none">
								<circle cx="2.5" cy={3} r="2.5" fill="#A8FF53" />
							</svg>
							<span className="text-linear-4 d-flex align-items-center"> Engineering Highlights </span>
						</div>
						<h3>Domain Expertise</h3>
					</div>
					<div className="row mt-8">
						{focusAreas.map((item) => (
							<div key={item.title} className="col-lg-4">
								<div className="blog-card rounded-top-2 mb-lg-3 mb-md-5 mb-3">
									<div className="blog-card__image position-relative">
										<div className="zoom-img rounded-2 overflow-hidden">
											<img className="w-100" src={item.img} alt={item.title} />
											<Link className="position-absolute bottom-0 start-0 m-3 text-white-keep border border-white fw-medium px-3 py-1 fs-7 bg-white rounded-2" href={item.href}>
												{item.tag}
											</Link>
											<Link href={item.href} className="blog-card__link position-absolute top-50 start-50 translate-middle icon-md icon-shape rounded-circle">
												<i className="ri-arrow-right-up-line" />
											</Link>
										</div>
									</div>
									<div className="blog-card__content position-relative text-center mt-4">
										<span className="blog-card__date fs-7">{item.meta}</span>
										<h6 className="blog-card__title mt-2">{item.title}</h6>
										<p className="blog-card__description fs-7">{item.description}</p>
										<Link href={item.href} className="link-overlay position-absolute top-0 start-0 w-100 h-100" />
									</div>
								</div>
							</div>
						))}
					</div>
				</div>
			</section>
		</>
	);
}