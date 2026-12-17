'use client'
import { FormEvent, useState } from 'react'

export default function Contact2() {
	const [name, setName] = useState('')
	const [phone, setPhone] = useState('')
	const [email, setEmail] = useState('')
	const [subject, setSubject] = useState('')
	const [message, setMessage] = useState('')
	const [status, setStatus] = useState<string | null>(null)
	const [copied, setCopied] = useState<'email' | 'phone' | null>(null)

	const copyContact = (val: string, field: 'email' | 'phone') => {
		navigator.clipboard?.writeText(val)
		setCopied(field)
		setTimeout(() => setCopied(null), 1800)
	}

	const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault()
		const trimmedSubject = subject.trim() || 'Portfolio Inquiry'
		const bodyLines = [
			`Name: ${name || 'N/A'}`,
			`Email: ${email || 'N/A'}`,
			`Phone: ${phone || 'N/A'}`,
			'',
			message || '',
		]
		const mailtoUrl = `mailto:muhammadfahadashraf@gmail.com?subject=${encodeURIComponent(trimmedSubject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`
		window.location.href = mailtoUrl
		setStatus('Opening your email client to send a message to muhammadfahadashraf@gmail.com.')
	}

	return (
		<>
			<section id="contact" className="section-contact-2 position-relative pb-60 overflow-hidden">
				<div className="container position-relative z-1">
					<div className="row align-items-center">
						<div className="col-lg-7 pb-5 pb-lg-0">
							<div className="position-relative">
								<div className="position-relative z-2">
									<div className="d-inline-flex align-items-center gap-2 border border-1 rounded-pill px-3 py-1 bg-3 mb-3">
										<span className="status-dot-pulse" />
										<span className="fs-7 font-monospace text-dark">Open to Remote Back-End / .NET Roles</span>
									</div>
									<h3 className="text-primary-2 mb-3">Let’s connect</h3>
									<form onSubmit={handleSubmit}>
										<div className="row g-3">
											<div className="col-md-6">
												<input
													type="text"
													className="form-control bg-3 border border-1 rounded-3"
													id="name"
													name="name"
													placeholder="Your name"
													aria-label="Your name"
													value={name}
													onChange={(e) => setName(e.target.value)}
													required
												/>
											</div>
											<div className="col-md-6">
												<input
													type="text"
													className="form-control bg-3 border border-1 rounded-3"
													id="phone"
													name="phone"
													placeholder="Phone"
													aria-label="Phone"
													value={phone}
													onChange={(e) => setPhone(e.target.value)}
												/>
											</div>
											<div className="col-md-6">
												<input
													type="email"
													className="form-control bg-3 border border-1 rounded-3"
													id="email"
													name="email"
													placeholder="Email"
													aria-label="Email"
													value={email}
													onChange={(e) => setEmail(e.target.value)}
													required
												/>
											</div>
											<div className="col-md-6">
												<input
													type="text"
													className="form-control bg-3 border border-1 rounded-3"
													id="subject"
													name="subject"
													placeholder="Subject"
													aria-label="Subject"
													value={subject}
													onChange={(e) => setSubject(e.target.value)}
													required
												/>
											</div>
											<div className="col-12">
												<textarea
													className="form-control bg-3 border border-1 rounded-3"
													id="message"
													name="message"
													placeholder="Message"
													aria-label="Message"
													value={message}
													onChange={(e) => setMessage(e.target.value)}
													required
												/>
											</div>
											<div className="col-12">
												<button type="submit" className="btn btn-primary-2 rounded-2">
													Send Message
													<i className="ri-arrow-right-up-line" />
												</button>
												{status && <p className="text-secondary-2 fs-7 mt-3 mb-0">{status}</p>}
											</div>
										</div>
									</form>
								</div>
								<div className="z-0 bg-primary-dark rectangle-bg z-1 rounded-3" />
							</div>
						</div>
						<div className="col-lg-5 d-flex flex-column ps-lg-8">
							<div className="d-flex align-items-center justify-content-between mb-3 gap-2">
								<a href="tel:+923136722180" className="d-flex align-items-center text-decoration-none">
									<div className="d-inline-block flex-shrink-0">
										<div className="icon-flip flex-nowrap icon-shape icon-xxl border border-1 rounded-3 bg-3">
											<i className="ri-phone-fill text-primary-2 fs-26" />
										</div>
									</div>
									<div className="ps-3">
										<span className="text-400 fs-6 d-block">Phone Number</span>
										<h6 className="mb-0">+92 313 672 2180</h6>
									</div>
								</a>
								<button
									type="button"
									onClick={() => copyContact('+92 313 672 2180', 'phone')}
									className="btn btn-sm border border-1 bg-3 text-300 font-monospace fs-8 px-2 py-1"
								>
									{copied === 'phone' ? 'Copied ✓' : 'Copy'}
								</button>
							</div>
							<div className="d-flex align-items-center justify-content-between mb-3 gap-2">
								<a href="mailto:muhammadfahadashraf@gmail.com" className="d-flex align-items-center text-decoration-none overflow-hidden">
									<div className="d-inline-block flex-shrink-0">
										<div className="icon-flip flex-nowrap icon-shape icon-xxl border border-1 rounded-3 bg-3">
											<i className="ri-mail-fill text-primary-2 fs-26" />
										</div>
									</div>
									<div className="ps-3 overflow-hidden">
										<span className="text-400 fs-6 d-block">Email</span>
										<h6 className="mb-0 text-truncate">muhammadfahadashraf@gmail.com</h6>
									</div>
								</a>
								<button
									type="button"
									onClick={() => copyContact('muhammadfahadashraf@gmail.com', 'email')}
									className="btn btn-sm border border-1 bg-3 text-300 font-monospace fs-8 px-2 py-1 flex-shrink-0"
								>
									{copied === 'email' ? 'Copied ✓' : 'Copy'}
								</button>
							</div>
							<div className="d-flex align-items-center mb-3 position-relative d-inline-flex">
								<div className="d-inline-block">
									<div className="icon-flip flex-nowrap icon-shape icon-xxl border border-1 rounded-3 bg-3">
										<i className="ri-linkedin-fill text-primary-2 fs-26" />
									</div>
								</div>
								<div className="ps-3 h-100">
									<span className="text-400 fs-6">LinkedIn</span>
									<h6 className="mb-0">linkedin.com/in/m-fahad-ashraf</h6>
								</div>
								<a href="https://www.linkedin.com/in/m-fahad-ashraf" target="_blank" rel="noopener noreferrer" className="position-absolute top-0 start-0 w-100 h-100" aria-label="LinkedIn Profile" />
							</div>
							<div className="d-flex align-items-center mb-3 position-relative d-inline-flex">
								<div className="d-inline-block">
									<div className="icon-flip flex-nowrap icon-shape icon-xxl border border-1 rounded-3 bg-3">
										<i className="ri-map-2-fill text-primary-2 fs-26" />
									</div>
								</div>
								<div className="ps-3 h-100">
									<span className="text-400 fs-6">Location</span>
									<h6 className="mb-0">Islamabad, Pakistan | Open to Remote</h6>
								</div>
								<a href="https://maps.google.com/maps?q=Islamabad,Pakistan" target="_blank" rel="noopener noreferrer" className="position-absolute top-0 start-0 w-100 h-100" aria-label="Location Map" />
							</div>
						</div>
					</div>
				</div>
			</section>
		</>
	)
}