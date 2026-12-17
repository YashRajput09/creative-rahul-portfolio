import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play, X } from "lucide-react";
import { collections } from "../data/collections.js";
import { imageUrl } from "../utils/imageUrl.js";

const videographyReels = collections.Videography.flatMap((category) =>
  category.reels.map((reel) => ({
    ...reel,
    category: category.title,
    image: category.image,
  })),
);

function CategoryPanel({ mode, onBack, onContact }) {
  const [selected, setSelected] = useState(null);
  return (
    <div className="portal-panel category-panel">
      <div className="panel-heading">
        <button className="back-control" onClick={onBack}>
          <ArrowLeft size={16} /> ALL MODES
        </button>
        <span className="panel-index">
          COLLECTION / 0{mode === "Photography" ? 1 : 2}
        </span>
      </div>
      <div className="panel-title-row">
        <div>
          <span className="portal-kicker">
            {mode === "Photography" ? "STILL FRAMES" : "MOVING PICTURES"}
          </span>
          <h1>{mode}</h1>
        </div>
        <span className="panel-caption">
          CHOOSE A STORY
          <br />
          TO EXPLORE
        </span>
      </div>
      {mode === "Videography" ? (
        <div
          className="reel-carousel"
          role="region"
          aria-label="Videography reels"
        >
          <div className="reel-track">
            {[...videographyReels, ...videographyReels].map((reel, index) => {
              const duplicate = index >= videographyReels.length;
              return (
                <a
                  className="collection-card"
                  key={`${reel.url}-${index}`}
                  href={reel.url}
                  aria-label={`Watch ${reel.title} on Instagram`}
                  aria-hidden={duplicate || undefined}
                  tabIndex={duplicate ? -1 : undefined}
                >
                  <img
                    src={imageUrl(reel.image)}
                    alt={`${reel.title} reel cover`}
                    loading="eager"
                  />
                  <span className="collection-shade" />
                  <span className="collection-number">
                    {reel.category.toUpperCase()} / 0
                    {(index % videographyReels.length) + 1}
                  </span>
                  <span className="collection-play">
                    <Play size={16} fill="currentColor" />
                  </span>
                  <span className="collection-copy">
                    <small>
                      {reel.category.toUpperCase()} / INSTAGRAM REEL
                    </small>
                    <strong>{reel.title}</strong>
                  </span>
                  <ArrowUpRight className="collection-arrow" size={18} />
                </a>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="collection-grid">
          {collections[mode].map((item, index) => (
            <button
              className="collection-card"
              key={item.title}
              onClick={() => setSelected(item)}
            >
              <img
                src={imageUrl(item.image)}
                alt={`${mode} collection: ${item.title}`}
                loading="eager"
              />
              <span className="collection-shade" />
              <span className="collection-number">0{index + 1} / 03</span>
              <span className="collection-copy">
                <small>{item.note}</small>
                <strong>{item.title}</strong>
              </span>
              <ArrowUpRight className="collection-arrow" size={18} />
            </button>
          ))}
        </div>
      )}
      <p className="panel-footnote">
        {mode === "Videography"
          ? "SELECT A REEL TO OPEN IT ON INSTAGRAM"
          : "PLACEHOLDER PHOTOGRAPHY / FILM — REPLACE WITH RAHUL’S APPROVED PROJECTS"}
      </p>
      <a
        className="inline-action"
        href="https://www.instagram.com/creativerahul_39/"
      >
        EXPLORE MORE ON INSTAGRAM <ArrowUpRight size={15} />
      </a>
      {selected && (
        <div
          className="collection-detail"
          role="dialog"
          aria-modal="true"
          aria-label={`${mode} ${selected.title}`}
        >
          <img
            src={imageUrl(selected.image, 1500)}
            alt={`${selected.title} ${mode} project placeholder`}
          />
          <div className="detail-shade" />
          <button
            className="detail-close"
            onClick={() => setSelected(null)}
            aria-label="Close project"
          >
            <X />
          </button>
          <div className="detail-copy">
            <span>{mode.toUpperCase()} / PROJECT PLACEHOLDER</span>
            <h2>{selected.title}</h2>
            <p>
              {selected.note} — replace this sample with Rahul’s approved
              project description and media.
            </p>
            <button onClick={() => onContact(`${mode} · ${selected.title}`)}>
              ASK ABOUT THIS PROJECT <ArrowRight size={15} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CategoryPanel;
