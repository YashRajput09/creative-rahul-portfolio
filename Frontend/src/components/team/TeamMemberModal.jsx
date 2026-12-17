import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
  Mail,
  X,
} from "lucide-react";

function initials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function TeamMemberModal({
  member,
  index,
  count,
  onClose,
  onPrevious,
  onNext,
}) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const touchStartX = useRef(null);
  const [imageFailed, setImageFailed] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [copyState, setCopyState] = useState("idle");

  useEffect(() => {
    const priorFocus = document.activeElement;
    const htmlOverflow = document.documentElement.style.overflow;
    const bodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        event.stopPropagation();
        onPrevious();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        event.stopPropagation();
        onNext();
        return;
      }
      if (event.key === "Tab" && dialogRef.current) {
        const focusable = [
          ...dialogRef.current.querySelectorAll(
            "button:not([disabled]), a[href]",
          ),
        ];
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown, true);
    closeRef.current?.focus();

    const context = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(dialogRef.current, { autoAlpha: 1, y: 0, scale: 1 });
      } else {
        gsap.fromTo(
          dialogRef.current,
          { autoAlpha: 0, y: 14, scale: 0.985 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.36, ease: "power2.out" },
        );
      }
    }, dialogRef);

    return () => {
      context.revert();
      document.removeEventListener("keydown", onKeyDown, true);
      document.documentElement.style.overflow = htmlOverflow;
      document.body.style.overflow = bodyOverflow;
      if (priorFocus instanceof HTMLElement && priorFocus.isConnected)
        priorFocus.focus();
    };
  }, [onClose, onNext, onPrevious]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(member.email);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
    window.setTimeout(() => setCopyState("idle"), 1800);
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(distance) > 55) (distance > 0 ? onPrevious : onNext)();
    touchStartX.current = null;
  };

  return createPortal(
    <div
      className="team-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="team-profile-dialog"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="team-profile-name"
        onTouchStart={(event) => {
          touchStartX.current = event.touches[0].clientX;
        }}
        onTouchEnd={handleTouchEnd}
      >
        <button
          ref={closeRef}
          className="team-modal-close"
          type="button"
          onClick={onClose}
          aria-label="Close team profile"
        >
          <X size={19} />
        </button>
        <div className="team-modal-portrait-wrap">
          <div className="team-modal-initials" aria-hidden="true">
            {initials(member.name)}
          </div>
          {!imageFailed && (
            <img
              className="team-modal-portrait"
              data-loaded={imageLoaded}
              src={member.image}
              alt={`${member.name}, ${member.role}`}
              style={{ objectPosition: member.objectPosition || "center" }}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageFailed(true)}
            />
          )}
          <div className="team-modal-image-shade" aria-hidden="true" />
          <span className="team-modal-frame">
            FRAME {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <div className="team-modal-info">
          <span className="portal-kicker">
            BEHIND THE LENS / {String(index + 1).padStart(2, "0")}
          </span>
          <h2 id="team-profile-name">{member.name}</h2>
          <p className="team-role">{member.role}</p>
          <p className="team-modal-bio">{member.bio}</p>
          {member.email && (
            <div className="team-modal-email">
              <a className="team-email-link" href={`mailto:${member.email}`}>
                <Mail size={15} />
                <span>{member.email}</span>
              </a>
              <button
                className="team-copy-email"
                type="button"
                onClick={copyEmail}
                aria-label={`Copy ${member.name}'s email`}
              >
                {copyState === "copied" ? (
                  <Check size={15} />
                ) : (
                  <Copy size={15} />
                )}
                {copyState === "copied" ? "Copied!" : "Copy email"}
              </button>
              {copyState === "failed" && (
                <span className="team-copy-feedback" role="status">
                  Copy unavailable
                </span>
              )}
              <a className="team-contact-email" href={`mailto:${member.email}`}>
                CONTACT VIA EMAIL <ArrowRight size={15} />
              </a>
            </div>
          )}
          {member.instagram && (
            <a
              className="team-contact-instagram"
              href={member.instagram}
              target="_blank"
              rel="noreferrer"
            >
              <Instagram size={15} />
              <span>INSTAGRAM PROFILE</span>
              <ArrowUpRight size={14} />
            </a>
          )}
          <div className="team-modal-controls">
            <button
              type="button"
              onClick={onPrevious}
              aria-label="Previous team member"
            >
              <ArrowLeft size={16} />
              <span>PREVIOUS</span>
            </button>
            <span>
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(count).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next team member"
            >
              <span>NEXT</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </div>,
    document.body,
  );
}

export default TeamMemberModal;
