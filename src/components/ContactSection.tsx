import {
	ArrowUpRight,
	BookOpen,
	Check,
	Copy,
	Github,
	Linkedin,
	Mail,
	Send,
	Twitter,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { type FormEvent, useState } from "react";
import { MagneticButton } from "#/components/MagneticButton";
import { SectionDivider } from "#/components/SectionDivider";
import { portfolioData, type SocialLink } from "#/data/portfolio";

interface FormState {
	name: string;
	email: string;
	topic: string;
	message: string;
}

interface FormErrors {
	name?: string;
	email?: string;
	message?: string;
}

function renderSocialIcon(id: SocialLink["id"]) {
	switch (id) {
		case "github":
			return <Github className="h-4 w-4" aria-hidden="true" />;
		case "linkedin":
			return <Linkedin className="h-4 w-4" aria-hidden="true" />;
		case "twitter":
			return <Twitter className="h-4 w-4" aria-hidden="true" />;
		case "devto":
			return <BookOpen className="h-4 w-4" aria-hidden="true" />;
	}
}

/**
 * Section 7: Contact
 * Scroll-animated contact section with copy-to-clipboard email, social links,
 * magnetic submit CTA, and animated form feedback.
 */
export function ContactSection() {
	const { contact } = portfolioData;

	const [copied, setCopied] = useState(false);
	const [form, setForm] = useState<FormState>({
		name: "",
		email: "",
		topic: "Software / Web Collaboration",
		message: "",
	});
	const [errors, setErrors] = useState<FormErrors>({});
	const [submittedName, setSubmittedName] = useState<string | null>(null);

	const handleCopyEmail = async () => {
		try {
			await navigator.clipboard.writeText(contact.email);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 2200);
		} catch {
			window.location.href = `mailto:${contact.email}`;
		}
	};

	const validate = (): FormErrors => {
		const nextErrors: FormErrors = {};
		if (!form.name.trim()) {
			nextErrors.name = "Please enter your name.";
		}
		if (!form.email.trim()) {
			nextErrors.email = "Please enter your email address.";
		} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
			nextErrors.email = "Please enter a valid email address.";
		}
		if (form.message.trim().length < 10) {
			nextErrors.message = "Please write a message (at least 10 characters).";
		}
		return nextErrors;
	};

	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const validationErrors = validate();
		setErrors(validationErrors);

		if (Object.keys(validationErrors).length > 0) {
			return;
		}

		setSubmittedName(form.name.trim());
		setForm({
			name: "",
			email: "",
			topic: "Software / Web Collaboration",
			message: "",
		});
	};

	return (
		<section
			id="contact"
			aria-label={`Contact ${portfolioData.personal.fullName}`}
			className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
		>
			<SectionDivider
				index="06"
				kicker="CONTACT"
				title={contact.heading}
				subtitle={contact.subtext}
				tone="coral"
			/>

			<div className="grid gap-8 lg:grid-cols-12">
				{/* Left: direct email + social links */}
				<motion.div
					initial={{ opacity: 0, x: -18 }}
					whileInView={{ opacity: 1, x: 0 }}
					viewport={{ once: true, amount: 0.2 }}
					transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
					className="flex min-w-0 flex-col justify-between gap-6 lg:col-span-5"
				>
					<div className="signal-card rounded-3xl p-6">
						<p className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--coral-ink)]">
							Direct Line
						</p>
						<h3 className="mt-2 font-display text-2xl font-bold text-[var(--ink)]">
							Say hello directly
						</h3>
						<p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
							{contact.directNote}
						</p>

						<div className="mt-5 flex flex-wrap items-center gap-2.5">
							<a
								href={`mailto:${contact.email}`}
								className="inline-flex max-w-full items-center gap-2 break-all rounded-2xl border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-2.5 font-mono-tech text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--violet)] hover:text-[var(--violet-ink)]"
							>
								<Mail
									className="h-4 w-4 text-[var(--violet-ink)]"
									aria-hidden="true"
								/>
								{contact.email}
							</a>

							<button
								type="button"
								onClick={handleCopyEmail}
								aria-live="polite"
								className="inline-flex items-center gap-1.5 rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-subtle)] px-3.5 py-2.5 font-mono-tech text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--lime)]"
							>
								{copied ? (
									<>
										<Check
											className="h-3.5 w-3.5 text-[var(--lime-accent)]"
											aria-hidden="true"
										/>
										Copied!
									</>
								) : (
									<>
										<Copy className="h-3.5 w-3.5" aria-hidden="true" />
										Copy Email
									</>
								)}
							</button>
						</div>
					</div>

					{/* Social links grid */}
					<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
						{contact.socials.map((social, idx) => (
							<motion.a
								key={social.id}
								href={social.href}
								target="_blank"
								rel="noreferrer"
								initial={{ opacity: 0, y: 12 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true, amount: 0.2 }}
								transition={{
									duration: 0.35,
									delay: idx * 0.05,
									ease: [0.22, 1, 0.36, 1],
								}}
								className="signal-card-interactive group flex items-center justify-between rounded-2xl p-4"
							>
								<div className="flex items-center gap-3">
									<span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[var(--ink)] transition-colors group-hover:bg-[var(--violet)] group-hover:text-white">
										{renderSocialIcon(social.id)}
									</span>
									<div>
										<p className="text-sm font-bold text-[var(--ink)]">
											{social.label}
										</p>
										<p className="font-mono-tech text-xs text-[var(--ink-muted)]">
											{social.handle}
										</p>
									</div>
								</div>
								<ArrowUpRight
									className="h-4 w-4 text-[var(--ink-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--ink)]"
									aria-hidden="true"
								/>
							</motion.a>
						))}
					</div>
				</motion.div>

				{/* Right: Front-end contact form */}
				<motion.div
					initial={{ opacity: 0, x: 18 }}
					whileInView={{ opacity: 1, x: 0 }}
					viewport={{ once: true, amount: 0.2 }}
					transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
					className="signal-card corner-brackets min-w-0 rounded-3xl p-6 sm:p-8 lg:col-span-7"
				>
					<form onSubmit={handleSubmit} noValidate className="space-y-4">
						<div className="grid gap-4 sm:grid-cols-2">
							<div>
								<label
									htmlFor="contact-name"
									className="mb-1.5 block font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--ink)]"
								>
									Your Name
								</label>
								<input
									id="contact-name"
									name="name"
									type="text"
									autoComplete="name"
									value={form.name}
									onChange={(e) => {
										setForm((prev) => ({ ...prev, name: e.target.value }));
										if (errors.name) {
											setErrors((prev) => ({ ...prev, name: undefined }));
										}
									}}
									aria-invalid={Boolean(errors.name)}
									aria-describedby={
										errors.name ? "contact-name-error" : undefined
									}
									placeholder="Your name"
									className="w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60"
								/>
								{errors.name ? (
									<p
										id="contact-name-error"
										className="mt-1 text-xs font-medium text-[var(--coral-ink)]"
									>
										{errors.name}
									</p>
								) : null}
							</div>

							<div>
								<label
									htmlFor="contact-email"
									className="mb-1.5 block font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--ink)]"
								>
									Email Address
								</label>
								<input
									id="contact-email"
									name="email"
									type="email"
									autoComplete="email"
									value={form.email}
									onChange={(e) => {
										setForm((prev) => ({ ...prev, email: e.target.value }));
										if (errors.email) {
											setErrors((prev) => ({ ...prev, email: undefined }));
										}
									}}
									aria-invalid={Boolean(errors.email)}
									aria-describedby={
										errors.email ? "contact-email-error" : undefined
									}
									placeholder="you@example.com"
									className="w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60"
								/>
								{errors.email ? (
									<p
										id="contact-email-error"
										className="mt-1 text-xs font-medium text-[var(--coral-ink)]"
									>
										{errors.email}
									</p>
								) : null}
							</div>
						</div>

						<div>
							<label
								htmlFor="contact-topic"
								className="mb-1.5 block font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--ink)]"
							>
								Topic
							</label>
							<select
								id="contact-topic"
								name="topic"
								value={form.topic}
								onChange={(e) =>
									setForm((prev) => ({ ...prev, topic: e.target.value }))
								}
								className="w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)]"
							>
								<option>Software / Web Collaboration</option>
								<option>Networking &amp; CCNA Study Chat</option>
								<option>Project Feedback</option>
								<option>General Hello</option>
							</select>
						</div>

						<div>
							<label
								htmlFor="contact-message"
								className="mb-1.5 block font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--ink)]"
							>
								Message
							</label>
							<textarea
								id="contact-message"
								name="message"
								rows={4}
								value={form.message}
								onChange={(e) => {
									setForm((prev) => ({ ...prev, message: e.target.value }));
									if (errors.message) {
										setErrors((prev) => ({ ...prev, message: undefined }));
									}
								}}
								aria-invalid={Boolean(errors.message)}
								aria-describedby={
									errors.message ? "contact-message-error" : undefined
								}
								placeholder="Tell me what you're building or exploring..."
								className="w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60"
							/>
							{errors.message ? (
								<p
									id="contact-message-error"
									className="mt-1 text-xs font-medium text-[var(--coral-ink)]"
								>
									{errors.message}
								</p>
							) : null}
						</div>

						<div className="flex flex-wrap items-center justify-between gap-4 pt-2">
							<MagneticButton>
								<button
									type="submit"
									className="inline-flex items-center gap-2 rounded-2xl border-2 border-[var(--border-strong)] bg-[var(--lime)] px-6 py-3 text-sm font-bold text-[#090B12] transition-transform hover:-translate-y-0.5"
									style={{ boxShadow: "var(--shadow-offset)" }}
								>
									Send Message
									<Send className="h-4 w-4" aria-hidden="true" />
								</button>
							</MagneticButton>

							<span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
								Front-end demo form · Ready for Formspree / API route
							</span>
						</div>

						<AnimatePresence>
							{submittedName ? (
								<motion.output
									initial={{ opacity: 0, y: 10 }}
									animate={{ opacity: 1, y: 0 }}
									exit={{ opacity: 0, y: -6 }}
									transition={{ duration: 0.25 }}
									aria-live="polite"
									className="block rounded-2xl border border-[var(--lime)] bg-[var(--lime-bg)] p-4 text-sm font-medium text-[var(--lime-ink)]"
								>
									Thanks, {submittedName}! Your message passed validation (demo
									mode). You can also reach me directly at{" "}
									<a
										href={`mailto:${contact.email}`}
										className="underline underline-offset-2"
									>
										{contact.email}
									</a>
									.
								</motion.output>
							) : null}
						</AnimatePresence>
					</form>
				</motion.div>
			</div>
		</section>
	);
}
