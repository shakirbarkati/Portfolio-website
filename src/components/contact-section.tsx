"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type FocusEvent } from "react";

const contactEmail = "shakirbarkati313@gmail.com";
const whatsappUrl = "https://wa.me/923213275166";
const businessTypes = [
  "Other",
  "Fabric & Textiles",
  "Fashion & Apparel",
  "Jewelry",
  "Electronics",
  "Food & Beverage",
  "Health & Beauty",
  "Home & Furniture",
  "Automotive",
  "Construction & Real Estate",
  "Education & Training",
  "Retail & Wholesale",
  "Professional Services",
  "Technology & Software",
] as const;

type FieldName = "name" | "email" | "businessType" | "discussion";
type FieldErrors = Partial<Record<FieldName, string>>;
type Confirmation = { name: string; email: string };

function getFieldError(field: FieldName, value: string) {
  const trimmedValue = value.trim();

  if (field === "name") {
    if (!trimmedValue) return "Please enter your name.";
    if (trimmedValue.length < 2) return "Name must be at least 2 characters.";
    if (trimmedValue.length > 80) return "Name must be 80 characters or fewer.";
  }

  if (field === "email") {
    if (!trimmedValue) return "Please enter your email address.";
    if (trimmedValue.length > 254) return "Email must be 254 characters or fewer.";
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(trimmedValue)) {
      return "Enter a valid email address, such as name@example.com.";
    }
  }

  if (field === "businessType" && !businessTypes.includes(trimmedValue as (typeof businessTypes)[number])) {
    return "Please select a valid business type.";
  }

  if (field === "discussion" && value.length > 500) {
    return "Keep your message within 500 characters.";
  }

  return "";
}

export function ContactSection() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const confirmationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (confirmation) confirmationRef.current?.focus();
  }, [confirmation]);

  function validateAndStore(field: FieldName, value: string) {
    const error = getFieldError(field, value);
    setErrors((current) => {
      const next = { ...current };
      if (error) next[field] = error;
      else delete next[field];
      return next;
    });
    return error;
  }

  function handleBlur(event: FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    validateAndStore(event.currentTarget.name as FieldName, event.currentTarget.value);
  }

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const field = event.currentTarget.name as FieldName;
    if (errors[field]) validateAndStore(field, event.currentTarget.value);
    if (submitError) setSubmitError("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const fields: FieldName[] = ["name", "email", "businessType", "discussion"];
    const nextErrors: FieldErrors = {};

    fields.forEach((field) => {
      const error = getFieldError(field, String(formData.get(field) ?? ""));
      if (error) nextErrors[field] = error;
    });

    setErrors(nextErrors);
    setSubmitError("");

    const firstInvalidField = fields.find((field) => nextErrors[field]);
    if (firstInvalidField) {
      const invalidElement = form.elements.namedItem(firstInvalidField);
      if (invalidElement instanceof HTMLElement) {
        invalidElement.focus();
        invalidElement.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const payload = {
      name,
      email,
      businessType: String(formData.get("businessType") ?? ""),
      discussion: String(formData.get("discussion") ?? "").trim(),
      website: String(formData.get("website") ?? ""),
    };

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (!response.ok) {
        if (result.errors && typeof result.errors === "object") {
          const serverErrors = result.errors as FieldErrors;
          setErrors(serverErrors);
          const firstServerError = fields.find((field) => serverErrors[field]);
          if (firstServerError) {
            const invalidElement = form.elements.namedItem(firstServerError);
            if (invalidElement instanceof HTMLElement) {
              invalidElement.focus();
              invalidElement.scrollIntoView({ behavior: "smooth", block: "center" });
            }
          } else {
            setSubmitError(result.message || "Your message could not be sent. Please try again.");
          }
        } else {
          setSubmitError(result.message || "Your message could not be sent. Please try again.");
        }
        return;
      }

      form.reset();
      setErrors({});
      setConfirmation({ name, email });

      // Load the animation only after a successful server response.
      void import("canvas-confetti").then(({ default: confetti }) => {
        confetti({
          particleCount: 150,
          spread: 115,
          startVelocity: 42,
          gravity: 0.9,
          ticks: 230,
          scalar: 0.85,
          origin: { x: 0.5, y: 0.58 },
          colors: ["#14213D", "#20C7B7", "#FF6B4A", "#F5F7FA"],
          resize: true,
          useWorker: true,
          disableForReducedMotion: true,
          zIndex: 9999,
        });
      }).catch(() => {
        // The email is already sent; a missing animation must not affect success.
      });
    } catch {
      setSubmitError("We couldn’t send your message right now. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleSendAnother() {
    setConfirmation(null);
    setErrors({});
    setSubmitError("");
  }

  return (
    <section id="contact" className="content-section content-section-contact">
      <div className="contact-intro">
        <p className="eyebrow">LET’S WORK TOGETHER</p>
        <h2>Have a project in mind? Let’s talk.</h2>
        <p className="about-copy">
          Tell me a little about your business, the challenge you want to solve,
          or the digital solution you have in mind. I’ll review your enquiry and
          we can discuss the next steps.
        </p>
      </div>

      <div className="contact-layout">
        {confirmation ? (
          <div className="contact-confirmation" ref={confirmationRef} tabIndex={-1} aria-labelledby="contact-thank-you-title" aria-live="polite">
            <span className="contact-confirmation-kicker">MESSAGE SENT SUCCESSFULLY</span>
            <h3 id="contact-thank-you-title">Thank You!</h3>
            <p className="contact-confirmation-greeting">Thank you, {confirmation.name}.</p>
            <p className="contact-confirmation-copy">
              Your enquiry has reached my inbox. I appreciate you taking the time
              to share your project with me. I’ll review the details and get in
              touch to discuss the next steps.
            </p>
            <div className="contact-confirmation-details">
              <span>CONFIRMATION DETAILS</span>
              <strong>{confirmation.name}</strong>
              <a href={`mailto:${confirmation.email}`}>{confirmation.email}</a>
            </div>
            <p className="contact-confirmation-signoff">Think. Design. Develop.</p>
            <button className="contact-submit contact-send-another" type="button" onClick={handleSendAnother}>
              Send Another Message <span aria-hidden="true">↗</span>
            </button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="contact-fields">
              <label className="contact-field">
                <span>Your name <span aria-hidden="true">*</span></span>
                <input
                  id="contact-name" name="name" type="text" autoComplete="name"
                  placeholder="Full name" required minLength={2} maxLength={80}
                  aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "contact-name-error" : undefined}
                  onBlur={handleBlur} onChange={handleChange}
                />
                <span className="contact-error" id="contact-name-error" role="alert" aria-live="polite">{errors.name ?? ""}</span>
              </label>
              <label className="contact-field">
                <span>Email address <span aria-hidden="true">*</span></span>
                <input
                  id="contact-email" name="email" type="email" autoComplete="email"
                  placeholder="you@example.com" required maxLength={254}
                  aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined}
                  onBlur={handleBlur} onChange={handleChange}
                />
                <span className="contact-error" id="contact-email-error" role="alert" aria-live="polite">{errors.email ?? ""}</span>
              </label>
              <label className="contact-field contact-field-full">
                <span>Business type <span aria-hidden="true">*</span></span>
                <select
                  id="contact-business-type" name="businessType" defaultValue="Other" required
                  aria-invalid={Boolean(errors.businessType)} aria-describedby={errors.businessType ? "contact-business-type-error" : undefined}
                  onBlur={handleBlur} onChange={handleChange}
                >
                  {businessTypes.map((type) => <option key={type}>{type}</option>)}
                </select>
                <span className="contact-error" id="contact-business-type-error" role="alert" aria-live="polite">{errors.businessType ?? ""}</span>
              </label>
              <label className="contact-field contact-field-full">
                <span>Project discussion <span className="contact-optional">(optional)</span></span>
                <textarea
                  id="contact-discussion" name="discussion" rows={3} maxLength={500}
                  placeholder="Briefly describe what you need help with..."
                  aria-invalid={Boolean(errors.discussion)} aria-describedby={errors.discussion ? "contact-discussion-error" : undefined}
                  onBlur={handleBlur} onChange={handleChange}
                />
                <span className="contact-error" id="contact-discussion-error" role="alert" aria-live="polite">{errors.discussion ?? ""}</span>
              </label>
            </div>
            <div className="contact-honeypot" aria-hidden="true">
              <label htmlFor="contact-website">Leave this field empty</label>
              <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            {submitError && <p className="contact-submit-error" role="alert">{submitError}</p>}
            <button className="contact-submit" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending your message…" : "Send Project Enquiry"}
              {!isSubmitting && <span aria-hidden="true">↗</span>}
            </button>
            <p className="contact-form-note" aria-live="polite">
              {isSubmitting ? "Please wait while your enquiry is securely delivered." : "Your details are sent securely and used only to respond to your enquiry."}
            </p>
          </form>
        )}

        <aside className="contact-details" aria-label="Other ways to get in touch">
          <div>
            <span className="contact-detail-label">EMAIL</span>
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          </div>
          <div>
            <span className="contact-detail-label">WHATSAPP</span>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
          </div>
          <div className="contact-quick-note">
            <span className="contact-quick-label">QUICK CONVERSATION</span>
            <p>Prefer a quick conversation? Send a message and share what you have in mind. I’ll be happy to discuss your idea.</p>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">Message me on WhatsApp <span aria-hidden="true">↗</span></a>
          </div>
        </aside>
      </div>
    </section>
  );
}
