export default function Footer2() {
	return (
		<>
			<footer>
				<div className="section-footer-2 position-relative">
					<div className="container position-relative z-1 border-top border-1 pb-2 pt-4">
						<div className="text-center">
							<a href="#about" className="d-flex main-logo align-items-center justify-content-center mb-3">
								<img src="assets/imgs/home-page-2/template/favicon.svg" alt="FahadAshraf.dev" />
								<span className="fs-4 ms-2">FahadAshraf.dev</span>
							</a>
							<div className="d-flex justify-content-center gap-3">
								<a href="https://www.linkedin.com/in/m-fahad-ashraf" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
									<i className="ri-linkedin-fill fs-18" />
								</a>
								<a href="https://github.com/fadii0313" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
									<i className="ri-github-fill fs-18" />
								</a>
								<a href="mailto:muhammadfahadashraf@gmail.com" aria-label="Email">
									<i className="ri-mail-fill fs-18" />
								</a>
								<a href="tel:+923136722180" aria-label="Phone">
									<i className="ri-phone-fill fs-18" />
								</a>
							</div>
							<div className="navigation d-flex align-items-center justify-content-center flex-wrap gap-4 my-4">
								<a href="#about" className="fs-6"> About me </a>
								<a href="#services" className="fs-6"> Services </a>
								<a href="#portfolio" className="fs-6"> Experience </a>
								<a href="#resume" className="fs-6"> Education </a>
								<a href="#projects" className="fs-6"> Projects </a>
								<a href="#skills" className="fs-6"> Skills </a>
								<a href="#contact" className="fs-6"> Contact </a>
							</div>
							<p className="fs-7 text-400 mb-3">
								© {new Date().getFullYear()} Fahad Ashraf — Islamabad, Pakistan | Open to Remote
							</p>
						</div>
					</div>
				</div>
			</footer>
		</>
	)
}