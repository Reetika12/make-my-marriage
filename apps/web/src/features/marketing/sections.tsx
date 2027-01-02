import {
  ArrowRight,
  Check,
  CircleCheck,
  Minus,
  PartyPopper,
  Plus,
  UserRoundPlus,
  Users,
  X,
} from "lucide-react";
import { Brand } from "./brand";
import {
  comparison,
  features,
  frequentlyAskedQuestions,
  navigationLinks,
  steps,
} from "./content";
import { PreviewButton } from "./preview-notice";
import {
  featureIcons,
  featurePreviews,
  GuestGalleryPreview,
  GuestInvitationPreview,
  GuestRsvpPreview,
  WorkspacePreview,
} from "./previews";

export function HeroSection() {
  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="marketing-container hero-grid">
        <div className="hero-copy">
          <span className="hero-eyebrow">
            <i aria-hidden="true" />
            Calm wedding planning for Indian families
          </span>
          <h1 id="hero-title">
            <span>One wedding.</span>Everything in one place.
          </h1>
          <p>
            Plan your wedding, coordinate your family, manage your guests and
            keep every important detail organized — all from one beautifully
            designed workspace.
          </p>
          <div className="hero-actions">
            <PreviewButton>Start planning</PreviewButton>
            <a
              className="marketing-button marketing-button--secondary"
              href="#how-it-works"
            >
              See how it works
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
        <WorkspacePreview />
      </div>
    </section>
  );
}

export function ComparisonSection() {
  return (
    <section
      className="marketing-section comparison-section"
      aria-labelledby="comparison-title"
    >
      <div className="marketing-container">
        <div className="section-intro section-intro--centered">
          <h2 id="comparison-title">
            Wedding planning shouldn’t feel like a full-time job.
          </h2>
          <p>
            From coordinating family members to managing multiple ceremonies,
            Indian weddings come with hundreds of details. Make My Marriage
            brings them together in one place.
          </p>
        </div>
        <div className="comparison-grid grid gap-6 md:grid-cols-2">
          <div className="comparison-card">
            <h3>
              <span className="comparison-symbol">
                <X size={20} />
              </span>
              Without Make My Marriage
            </h3>
            <ul>
              {comparison.without.map((item) => (
                <li key={item}>
                  <Minus size={17} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="comparison-card comparison-card--positive">
            <h3>
              <span className="comparison-symbol">
                <Check size={20} />
              </span>
              With Make My Marriage
            </h3>
            <ul>
              {comparison.with.map((item) => (
                <li key={item}>
                  <CircleCheck size={17} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="marketing-section features-section"
      aria-labelledby="features-title"
    >
      <div className="marketing-container">
        <div className="section-intro">
          <h2 id="features-title">
            Everything your wedding needs,
            <br className="desktop-line-break" /> beautifully organized.
          </h2>
          <p>
            From your first ceremony to your final celebration, manage every
            detail with confidence.
          </p>
        </div>
        <div className="features-grid grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Preview = featurePreviews[feature.id];
            const Icon = featureIcons[feature.id];
            return (
              <article className="feature-card" key={feature.id}>
                <h3>
                  <Icon
                    className="feature-heading-icon"
                    size={19}
                    aria-hidden="true"
                  />
                  {feature.title}
                </h3>
                <p>{feature.description}</p>
                <Preview />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const stepIcons = [UserRoundPlus, Users, PartyPopper] as const;

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="marketing-section steps-section"
      aria-labelledby="steps-title"
    >
      <div className="marketing-container">
        <div className="section-intro section-intro--centered">
          <h2 id="steps-title">Start planning in three simple steps.</h2>
        </div>
        <ol className="steps-grid grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = stepIcons[index] ?? UserRoundPlus;
            return (
              <li className="step" key={step.title}>
                <span className="step-icon" aria-hidden="true">
                  <Icon size={25} strokeWidth={1.75} />
                </span>
                <div>
                  <span className="step-label">Step {index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export function GuestExperienceSection() {
  return (
    <section
      className="marketing-section guest-section"
      aria-labelledby="guest-title"
    >
      <div className="marketing-container">
        <div className="section-intro section-intro--centered">
          <h2 id="guest-title">
            A beautiful experience for your
            <br className="desktop-line-break" /> guests, too.
          </h2>
          <p>No app downloads. No guest accounts. Just a link or QR code.</p>
        </div>
        <div className="guest-grid grid gap-6 md:grid-cols-3">
          <GuestInvitationPreview />
          <GuestRsvpPreview />
          <GuestGalleryPreview />
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section
      id="faqs"
      className="marketing-section faq-section"
      aria-labelledby="faq-title"
    >
      <div className="marketing-container">
        <div className="section-intro section-intro--centered">
          <h2 id="faq-title">Frequently asked questions</h2>
        </div>
        <div className="faq-list">
          {frequentlyAskedQuestions.map((item) => (
            <details className="faq-item" key={item.question}>
              <summary>
                {item.question}
                <Plus size={19} aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCtaSection() {
  return (
    <section className="cta-section" aria-labelledby="cta-title">
      <div className="marketing-container">
        <div className="cta-panel">
          <h2 id="cta-title">Less planning. More celebrating.</h2>
          <p>
            Bring your family, wedding plans and special moments together in one
            place.
          </p>
          <PreviewButton variant="light">
            Start planning your wedding
          </PreviewButton>
        </div>
      </div>
    </section>
  );
}

export function MarketingFooter() {
  return (
    <footer className="site-footer">
      <div className="marketing-container footer-inner">
        <div className="footer-brand">
          <Brand />
          <p>A beautifully organized workspace for your wedding.</p>
          <small>
            © {new Date().getFullYear()} Make My Marriage. All rights reserved.
          </small>
        </div>
        <nav className="footer-navigation" aria-label="Footer navigation">
          {navigationLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <PreviewButton variant="text">Sign in</PreviewButton>
          <PreviewButton variant="text" notice="privacy">
            Privacy Policy
          </PreviewButton>
          <PreviewButton variant="text" notice="terms">
            Terms of Service
          </PreviewButton>
        </nav>
      </div>
    </footer>
  );
}
