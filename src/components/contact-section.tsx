"use client";

import { useState, type ChangeEvent, type FormEvent, type FocusEvent } from "react";

const contactEmail = "shakirbarkati313@gmail.com";
const whatsappUrl = "https://wa.me/923213275166";

type FieldName = "name" | "email" | "businessType" | "discussion";
type FieldErrors = Partial<Record<FieldName, string>>;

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
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedValue)) {
      return "Enter a valid email address, such as name@example.com.";
    }
  }

  if (field === "businessType" && !trimmedValue) {
    return "Please select your business type.";
  }

  if (field === "discussion" && value.length > 500) {
    return "Keep your message within 500 characters.";
  }

  return "";
}

export function ContactSection() {
  const [errors, setErrors] = useState<FieldErrors>({});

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
    const field = event.currentTarget.name as FieldName;
    validateAndStore(field, event.currentTarget.value);
  }

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const field = event.currentTarget.name as FieldName;
    if (errors[field]) validateAndStore(field, event.currentTarget.value);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const fields: FieldName[] = ["name", "email", "businessType", "discussion"];
    const nextErrors: FieldErrors = {};

    fields.forEach((field) => {
      const error = getFieldError(field, String(formData.get(field) ?? ""));
      if (error) nextErrors[field] = error;
    });

    setErrors(nextErrors);

    const firstInvalidField = fields.find((field) => nextErrors[field]);
    if (firstInvalidField) {
      const invalidElement = form.elements.namedItem(firstInvalidField);
      if (invalidElement instanceof HTMLElement) {
        invalidElement.focus();
        invalidElement.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    const messageFields = [
      ["Name", formData.get("name")],
      ["Email", formData.get("email")],
      ["Business type", formData.get("businessType")],
      ["Project discussion", formData.get("discussion") || "Not provided"],
    ];

    const body = messageFields.map(([label, value]) => `${label}:\n${value}`).join("\n\n");
    const subject = encodeURIComponent("New Project Enquiry — Portfolio Website");
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${encodeURIComponent(body)}`;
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
                <option>Other</option>
                <option>Fabric & Textiles</option>
                <option>Fashion & Apparel</option>
                <option>Jewelry</option>
                <option>Electronics</option>
                <option>Food & Beverage</option>
                <option>Health & Beauty</option>
                <option>Home & Furniture</option>
                <option>Automotive</option>
                <option>Construction & Real Estate</option>
                <option>Education & Training</option>
                <option>Retail & Wholesale</option>
                <option>Professional Services</option>
                <option>Technology & Software</option>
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
          <button className="contact-submit" type="submit">
            Prepare Email Enquiry <span aria-hidden="true">↗</span>
          </button>
          <p className="contact-form-note">
            This form prepares an email in your email application. Review it
            there and press Send to submit your enquiry.
          </p>
        </form>

        <aside
          className="contact-details"
          aria-label="Other ways to get in touch"
        >
          <div>
            <span className="contact-detail-label">EMAIL</span>
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          </div>
          <div>
            <span className="contact-detail-label">WHATSAPP</span>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </a>
          </div>
          <div className="contact-quick-note">
            <span className="contact-quick-label">QUICK CONVERSATION</span>
            <p>
              Prefer a quick conversation? Send a message and share what you
              have in mind. I’ll be happy to discuss your idea.
            </p>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              Message me on WhatsApp
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
