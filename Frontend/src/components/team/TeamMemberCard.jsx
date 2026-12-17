import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";

function initials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function TeamMemberCard({ member, index, onViewProfile }) {
  const [imageFailed, setImageFailed] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [copyState, setCopyState] = useState("idle");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(member.email);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
    window.setTimeout(() => setCopyState("idle"), 1800);
  };

  return (
    <article className="team-card">
      <button
        className="team-portrait-button"
        type="button"
        onClick={() => onViewProfile(member)}
        aria-label={`View ${member.name}'s profile`}
      >
        <span className="team-frame-number">
          FRAME {String(index + 1).padStart(2, "0")}
        </span>
        <span
          className="team-viewfinder team-corner-top-left"
          aria-hidden="true"
        />
        <span
          className="team-viewfinder team-corner-top-right"
          aria-hidden="true"
        />
        <span
          className="team-viewfinder team-corner-bottom-left"
          aria-hidden="true"
        />
        <span
          className="team-viewfinder team-corner-bottom-right"
          aria-hidden="true"
        />
        <span className="team-initials" aria-hidden="true">
          {initials(member.name)}
        </span>
        {!imageFailed && (
          <img
            className="team-portrait"
            data-loaded={imageLoaded}
            src={member.image}
            alt={`${member.name}, ${member.role}`}
            loading="lazy"
            decoding="async"
            style={{ objectPosition: member.objectPosition || "center" }}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageFailed(true)}
          />
        )}
        <span className="team-portrait-shade" aria-hidden="true" />
        <span className="team-view-profile">
          VIEW PROFILE <ArrowUpRight size={14} />
        </span>
      </button>
      <div className="team-card-info">
        <h2>{member.name}</h2>
        <p className="team-role">{member.role}</p>
        <p className="team-bio">{member.bio}</p>
        {member.email && (
          <div className="team-email-row">
            <a className="team-email-link" href={`mailto:${member.email}`}>
              <Mail size={14} />
              <span>{member.email}</span>
            </a>
            <button
              className="team-copy-email"
              type="button"
              onClick={copyEmail}
              aria-label={`Copy ${member.name}'s email`}
              title={copyState === "copied" ? "Copied!" : "Copy email"}
            >
              {copyState === "copied" ? (
                <Check size={14} />
              ) : (
                <Copy size={14} />
              )}
            </button>
            <span className="team-copy-feedback" aria-live="polite">
              {copyState === "copied"
                ? "Copied!"
                : copyState === "failed"
                  ? "Copy unavailable"
                  : ""}
            </span>
          </div>
        )}
        <button
          className="team-profile-link"
          type="button"
          onClick={() => onViewProfile(member)}
        >
          VIEW PROFILE <ArrowUpRight size={14} />
        </button>
      </div>
    </article>
  );
}

export default TeamMemberCard;
