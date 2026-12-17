import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import logoManifest from "virtual:client-logos";
import clientNames from "../data/clientNames.js";

function readableName(fileName) {
  return fileName
    .replace(/\.[^.]+$/, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
}

function OurClients() {
  const sectionRef = useRef(null);
  const [failedImages, setFailedImages] = useState(() => new Set());
  const logos = logoManifest.map((logo) => ({
    ...logo,
    name: clientNames[logo.fileName] || readableName(logo.fileName),
  }));

  useEffect(() => {
    if (!sectionRef.current) return undefined;
    const cards = sectionRef.current.querySelectorAll(".client-card");
    const context = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(cards, { autoAlpha: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        cards,
        { autoAlpha: 0, y: 14 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.48,
          stagger: 0.09,
          ease: "power2.out",
          clearProps: "opacity,transform,visibility",
        },
      );
    }, sectionRef);

    return () => context.revert();
  }, []);

  const handleImageError = (fileName) => {
    setFailedImages((previous) => new Set(previous).add(fileName));
  };

  return (
    <section
      className="portal-panel clients-panel"
      ref={sectionRef}
      aria-labelledby="clients-heading"
    >
      <header className="clients-heading">
        <span className="portal-kicker">TRUSTED BY</span>
        <h1 id="clients-heading">Our Clients</h1>
        <p>Brands and businesses captured through my lens.</p>
      </header>
      {logos.length > 0 ? (
        <div className="clients-list">
          {logos.map((logo, index) => (
            <figure className="client-card" key={logo.fileName}>
              <span
                className="client-frame-corner corner-top-left"
                aria-hidden="true"
              />
              <span
                className="client-frame-corner corner-top-right"
                aria-hidden="true"
              />
              <span
                className="client-frame-corner corner-bottom-left"
                aria-hidden="true"
              />
              <span
                className="client-frame-corner corner-bottom-right"
                aria-hidden="true"
              />
              <span className="client-frame-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              {failedImages.has(logo.fileName) ? (
                <figcaption className="client-image-fallback">
                  {logo.name}
                </figcaption>
              ) : (
                <img
                  className="client-logo"
                  src={logo.src}
                  alt={`${logo.name} logo`}
                  loading="lazy"
                  decoding="async"
                  onError={() => handleImageError(logo.fileName)}
                />
              )}
            </figure>
          ))}
        </div>
      ) : (
        <p className="clients-empty">Client logos will appear here.</p>
      )}
    </section>
  );
}

export default OurClients;
