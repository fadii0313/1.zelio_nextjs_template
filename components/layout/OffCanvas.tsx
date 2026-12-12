export default function OffCanvas({ isOffCanvas, handleOffCanvas }: any) {
	return (
		<>
			<div className={`offCanvas__info ${isOffCanvas ? 'active' : ''}`}>
				<div className="offCanvas__close-icon menu-close" onClick={handleOffCanvas}>
					<button aria-label="Close menu"><i className="ri-close-line" /></button>
				</div>
				<div className="offCanvas__logo mb-5">
					<h3 className="mb-0">Get in touch</h3>
				</div>
				<div className="offCanvas__side-info mb-30">
					<div className="contact-list mb-30">
						<p className="fs-6 fw-medium text-200 mb-5">
							Senior Software Engineer &amp; Backend Architect with nearly 6 years of experience in .NET 8, SQL Server, and enterprise API integrations.
						</p>
						<div className="mb-3">
							<span className="text-400 fs-5">Phone Number</span>
							<p className="mb-0">+92 313 672 2180</p>
						</div>
						<div className="mb-3">
							<span className="text-400 fs-5">Email</span>
							<p className="mb-0">muhammadfahadashraf@gmail.com</p>
						</div>
						<div className="mb-3">
							<span className="text-400 fs-5">Location</span>
							<p className="mb-0">Islamabad, Pakistan (Available for Relocation to Lahore)</p>
						</div>
					</div>
					<div className="contact-list">
						<p className="text-400 fs-5 mb-2">Profiles</p>
						<div className="d-flex gap-3">
							<a href="https://www.linkedin.com/in/m-fahad-ashraf" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
								<i className="ri-linkedin-fill fs-18" />
							</a>
							<a href="https://github.com/fadii0313" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
								<i className="ri-github-fill fs-18" />
							</a>
							<a href="mailto:muhammadfahadashraf@gmail.com" aria-label="Email">
								<i className="ri-mail-fill fs-18" />
							</a>
						</div>
					</div>
				</div>
			</div>
			<div className={`offCanvas__overly ${isOffCanvas ? 'active' : ''}`} onClick={handleOffCanvas} />
		</>
	)
}