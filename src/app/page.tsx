import Image from "next/image";
import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa6";
import { SiteHeader } from "@/components/site-header";
import { ProjectShowcase } from "@/components/project-showcase";
import { ContactSection } from "@/components/contact-section";

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/shakir-barkati-27331427b",
    icon: FaLinkedinIn,
  },
  { label: "GitHub", href: "https://github.com/shakirbarkati", icon: FaGithub },
  {
    label: "Instagram",
    href: "https://www.instagram.com/shakirbarkati.dev/",
    icon: FaInstagram,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/shakirbarkati.dev313",
    icon: FaFacebookF,
  },
];

export default function Home() {
  return (
    <main className="portfolio-shell">
      <section className="content-panel" aria-label="Portfolio content">
        <SiteHeader />
        <div className="content-scroll">
          <section id="home" className="content-section">
            <p className="eyebrow hero-eyebrow">THINK. DESIGN. DEVELOP.</p>
            <h1>Muhammad Shakir Barkati</h1>
            <p className="hero-tagline">
              Your digital partner — understanding business workflows and
              turning them into practical digital solutions.
            </p>
            <div className="hero-divider" aria-hidden="true" />
            <div
              className="technology-list"
              aria-label="Technologies I work with"
            >
              <p className="eyebrow">TECHNOLOGIES I WORK WITH</p>
              <p className="technology-names">
                HTML · CSS · JavaScript · TypeScript · React · Next.js ·
                Tailwind CSS · PHP · WordPress · MongoDB
              </p>
            </div>
            <a className="hero-about-link" href="#about">
              Get to Know Me
            </a>
          </section>

          <section id="about" className="content-section content-section-about">
            <p className="eyebrow">A LITTLE ABOUT ME</p>
            <h2>I build around the way your business works.</h2>
            <p className="about-copy">
              I’m Muhammad Shakir Barkati, an independent web developer and
              business solutions partner. I believe good digital solutions start
              with understanding the people, processes, and everyday challenges
              behind a business.
            </p>
            <p className="about-copy">
              From custom CRM systems and business dashboards to web
              applications and e-commerce websites, my focus is on turning
              business needs into practical, reliable digital tools — not just
              writing code.
            </p>
            <p className="about-copy">
              My approach is simple: understand your business first, then shape
              the right digital solution around its goals, workflows, and
              people.
            </p>
            <p className="about-signature">Think. Design. Develop.</p>
            <a
              className="hero-about-link about-services-link"
              href="#what-i-do"
            >
              Explore What I Do
            </a>
          </section>

          <section
            id="what-i-do"
            className="content-section content-section-services"
          >
            <p className="eyebrow">WHAT I DO</p>
            <h2>Digital solutions built around your business needs.</h2>
            <p className="about-copy">
              Practical tools and websites designed to make everyday business
              work clearer, easier, and more efficient.
            </p>
            <ul className="service-list">
              <li>
                <span className="service-number">01</span>
                <span className="service-name">Custom CRM Systems</span>
              </li>
              <li>
                <span className="service-number">02</span>
                <span className="service-name">Business Dashboards</span>
              </li>
              <li>
                <span className="service-number">03</span>
                <span className="service-name">Custom Web Applications</span>
              </li>
              <li>
                <span className="service-number">04</span>
                <span className="service-name">
                  Business Management Systems
                </span>
              </li>
              <li>
                <span className="service-number">05</span>
                <span className="service-name">E-commerce Websites</span>
              </li>
              <li>
                <span className="service-number">06</span>
                <span className="service-name">
                  WordPress Development, Plugins & Themes
                </span>
              </li>
            </ul>
            <a className="hero-about-link projects-cta" href="#projects">
              View My Work
            </a>
          </section>

          <section
            id="projects"
            className="content-section content-section-projects"
          >
            <p className="eyebrow">SELECTED WORK</p>
            <h2>Projects built to solve real-world needs.</h2>
            <p className="about-copy">
              A selection of websites and applications I have worked on. Explore
              the live projects below.
            </p>
            <ProjectShowcase />
            <a className="section-next-link" href="#skills">
              Explore Skills &amp; Technologies
            </a>
          </section>

          <section
            id="skills"
            className="content-section content-section-skills"
          >
            <p className="eyebrow">SKILLS & TECHNOLOGIES</p>
            <h2>Tools I use to turn ideas into working solutions.</h2>
            <p className="about-copy">
              A practical toolkit for building and supporting business-focused
              websites and applications.
            </p>
            <div className="skills-grid">
              <div className="skill-group">
                <div className="skill-group-heading">
                  <span className="skill-group-number">01</span>
                  <h3>Frontend Development</h3>
                </div>
                <div
                  className="skill-tags"
                  aria-label="Frontend development skills"
                >
                  <span>HTML5</span>
                  <span>CSS3</span>
                  <span>JavaScript</span>
                  <span>TypeScript</span>
                  <span>React</span>
                  <span>Next.js</span>
                  <span>Tailwind CSS</span>
                </div>
              </div>
              <div className="skill-group">
                <div className="skill-group-heading">
                  <span className="skill-group-number">02</span>
                  <h3>Backend & Databases</h3>
                </div>
                <div
                  className="skill-tags"
                  aria-label="Backend and database skills"
                >
                  <span>Node.js</span>
                  <span>Express.js</span>
                  <span>PHP</span>
                  <span>MongoDB</span>
                  <span>Mongoose</span>
                  <span>REST APIs</span>
                </div>
              </div>
              <div className="skill-group">
                <div className="skill-group-heading">
                  <span className="skill-group-number">03</span>
                  <h3>CMS & E-commerce</h3>
                </div>
                <div
                  className="skill-tags"
                  aria-label="CMS and e-commerce skills"
                >
                  <span>WordPress</span>
                  <span>Custom Themes</span>
                  <span>Custom Plugins</span>
                  <span>WooCommerce</span>
                </div>
              </div>
              <div className="skill-group">
                <div className="skill-group-heading">
                  <span className="skill-group-number">04</span>
                  <h3>Tools & Workflow</h3>
                </div>
                <div
                  className="skill-tags"
                  aria-label="Tools and workflow skills"
                >
                  <span>Git</span>
                  <span>GitHub</span>
                  <span>Vercel</span>
                  <span>Responsive UI</span>
                  <span>API Integration</span>
                </div>
              </div>
            </div>
            <a className="section-next-link" href="#experience">
              Explore Professional Journey
            </a>
          </section>

          <section
            id="experience"
            className="content-section content-section-experience"
          >
            <p className="eyebrow">PROFESSIONAL JOURNEY</p>
            <h2>Experience shaped by real projects and people.</h2>
            <p className="about-copy">
              A path across web development, practical problem-solving, and
              teaching.
            </p>
            <div className="experience-list">
              <article className="experience-item">
                <div className="experience-meta">
                  <span className="experience-number">01</span>
                  <span className="experience-date">2023 – 2026</span>
                </div>
                <div className="experience-content">
                  <h3>Junior Developer</h3>
                  <p className="experience-company">Clouds Court</p>
                  <ul>
                    <li>
                      Contributed to the development and improvement of
                      web-based solutions.
                    </li>
                    <li>
                      Worked on implementing interface features and practical
                      application requirements.
                    </li>
                    <li>
                      Collaborated with the team to turn project requirements
                      into working features.
                    </li>
                  </ul>
                </div>
              </article>
              <article className="experience-item">
                <div className="experience-meta">
                  <span className="experience-number">02</span>
                  <span className="experience-date">Jan 2024 – Jun 2025</span>
                </div>
                <div className="experience-content">
                  <h3>UI/UX & WordPress Developer</h3>
                  <p className="experience-company">CreativeBird</p>
                  <ul>
                    <li>
                      Worked on website interfaces and user-focused page
                      layouts.
                    </li>
                    <li>
                      Built and customized WordPress websites to match project
                      requirements.
                    </li>
                    <li>
                      Focused on responsive presentation and clear user
                      experiences.
                    </li>
                  </ul>
                </div>
              </article>
              <article className="experience-item">
                <div className="experience-meta">
                  <span className="experience-number">03</span>
                  <span className="experience-date">2026 – Present</span>
                </div>
                <div className="experience-content">
                  <h3>Web Development Teacher & Trainer</h3>
                  <p className="experience-company">
                    The Memon Institute of Future Learning
                  </p>
                  <ul>
                    <li>
                      Teach foundational and modern web development concepts.
                    </li>
                    <li>
                      Guide learners through practical exercises and coding
                      assignments.
                    </li>
                    <li>
                      Encourage project-based learning and problem-solving
                      skills.
                    </li>
                  </ul>
                </div>
              </article>
            </div>
            <a className="section-next-link" href="#education">
              Explore Education &amp; Continuous Learning
            </a>
          </section>

          <section
            id="education"
            className="content-section content-section-education"
          >
            <p className="eyebrow">EDUCATION & CONTINUOUS LEARNING</p>
            <h2>Learning through formal study, training, and practice.</h2>
            <p className="about-copy">
              My learning journey combines formal education, focused technical
              training, and independent online study.
            </p>

            <div className="education-list">
              <article className="education-item">
                <div className="education-meta">
                  <span className="education-number">01</span>
                  <span className="education-date">2020 – 2026</span>
                </div>
                <div className="education-content">
                  <h3>BA — Dars-e-Nizami</h3>
                  <p className="education-institute">Tanzeem-ul-Madaris</p>
                  <p>
                    BA completed in 2026. Dars-e-Nizami studies are continuing;
                    currently studying in 8th Darja. Any further degree
                    equivalency remains subject to the relevant approval.
                  </p>
                </div>
              </article>
              <article className="education-item">
                <div className="education-meta">
                  <span className="education-number">02</span>
                  <span className="education-date">2023</span>
                </div>
                <div className="education-content">
                  <h3>AI Chatbot Training</h3>
                  <p className="education-institute">
                    Saylani Mass IT Training (SMIT)
                  </p>
                  <p>Completed AI chatbot training.</p>
                </div>
              </article>
              <article className="education-item">
                <div className="education-meta">
                  <span className="education-number">03</span>
                  <span className="education-date">2026</span>
                </div>
                <div className="education-content">
                  <h3>Web Development Training</h3>
                  <p className="education-institute">
                    Saylani Mass IT Training (SMIT)
                  </p>
                  <p>Completed web development training.</p>
                </div>
              </article>
            </div>

            <div className="education-self-learning">
              <span className="education-number">ONGOING</span>
              <p>
                <strong>Independent learning</strong> — I continue to develop my
                skills through online learning, YouTube tutorials, technical
                blogs, and hands-on self-study.
              </p>
            </div>
            <a className="section-next-link" href="#why-work-with-me">
              Why Work With Me
            </a>
          </section>

          <section
            id="why-work-with-me"
            className="content-section content-section-why"
          >
            <div className="why-intro">
              <p className="eyebrow">WHY WORK WITH ME</p>
              <h2 className="why-heading">
                <span>More than development.</span>
                <span>A partner for your business.</span>
              </h2>
              <p className="about-copy">
                I bring practical project experience, a business-first mindset,
                and a clear approach to building digital solutions around your
                needs.
              </p>
            </div>
            <div className="why-grid">
              <article className="why-card why-card-featured">
                <span className="why-number">01</span>
                <h3>Business before code</h3>
                <p>
                  I take time to understand your goals, workflows, and everyday
                  challenges before shaping a solution.
                </p>
              </article>
              <article className="why-card">
                <span className="why-number">02</span>
                <h3>Practical project experience</h3>
                <p>
                  Experience across web development, WordPress projects, user
                  interfaces, and working with teams.
                </p>
              </article>
              <article className="why-card">
                <span className="why-number">03</span>
                <h3>Solutions shaped around you</h3>
                <p>
                  Your requirements guide the approach, features, and tools —
                  not a one-size-fits-all template.
                </p>
              </article>
              <article className="why-card">
                <span className="why-number">04</span>
                <h3>Clear communication</h3>
                <p>
                  Understandable updates, practical discussions, and alignment
                  on expectations throughout the project.
                </p>
              </article>
              <article className="why-card">
                <span className="why-number">05</span>
                <h3>Care for quality</h3>
                <p>
                  Attention to usability, responsive layouts, testing, and
                  maintainable implementation.
                </p>
              </article>
              <article className="why-card">
                <span className="why-number">06</span>
                <h3>Support with clarity</h3>
                <p>
                  Handover and any ongoing support are discussed clearly, so you
                  know what to expect.
                </p>
              </article>
            </div>
            <a
              className="why-cta"
              href="mailto:shakirbarkati313@gmail.com?subject=Let%27s%20Discuss%20My%20Project"
            >
              Let’s discuss your project <span aria-hidden="true">↗</span>
            </a>
          </section>

          <section id="faq" className="content-section content-section-faq">
            <p className="eyebrow">FREQUENTLY ASKED QUESTIONS</p>
            <h2>Clear answers before we get started.</h2>
            <p className="about-copy">
              A few useful details about working together, project planning, payments, and support.
            </p>

            <div className="faq-list">
              <details className="faq-item">
                <summary className="faq-question">What types of projects do you work on?</summary>
                <div className="faq-answer">
                  I build custom CRM systems, business dashboards, web applications, business management tools, e-commerce websites, and WordPress websites, themes, and plugins. We can discuss your requirements to identify the right solution.
                </div>
              </details>
              <details className="faq-item">
                <summary className="faq-question">How do you calculate project pricing?</summary>
                <div className="faq-answer">
                  Pricing is project-based. I first understand your business needs, required features, scope, and expected timeline. After that, I share a proposed scope and estimate before any work begins.
                </div>
              </details>
              <details className="faq-item">
                <summary className="faq-question">How are project payments handled?</summary>
                <div className="faq-answer">
                  Payments are arranged in agreed milestones: 30% to begin, followed by 20%, 20%, 20%, and the final 10% before handover. The milestone plan and deliverables are confirmed with you before the project starts.
                </div>
              </details>
              <details className="faq-item">
                <summary className="faq-question">Do you work with clients outside Pakistan?</summary>
                <div className="faq-answer">
                  Yes. I can collaborate remotely with businesses and teams in Pakistan and internationally. Project communication, updates, and meetings can be arranged online.
                </div>
              </details>
              <details className="faq-item">
                <summary className="faq-question">Will I receive training after the project is completed?</summary>
                <div className="faq-answer">
                  Yes, when the solution requires it, I provide a recorded walkthrough and live training to help you understand the main features and day-to-day use of your system.
                </div>
              </details>
              <details className="faq-item">
                <summary className="faq-question">What support is included after delivery?</summary>
                <div className="faq-answer">
                  The project includes 15 days of post-delivery support for issues related to the delivered work. Further maintenance, new features, or ongoing support can be arranged separately.
                </div>
              </details>
              <details className="faq-item">
                <summary className="faq-question">How can I discuss my project or request a quote?</summary>
                <div className="faq-answer">
                  Send a short description of your business, the problem you want to solve, and the features you have in mind. I’ll review the details and get back to you to discuss the next steps.
                </div>
              </details>
            </div>

            <a className="faq-contact-link" href="mailto:shakirbarkati313@gmail.com?subject=Project%20Enquiry">
              Discuss Your Project
            </a>
          </section>

          <ContactSection />
        </div>
      </section>

      <aside className="visual-panel" aria-label="Portrait and social links">
        <div className="portrait-frame">
          <Image
            src="/Professional LinkedIn Headshot.png"
            alt="Portrait of Muhammad Shakir Barkati"
            fill
            priority
            sizes="(max-width: 767px) 100vw, 45vw"
            className="portrait-image"
          />
        </div>
        <div className="social-rail" aria-label="Social media links">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
            >
              <Icon aria-hidden="true" size={18} />
            </a>
          ))}
        </div>
      </aside>
    </main>
  );
}
