"use client";

import {
  useId,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";

const businessTypes = [
  { category: "Other", items: ["Custom Business Type"] },
  {
    category: "Medical",
    items: ["Doctor", "Clinic", "Pharmacy", "Laboratory"],
  },
  {
    category: "Education",
    items: ["School", "College", "Academy", "Training Institute"],
  },
  {
    category: "Retail",
    items: ["Grocery", "Clothing", "Electronics", "General Store"],
  },
  {
    category: "E-commerce",
    items: ["Online Store", "Marketplace", "Subscription Store"],
  },
  {
    category: "Real Estate",
    items: ["Agency", "Property Dealer", "Construction", "Property Management"],
  },
  {
    category: "Food & Hospitality",
    items: ["Restaurant", "Cafe", "Bakery", "Hotel"],
  },
  {
    category: "Professional Services",
    items: ["Consultancy", "Legal", "Accounting", "Marketing"],
  },
  {
    category: "Automotive",
    items: ["Car Dealership", "Workshop", "Spare Parts", "Rental"],
  },
  {
    category: "Logistics",
    items: ["Courier", "Transport", "Warehouse", "Delivery"],
  },
  {
    category: "Manufacturing",
    items: ["Factory", "Distributor", "Supplier", "Wholesaler"],
  },
  {
    category: "Finance",
    items: ["Accounting Firm", "Insurance", "Financial Consultancy"],
  },
  {
    category: "Technology",
    items: ["Software House", "IT Services", "SaaS", "Startup"],
  },
  {
    category: "Beauty & Wellness",
    items: ["Salon", "Spa", "Fitness", "Wellness Centre"],
  },
  {
    category: "Travel",
    items: ["Travel Agency", "Tour Operator", "Ticketing", "Tourism"],
  },
];

type Option = { value: string; label: string };

export function ContactSection() {
  const listboxId = useId();
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [message, setMessage] = useState("");
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [formMessage, setFormMessage] = useState("");
  const [website, setWebsite] = useState("");

  const options = useMemo<Option[]>(() => {
    const normalized = query.trim().toLowerCase();
    return businessTypes.flatMap((group) =>
      group.items
        .map((item) => ({
          value: group.category + " — " + item,
          label: group.category + " — " + item,
        }))
        .filter(
          (option) =>
            !normalized || option.label.toLowerCase().includes(normalized),
        ),
    );
  }, [query]);

  const showCustomOption = query.trim().length > 0 && options.length === 0;

  function chooseBusinessType(value: string) {
    setBusinessType(value);
    setQuery(value);
    setIsOpen(false);
    setErrors((current) => ({ ...current, businessType: "" }));
  }

  function handleBusinessKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((index) =>
        Math.min(index + 1, Math.max(options.length - 1, 0)),
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((index) => Math.max(index - 1, 0));
    } else if (event.key === "Enter" && isOpen) {
      event.preventDefault();
      if (showCustomOption) chooseBusinessType(query.trim());
      else if (options[activeIndex])
        chooseBusinessType(options[activeIndex].value);
    } else if (event.key === "Escape") {
      setIsOpen(false);
    }
  }

  function validate() {
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = "Please enter your name.";
    if (!contact.trim()) {
      nextErrors.contact = "Please enter an email address or phone number.";
    } else {
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.trim());
      const digits = contact.replace(/\D/g, "");
      const isPhone = digits.length >= 7 && digits.length <= 15;
      if (!isEmail && !isPhone) {
        nextErrors.contact = "Enter a valid email address or phone number.";
      }
    }
    if (!businessType.trim())
      nextErrors.businessType = "Please select or enter your business type.";
    if (!message.trim())
      nextErrors.message = "Please tell me a little about your project.";
    else if (message.trim().length < 10)
      nextErrors.message =
        "Please add a little more detail (at least 10 characters).";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormMessage("");
    if (!validate()) {
      setStatus("idle");
      return;
    }

    setStatus("loading");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          contact: contact.trim(),
          businessType: businessType.trim(),
          message: message.trim(),
          website,
        }),
      });
      const result = (await response.json()) as { message?: string };
      if (!response.ok)
        throw new Error(result.message || "Your message could not be sent.");
      setStatus("success");
      setFormMessage(
        "Thanks — your message has been sent. I’ll get back to you as soon as possible.",
      );
      setName("");
      setContact("");
      setBusinessType("");
      setQuery("");
      setMessage("");
      setWebsite("");
      setErrors({});
    } catch (error) {
      setStatus("error");
      setFormMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again or contact me directly.",
      );
    }
  }

  return (
    <section
      id="contact"
      className="content-section content-section-contact"
      aria-labelledby="contact-heading"
    >
      <div className="contact-layout">
        <div className="contact-copy">
          <p className="eyebrow">LET’S TALK</p>
          <h2 id="contact-heading">Tell me what your business needs.</h2>
          <p className="contact-intro">
            Share the challenge, workflow, or idea you want to improve. I’ll
            review the details and get back to you to discuss a practical next
            step.
          </p>
          <a
            className="contact-direct-link"
            href="mailto:shakirbarkati313@gmail.com"
          >
            shakirbarkati313@gmail.com
          </a>
          <a
            className="contact-direct-link"
            href="https://wa.me/923213275166"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp: +92 321 3275166
          </a>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="contact-field">
            <label htmlFor="contact-name">Name</label>
            <input
              id="contact-name"
              name="name"
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
            />
            {errors.name && (
              <p className="field-error" id="contact-name-error">
                {errors.name}
              </p>
            )}
          </div>

          <div className="contact-field">
            <label htmlFor="contact-detail">Email or Phone</label>
            <input
              id="contact-detail"
              name="contact"
              autoComplete="off"
              value={contact}
              onChange={(event) => setContact(event.target.value)}
              placeholder="you@example.com or +92..."
              aria-invalid={Boolean(errors.contact)}
              aria-describedby={
                errors.contact ? "contact-detail-error" : undefined
              }
            />
            {errors.contact && (
              <p className="field-error" id="contact-detail-error">
                {errors.contact}
              </p>
            )}
          </div>

          <div className="contact-field contact-business-field">
            <label htmlFor={inputId}>Business Type</label>
            <input
              ref={inputRef}
              id={inputId}
              name="businessType"
              role="combobox"
              aria-autocomplete="list"
              aria-expanded={isOpen}
              aria-controls={listboxId}
              aria-activedescendant={
                isOpen && options[activeIndex]
                  ? listboxId + "-option-" + activeIndex
                  : isOpen && showCustomOption
                    ? listboxId + "-custom-option"
                    : undefined
              }
              autoComplete="off"
              onBlur={() => setIsOpen(false)}
              value={query}
              onFocus={() => setIsOpen(true)}
              onChange={(event) => {
                setQuery(event.target.value);
                setBusinessType("");
                setActiveIndex(0);
                setIsOpen(true);
              }}
              onKeyDown={handleBusinessKeyDown}
              placeholder="Search your business type"
              aria-invalid={Boolean(errors.businessType)}
              aria-describedby={
                errors.businessType ? "contact-business-error" : undefined
              }
            />
            {isOpen && (options.length > 0 || showCustomOption) && (
              <ul
                className="business-options"
                id={listboxId}
                role="listbox"
                aria-label="Business type suggestions"
              >
                {options.map((option, index) => (
                  <li
                    id={listboxId + "-option-" + index}
                    role="option"
                    aria-selected={activeIndex === index}
                    className={
                      activeIndex === index
                        ? "business-option is-active"
                        : "business-option"
                    }
                    key={option.value}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => chooseBusinessType(option.value)}
                  >
                    {option.label}
                  </li>
                ))}
                {showCustomOption && (
                  <li
                    id={listboxId + "-custom-option"}
                    role="option"
                    aria-selected={true}
                    className="business-option business-option-custom"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => chooseBusinessType(query.trim())}
                  >
                    Use “{query.trim()}” as a custom business type
                  </li>
                )}
              </ul>
            )}
            {errors.businessType && (
              <p className="field-error" id="contact-business-error">
                {errors.businessType}
              </p>
            )}
            <p className="field-hint">
              Choose a suggestion or enter your own business type.
            </p>
          </div>

          <div className="contact-field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="What would you like to build or improve?"
              aria-invalid={Boolean(errors.message)}
              aria-describedby={
                errors.message ? "contact-message-error" : undefined
              }
            />
            {errors.message && (
              <p className="field-error" id="contact-message-error">
                {errors.message}
              </p>
            )}
          </div>

          <div className="contact-honeypot" aria-hidden="true">
            <label htmlFor="contact-website">Leave this field empty</label>
            <input
              id="contact-website"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
            />
          </div>

          <button
            className="hero-about-link contact-submit"
            type="submit"
            disabled={status === "loading"}
            aria-busy={status === "loading"}
          >
            {status === "loading" ? "Sending..." : "Send to"}
          </button>
          <p className="contact-privacy-note">
            Please do not include passwords or payment details. See the{" "}
            <a href="/privacy-policy">Privacy Policy</a> note.
          </p>
          <div
            className="contact-form-feedback"
            aria-live="polite"
            role={status === "error" ? "alert" : "status"}
          >
            {formMessage && (
              <p
                className={status === "success" ? "form-success" : "form-error"}
              >
                {formMessage}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
