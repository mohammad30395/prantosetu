"use client";

import type { KeyboardEvent } from "react";
import { useRef, useState, useSyncExternalStore } from "react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { LandingIcon } from "./landing-icon";
import "./product-showcase.css";

const slides = [
  {
    title: "Equitable Resource Allocation",
    description: "Compare two preset water-programme plans, review village needs, and see the trade-offs within the same fictional budget.",
    href: "/planner/",
    action: "Explore the planner",
    image: "resource-allocation",
  },
  {
    title: "Community Asset Management",
    description: "Open the WP-003 Digital Asset Passport to review a sample inspection record, the condition of the tube well, and the evidence still needed.",
    href: "/assets/demo-003/",
    action: "View an asset passport",
    image: "asset-passport",
  },
  {
    title: "Responsible Microcredit",
    description: "Search three fictional borrower profiles and review their example loans, instalments, and repayment records.",
    href: "/microcredit/",
    action: "Open the borrower directory",
    image: "microcredit",
  },
  {
    title: "Impact and SDG Reporting",
    description: "See how the proposed pilot would measure access to basic services and separately verify safely managed drinking water.",
    href: "/impact/",
    action: "View the impact report",
    image: "impact-report",
  },
  {
    title: "Proposed AI-Assisted Decision Support",
    description: "The proposal would help staff review service gaps and understand planning trade-offs. This static preview runs without AI, and NGO staff would retain decision authority.",
    href: "#features",
    action: "Read the proposed capabilities",
    image: null,
  },
] as const;

const lastSlide = slides.length - 1;
const subscribe = () => () => {};
const isClient = () => true;
const isServer = () => false;

export function ProductShowcase() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const ready = useSyncExternalStore(subscribe, isClient, isServer);

  function goTo(index: number) {
    const list = track.current;
    if (!list) return;
    const destination = Math.max(0, Math.min(index, lastSlide));
    const firstSlide = list.children[0].getBoundingClientRect();
    const nextSlide = list.children[destination].getBoundingClientRect();
    list.scrollTo({ left: nextSlide.left - firstSlide.left });
  }

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;

    const destinations = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: lastSlide };
    if (!Object.hasOwn(destinations, event.key)) return;

    event.preventDefault();
    goTo(destinations[event.key as keyof typeof destinations]);
  }

  return (
    <section className="product-showcase section-space" id="showcase" aria-labelledby="showcase-title" aria-roledescription="carousel">
      <Container>
        <div className="showcase-heading">
          <div className="section-heading">
            <h2 className="type-h2" id="showcase-title">Explore PrantoSetu in Action</h2>
            <p className="type-body text-tone-secondary">See how community needs, sustainable assets, and responsible microcredit fit together in the prototype.</p>
          </div>
          <div className="showcase-arrows" hidden={!ready}>
            <button type="button" aria-label="Previous slide" aria-controls="showcase-slides" aria-disabled={active === 0} onClick={() => goTo(active - 1)}>
              <span className="showcase-arrow-back"><LandingIcon name="arrow" /></span>
            </button>
            <button type="button" aria-label="Next slide" aria-controls="showcase-slides" aria-disabled={active === lastSlide} onClick={() => goTo(active + 1)}>
              <LandingIcon name="arrow" />
            </button>
          </div>
        </div>
        <div
          ref={track}
          id="showcase-slides"
          className="showcase-track"
          tabIndex={0}
          role="group"
          aria-label="Showcase slides"
          onKeyDown={navigate}
          onScroll={({ currentTarget }) => {
            const index = Math.round(currentTarget.scrollLeft / currentTarget.clientWidth);
            setActive(Math.max(0, Math.min(index, lastSlide)));
          }}
        >
          {slides.map(({ title, description, href, action, image }, index) => (
            <article className="showcase-slide" key={title} aria-labelledby={`showcase-slide-${index}`} aria-roledescription="slide">
              <div className="showcase-slide-copy">
                {image === null && <p className="showcase-proposed">Proposed capability</p>}
                <h3 className="type-h3" id={`showcase-slide-${index}`}>{title}</h3>
                <p className="type-body text-tone-secondary">{description}</p>
                <Button as="a" href={href} variant="outline">{action}</Button>
              </div>
              <figure className="showcase-art">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image ? `/illustrations/showcase/${image}.webp` : "/illustrations/community-ecosystem-poster.webp"}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  width={image ? 992 : 1200}
                  height={image ? 575 : 960}
                />
                <figcaption>{image ? "Prototype screenshot · Fictional data" : "Fictional village · AI-assisted illustration"}</figcaption>
              </figure>
            </article>
          ))}
        </div>
        <div className="showcase-pagination" hidden={!ready}>
          <div className="showcase-selectors" role="group" aria-label="Choose a showcase slide">
            {slides.map(({ title }, index) => (
              <button
                key={title}
                type="button"
                aria-controls="showcase-slides"
                aria-label={`Slide ${index + 1}: ${title}`}
                aria-current={active === index ? "true" : undefined}
                onClick={() => goTo(index)}
              />
            ))}
          </div>
          <p className="type-caption">Slide {active + 1} of {slides.length}</p>
        </div>
      </Container>
    </section>
  );
}
