"use client";

import type { FormEvent } from "react";

const contactEmail = "shakirbarkati313@gmail.com";
const whatsappUrl = "https://wa.me/923213275166";

export function ContactSection() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const fields = [
      ["Name", formData.get("name")],
      ["Email", formData.get("email")],
      ["Business type", formData.get("businessType")],
      ["Project discussion", formData.get("discussion") || "Not provided"],
    ];

    const body = fields
      .map(([label, value]) => `${label}:\n${value}`)
      .join("\n\n");
    const subject = encodeURIComponent(
      "New Project Enquiry — Portfolio Website",
    );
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
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-fields">
            <label className="contact-field">
              <span>
                Your name <span aria-hidden="true">*</span>
              </span>
              <input
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Full name"
                required
              />
            </label>
            <label className="contact-field">
              <span>
                Email address <span aria-hidden="true">*</span>
              </span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
              />
            </label>
            <label className="contact-field contact-field-full">
              <span>
                Business type <span aria-hidden="true">*</span>
              </span>
              <select name="businessType" defaultValue="Other" required>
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
            </label>
            <label className="contact-field contact-field-full">
              <span>
                Project discussion{" "}
                <span className="contact-optional">(optional)</span>
              </span>
              <textarea
                name="discussion"
                rows={3}
                placeholder="Briefly describe what you need help with..."
              />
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
