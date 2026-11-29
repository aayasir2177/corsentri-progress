import type { Metadata } from "next";
import { ResponsiveImage } from "../components/responsive-image";
import { Arrow, Button, Label, NumberedList, PageHero } from "../components/ui";
import { description, industries } from "./content";
import "./who-we-serve.css";

const title = "Who We Serve | CorSentri";
const bookingUrl = "https://calendly.com/corsentri-sales/30min";
const assessmentUrl =
  "mailto:contact@corsentri.com?subject=Free%20risk%20assessment";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/who-we-serve" },
  openGraph: { title, description },
};

export default function Page() {
  return (
    <main id="main" className="inner-page">
      <PageHero
        label="Who we serve"
        title={
          <>
            Information worth protecting.
            <br />
            <em>Organizations worth watching over.</em>
          </>
        }
        description={description}
        variant="industry-hero"
      >
        <Button href={bookingUrl}>Book a consultation</Button>
        <a className="text-link" href={assessmentUrl}>
          Free risk assessment <Arrow />
        </a>
      </PageHero>
      <div className="industry-nav">
        {industries.map((i) => (
          <a href={`#${i.id}`} key={i.id}>
            {i.id === "healthcare"
              ? "Healthcare"
              : i.id === "finance"
                ? "Finance & insurance"
                : i.title}
            <Arrow />
          </a>
        ))}
      </div>
      <section className="industry-stories section">
        <div className="section-heading" data-reveal>
          <div>
            <Label>Industries we support</Label>
            <h2>
              Built for the records
              <br />
              you can’t afford to lose.
            </h2>
          </div>
        </div>
        {industries.map((i, n) => (
          <article className="industry-story" id={i.id} key={i.id}>
            <div className="industry-story-image" data-reveal>
              <ResponsiveImage
                src={`/images/${i.image}`}
                alt={i.title}
                loading="lazy"
              />
              <span>
                0{n + 1} / {i.id.toUpperCase()}
              </span>
            </div>
            <div data-reveal>
              <Label>Monitoring for your world</Label>
              <h2>{i.title}</h2>
              <p>{i.description}</p>
              <ul className="check-list">
                {i.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Button href={assessmentUrl}>Explore your coverage</Button>
            </div>
          </article>
        ))}
      </section>
      <section className="also-section section">
        <Label>Also designed for</Label>
        <div>
          {[
            "Professional services",
            "Technology & SaaS",
            "Multi-location organizations",
            "Manufacturing",
            "Nonprofits",
            "Education",
          ].map((v, i) => (
            <span key={v}>
              <small>0{i + 1}</small>
              {v}
              <Arrow />
            </span>
          ))}
        </div>
      </section>
      <section className="compliance-section section">
        <div className="section-heading" data-reveal>
          <div>
            <Label>Compliance education</Label>
            <h2>
              Supports the work.
              <br />
              <span>Doesn’t replace it.</span>
            </h2>
          </div>
          <p>
            Many frameworks expect organizations to review activity in systems
            that hold sensitive information. Monitoring can help with that part
            of your security program.
          </p>
        </div>
        <div className="compliance-grid">
          {[
            [
              "Healthcare",
              "HIPAA",
              "The HIPAA Security Rule asks healthcare organizations and their business associates to protect electronic patient information, including regularly reviewing activity in their systems. Monitoring can support those efforts.",
            ],
            [
              "Payments",
              "PCI DSS",
              "If you handle payment card data, PCI DSS expects access to systems and data to be logged and monitored. Monitoring helps you see unusual activity in the systems we cover.",
            ],
            [
              "Finance",
              "FTC Safeguards Rule",
              "Many financial services businesses must keep an information security program that includes monitoring the activity of authorized users. Monitoring can be one part of it.",
            ],
          ].map(([tag, title, body]) => (
            <div key={title} data-reveal>
              <Label>{tag}</Label>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
        <p className="compliance-note">
          CorSentri does not certify compliance or guarantee that you meet any
          framework. Monitoring alone does not make an organization compliant.
          Talk to your compliance or legal advisor about your obligations.
        </p>
      </section>
      <section className="section split-section">
        <div data-reveal>
          <Label>What’s at stake</Label>
          <h2>
            A small signal,
            <br />
            missed, gets expensive.
          </h2>
          <p>
            Missed early, a small signal can grow into something much harder to
            deal with.
          </p>
        </div>
        <NumberedList
          items={[
            [
              "Sensitive records",
              "Patient, client and financial information is valuable to attackers and hard to take back once exposed.",
            ],
            [
              "Downtime",
              "A compromised account or system can stop work at the worst possible moment.",
            ],
            [
              "Trust",
              "Clients and patients expect you to look after their information carefully.",
            ],
            [
              "Expectations",
              "Regulators, insurers and partners now ask how you watch for threats. “We don’t” is a hard answer to give.",
            ],
          ]}
        />
      </section>
      <section className="contact section">
        <Label>Get started</Label>
        <div className="contact-heading" data-reveal>
          <h2>
            Know what’s happening.
            <br />
            <span>Act with confidence.</span>
          </h2>
          <a
            className="contact-arrow"
            href={bookingUrl}
            aria-label="Book a consultation"
          >
            <Arrow />
          </a>
        </div>
        <div className="contact-bottom">
          <p>
            Book a consultation to talk through your systems, your concerns and
            how CorSentri monitoring would work for your organization.
          </p>
          <div>
            <Button href={bookingUrl}>Book a consultation</Button>
            <a className="text-link" href={assessmentUrl}>
              Free risk assessment <Arrow />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
