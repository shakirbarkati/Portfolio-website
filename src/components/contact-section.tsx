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
      ["Company", formData.get("company") || "Not provided"],
      ["Country", formData.get("country")],
      ["Service", formData.get("service")],
      ["Estimated budget", formData.get("budget") || "Not specified"],
      ["Project details", formData.get("details")],
    ];

    const body = fields.map(([label, value]) => `${label}:\n${value}`).join("\n\n");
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
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-fields">
            <label className="contact-field">
              <span>Your name <span aria-hidden="true">*</span></span>
              <input name="name" type="text" autoComplete="name" placeholder="Full name" required />
            </label>
            <label className="contact-field">
              <span>Email address <span aria-hidden="true">*</span></span>
              <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
            </label>
            <label className="contact-field">
              <span>Company <span className="contact-optional">(optional)</span></span>
              <input name="company" type="text" autoComplete="organization" placeholder="Company or business name" />
            </label>
            <label className="contact-field">
              <span>Country <span aria-hidden="true">*</span></span>
              <input name="country" type="text" autoComplete="country-name" placeholder="Your country" required />
            </label>
            <label className="contact-field">
              <span>Service required <span aria-hidden="true">*</span></span>
              <select name="service" defaultValue="" required>
                <option value="" disabled>Select a service</option>
                <option>Custom CRM System</option>
                <option>Business Dashboard</option>
                <option>Custom Web Application</option>
                <option>Business Management System</option>
                <option>E-commerce Website</option>
                <option>WordPress Development</option>
                <option>Other / Not sure yet</option>
              </select>
            </label>
            <label className="contact-field">
              <span>Estimated budget <span className="contact-optional">(optional)</span></span>
              <select name="budget" defaultValue="">
                <option value="">Select a range (optional)</option>
                <option>Under $250</option>
                <option>$250–$500</option>
                <option>$500–$1,000</option>
                <option>$1,000–$3,000</option>
                <option>$3,000+</option>
                <option>Not sure yet</option>
              </select>
            </label>
            <label className="contact-field contact-field-full">
              <span>Project details <span aria-hidden="true">*</span></span>
              <textarea name="details" rows={5} placeholder="What are you looking to build, and what problem should it solve?" required />
            </label>
          </div>
          <button className="contact-submit" type="submit">Prepare Email Enquiry <span aria-hidden="true">↗</span></button>
          <p className="contact-form-note">
            This form prepares an email in your email application. Review it there
            and press Send to submit your enquiry.
          </p>
        </form>

        <aside className="contact-details" aria-label="Other ways to get in touch">
          <div>
            <span className="contact-detail-label">EMAIL</span>
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          </div>
          <div>
            <span className="contact-detail-label">WHATSAPP</span>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
          </div>
          <p>Prefer a quick conversation? Send a message and share what you have in mind.</p>
        </aside>
      </div>
    </section>
  );
}
