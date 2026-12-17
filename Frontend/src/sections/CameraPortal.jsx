import { useState } from "react";
import {
  Aperture,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Camera,
  Film,
  Github,
  House,
  Instagram,
  Mail,
  Phone,
  RotateCcw,
  UserRound,
  UsersRound,
  X,
} from "lucide-react";
import CategoryPanel from "./CategoryPanel.jsx";
import OurClients from "./OurClients.jsx";
import MyTeam from "./MyTeam.jsx";
import { imageUrl } from "../utils/imageUrl.js";

const portalSections = [
  "Home",
  "Photography",
  "Videography",
  "About Me",
  "My Team",
  "Our Clients",
  "Contact",
];
const mobilePortalLabels = [
  "HOME",
  "PHOTO",
  "VIDEO",
  "ABOUT",
  "TEAM",
  "CLIENTS",
  "CONTACT",
];
const portalIcons = [
  House,
  Camera,
  Film,
  UserRound,
  UsersRound,
  Building2,
  Mail,
];
const homeModes = [
  ["Photography", "STILL FRAMES"],
  ["Videography", "MOVING PICTURES"],
  ["About Me", "THE PERSON BEHIND THE LENS"],
  ["My Team", "THE PEOPLE BEHIND THE FRAMES"],
  ["Our Clients", "BRANDS IN THE FRAME"],
  ["Contact", "START A CONVERSATION"],
];

function CameraPortal({ active, setActive, onClose, portalRef, entered }) {
  const [inquiry, setInquiry] = useState("");
  const [navLabelsOn, setNavLabelsOn] = useState(false);

  return (
    <div
      className={`camera-portal ${entered ? "camera-portal-entered" : ""}`}
      ref={portalRef}
      aria-label="Creative Rahul camera display"
    >
      <header className="portal-topbar">
        <a
          href="#camera"
          className="portal-brand"
          onClick={(event) => {
            event.preventDefault();
            setActive("Home");
          }}
        >
          <img
            className="portal-brand-logo"
            src="/images/creative-rahul-logo.png"
            alt="Creative Rahul"
          />
        </a>
        <div className="portal-status">
          <span className="status-dot" /> DISPLAY ACTIVE{" "}
          <span className="portal-status-divider">·</span> 35MM / F1.8
        </div>
        <div className="portal-header-controls">
          <button className="camera-nav-switch" type="button" role="switch" aria-checked={navLabelsOn} aria-label={`Section names ${navLabelsOn ? "on" : "off"}`} onClick={() => setNavLabelsOn((value) => !value)}>
            <span className="camera-nav-switch-caption">NAMES</span>
            <span className="camera-nav-switch-setting" aria-hidden="true"><span>OFF</span><i><b /></i><span>ON</span></span>
          </button>
          <button className="exit-camera" onClick={onClose} aria-label="Return to camera view">
            <Camera size={16} /><span>CAMERA</span><RotateCcw size={13} />
          </button>
        </div>
      </header>
      <nav
        className={`portal-nav ${navLabelsOn ? "labels-on" : "icons-only"}`}
        aria-label="Camera display sections"
      >
        {portalSections.map((item, index) => {
          const Icon = portalIcons[index];
          return (
            <button
              key={item}
              type="button"
              className={`portal-nav-button ${active === item ? "selected" : ""}`}
              aria-label={item}
              title={item}
              onClick={() => setActive(item)}
            >
              <span className="portal-nav-index">0{index + 1}</span>
              <Icon
                className="portal-nav-icon"
                size={17}
                strokeWidth={1.7}
                aria-hidden="true"
              />
              <span className="portal-nav-label portal-nav-full-label">
                {item}
              </span>
              <span
                className="portal-nav-label portal-nav-mobile-label"
                aria-hidden="true"
              >
                {mobilePortalLabels[index]}
              </span>
            </button>
          );
        })}
      </nav>
      <main className="portal-content" key={active}>
        {active === "Home" && (
          <section className="portal-home">
            <div className="portal-home-copy">
              <span className="portal-kicker">A CAMERA FULL OF STORIES</span>
              <h1>
                What would
                <br />
                you like to <em>see?</em>
              </h1>
              <p>Choose a mode. Step into a story.</p>
              <div className="home-scroll-cue">
                <span /> SELECT ON THE DISPLAY
              </div>
            </div>
            <div className="mode-grid">
              {homeModes.map(([title, sub], index) => {
                const number = String(index + 1).padStart(2, "0");
                return (
                  <button
                    className={`mode-card mode-${number}`}
                    key={title}
                    onClick={() => setActive(title)}
                  >
                    <span className="mode-index">{number} / MODE</span>
                    <strong>{title}</strong>
                    <small>{sub}</small>
                    <ArrowUpRight size={18} />
                  </button>
                );
              })}
            </div>
          </section>
        )}
        {(active === "Photography" || active === "Videography") && (
          <CategoryPanel
            mode={active}
            onBack={() => setActive("Home")}
            onContact={(project) => {
              setInquiry(project);
              setActive("Contact");
            }}
          />
        )}
        {active === "About Me" && (
          <section className="portal-panel about-panel">
            <div className="about-portrait">
              <img
                src="/images/rahul_about_me_image.png"
                alt="Placeholder portrait for Rahul"
              />
              <span>PORTRAIT PLACEHOLDER</span>
            </div>
            <div className="about-description">
              <span className="portal-kicker">BEHIND THE CAMERA</span>
              <h1>
                Hello,
                <br />
                I’m <em>Rahul.</em>
              </h1>
              <p>
                I’m a photographer and visual storyteller drawn to honest
                moments, thoughtful details and the energy of being there.
              </p>
              <p>
                I work across photography and film, making visual stories for
                people, celebrations, places and the way things are made.
              </p>
              <div className="about-details">
                <span>BASED IN INDIA</span>
                <span>AVAILABLE WORLDWIDE</span>
                <span>PHOTO + FILM</span>
              </div>
              <button
                className="inline-action"
                onClick={() => setActive("Contact")}
              >
                MAKE SOMETHING TOGETHER <ArrowRight size={16} />
              </button>
            </div>
          </section>
        )}
        {active === "My Team" && <MyTeam />}
        {active === "Our Clients" && <OurClients />}
        {active === "Contact" && (
          <section className="portal-panel contact-panel">
            <div className="contact-intro">
              <span className="portal-kicker">YOUR STORY STARTS HERE</span>
              <h1>
                Let’s make
                <br />
                something <em>matter.</em>
              </h1>
              <p>
                Tell me about the people, place or moment you’d like to
                remember.
              </p>
              <div className="contact-links">
                <a href="mailto:creativerahul3939@gmail.com">
                  <Mail size={16} /> CREATIVERAHUL3939@GMAIL.COM{" "}
                  <ArrowUpRight size={14} />
                </a>
                <a
                  href="https://www.instagram.com/creativerahul_39?cnvx=ejE4Z2J5eW1jZ3E0"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Instagram size={16} /> INSTAGRAM <ArrowUpRight size={14} />
                </a>
                <a href="tel:+917354257939">
                  <Phone size={16} /> +91 7354257939 <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
            <form
              className="portal-form"
              onSubmit={(event) => {
                event.preventDefault();
                window.location.href = `mailto:creativerahul3939@gmail.com?subject=${encodeURIComponent(inquiry || "Photography enquiry")}&body=${encodeURIComponent(`Name: ${event.currentTarget.elements.name.value}\nEmail: ${event.currentTarget.elements.email.value}\nPhone: ${event.currentTarget.elements.phone.value}\nProject: ${event.currentTarget.elements.project.value}\n\n${event.currentTarget.elements.message.value}`)}`;
              }}
            >
              <label>
                YOUR NAME
                <input name="name" placeholder="Name" required />
              </label>
              <label>
                YOUR EMAIL
                <input
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                />
              </label>
              <label>
                YOUR CONTACT NUMBER
                <input name="phone" type="tel" placeholder="+91 98765 43210" />
              </label>
              <label>
                PROJECT TYPE
                <select
                  name="project"
                  value={inquiry}
                  onChange={(event) => setInquiry(event.target.value)}
                >
                  <option value="">Choose one</option>
                  <option>Marriage</option>
                  <option>Birthday</option>
                  <option>Car/Bike Shoot</option>
                  <option>Delivery Reel</option>
                  <option>Promotion Shoot</option>
                  <option>Something else</option>
                </select>
              </label>
              <label>
                A FEW DETAILS
                <textarea
                  name="message"
                  rows="3"
                  placeholder="Tell me a little about it…"
                />
              </label>
              <button className="send-inquiry" type="submit">
                PREPARE EMAIL <ArrowUpRight size={16} />
              </button>
              <small>Opens your email app with your project details.</small>
            </form>
          </section>
        )}
      </main>
      <footer className="portal-footer">
        <span>© CREATIVE RAHUL</span>
        <a href="https://github.com/YashRajput09" target="_blank" rel="noreferrer" aria-label="Made by Yash Rajput on GitHub">
          MADE BY YASH RAJPUT <Github size={13} aria-hidden="true" />
        </a>
        <span>INDIA / WORLDWIDE</span>
      </footer>
    </div>
  );
}

export default CameraPortal;
