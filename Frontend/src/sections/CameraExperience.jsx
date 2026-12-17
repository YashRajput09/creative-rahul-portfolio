import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Aperture, ArrowRight } from "lucide-react";
import CameraPortal from "./CameraPortal.jsx";

function CameraExperience() {
  const stageRef = useRef(null);
  const cameraRef = useRef(null);
  const cameraWorldRef = useRef(null);
  const apertureRef = useRef(null);
  const introRef = useRef(null);
  const portalRef = useRef(null);
  const timelineRef = useRef(null);
  const progressRef = useRef({ value: 0 });
  const targetProgressRef = useRef(0);
  const [entered, setEntered] = useState(false);
  const enteredRef = useRef(false);
  const animateToRef = useRef(null);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    document.body.classList.add("camera-mode");
    const timeline = gsap
      .timeline({ paused: true })
      .to(
        introRef.current,
        { autoAlpha: 0, y: -35, duration: 0.18, ease: "power1.in" },
        0,
      )
      .to(
        cameraWorldRef.current,
        { left: "50%", top: "50%", duration: 0.46, ease: "power2.inOut" },
        0,
      )
      .to(
        cameraRef.current,
        {
          rotationY: 0,
          rotationX: 0,
          scale: 1.02,
          duration: 0.5,
          ease: "power2.inOut",
        },
        0,
      )
      .to(
        apertureRef.current,
        { rotation: 70, scale: 2.2, duration: 0.58, ease: "power2.in" },
        0.36,
      )
      .to(
        cameraRef.current,
        { scale: 5.4, duration: 0.42, ease: "power2.in" },
        0.94,
      )
      .to(
        portalRef.current,
        { autoAlpha: 1, duration: 0.18, ease: "power1.out" },
        1.2,
      )
      .to(cameraRef.current, { autoAlpha: 0, duration: 0.06 }, 1.38);
    timelineRef.current = timeline;
    const animateTo = (target) => {
      targetProgressRef.current = target;
      gsap.killTweensOf(progressRef.current);
      gsap.to(progressRef.current, {
        value: target,
        duration: 1.25,
        ease: "power2.inOut",
        onUpdate: () => timeline.progress(progressRef.current.value),
        onComplete: () => {
          enteredRef.current = target === 1;
          setEntered(target === 1);
        },
      });
    };
    animateToRef.current = animateTo;
    const onWheel = (event) => {
      if (targetProgressRef.current >= 0.985) return;
      event.preventDefault();
      const next = Math.max(
        0,
        Math.min(1, targetProgressRef.current + event.deltaY * 0.00075),
      );
      targetProgressRef.current = next;
      gsap.killTweensOf(progressRef.current);
      gsap.to(progressRef.current, {
        value: next,
        duration: 0.42,
        ease: "power2.out",
        overwrite: true,
        onUpdate: () => timeline.progress(progressRef.current.value),
        onComplete: () => {
          enteredRef.current = next >= 0.985;
          setEntered(next >= 0.985);
        },
      });
    };
    const onTouchStart = (event) => {
      progressRef.current.touchY = event.touches[0].clientY;
    };
    const onTouchMove = (event) => {
      if (targetProgressRef.current >= 0.985) return;
      event.preventDefault();
      const nextY = event.touches[0].clientY;
      const delta = progressRef.current.touchY - nextY;
      const next = Math.max(
        0,
        Math.min(1, targetProgressRef.current + delta * 0.0012),
      );
      targetProgressRef.current = next;
      gsap.killTweensOf(progressRef.current);
      gsap.to(progressRef.current, {
        value: next,
        duration: 0.35,
        ease: "power2.out",
        overwrite: true,
        onUpdate: () => timeline.progress(progressRef.current.value),
        onComplete: () => {
          enteredRef.current = next >= 0.985;
          setEntered(next >= 0.985);
        },
      });
      progressRef.current.touchY = nextY;
    };
    const onKeyDown = (event) => {
      if (event.key === "ArrowDown" && !enteredRef.current) {
        event.preventDefault();
        animateTo(1);
      }
      if (event.key === "Escape" && enteredRef.current) {
        event.preventDefault();
        animateTo(0);
        enteredRef.current = false;
        setEntered(false);
      }
    };
    const stage = stageRef.current;
    stage.addEventListener("wheel", onWheel, { passive: false });
    stage.addEventListener("touchstart", onTouchStart, { passive: true });
    stage.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.classList.remove("camera-mode");
      stage.removeEventListener("wheel", onWheel);
      stage.removeEventListener("touchstart", onTouchStart);
      stage.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeyDown);
      timeline.kill();
      gsap.killTweensOf(progressRef.current);
      animateToRef.current = null;
    };
  }, []);

  const returnToCamera = () => {
    animateToRef.current?.(0);
    enteredRef.current = false;
    setEntered(false);
    setActive("Home");
  };
  return (
    <main
      ref={stageRef}
      className={`camera-experience ${entered ? "camera-entered" : ""}`}
      id="camera"
    >
      <div className="camera-atmosphere" />
      <div className="camera-intro-copy" ref={introRef}>
        <span className="camera-kicker">
          <i /> CREATIVE RAHUL / VISUAL STORIES
        </span>
        <h1>
          Look closer.
          <br />
          <em>Feel more.</em>
        </h1>
        <p>
          Scroll to turn the camera.
          <br />
          Step inside the stories.
        </p>
        <button
          className="enter-camera"
          onClick={() => animateToRef.current?.(1)}
        >
          ENTER THE CAMERA <ArrowRight size={15} />
        </button>
      </div>
      <div className="camera-world" ref={cameraWorldRef}>
        <div className="camera-unit" ref={cameraRef}>
          <div className="camera-face camera-front">
            <div className="camera-top-hump" />
            <div className="camera-grip" />
            <div className="camera-front-brand">
              CR <Aperture size={16} />
            </div>
            <div className="camera-lens">
              <div className="lens-glass">
                <div className="lens-aperture" ref={apertureRef}>
                  <Aperture size={86} strokeWidth={0.8} />
                </div>
              </div>
              <span className="lens-ring-text">
                CREATIVE RAHUL · 35MM · 1:1.8
              </span>
            </div>
            <div className="camera-shutter" />
            <div className="camera-dial" />
            <div className="camera-front-caption">FULL FRAME / 4K / 35MM</div>
          </div>
          <div className="camera-face camera-back">
            <div className="camera-back-mark">
              <Aperture size={16} /> CR <span>PLAYBACK / MENU</span>
            </div>
            <div className="camera-display">
              <div className="display-top">
                <span>
                  <i className="rec-dot" /> LIVE VIEW
                </span>
                <span>ISO 100 · F/1.8</span>
              </div>
              <div className="display-title">
                A world
                <br />
                inside the <em>frame.</em>
              </div>
              <div className="display-subtitle">SCROLL TO OPEN</div>
              <div className="display-actions">
                <span>PHOTOGRAPHY</span>
                <span>VIDEOGRAPHY</span>
                <span>ABOUT ME</span>
                <span>MY TEAM</span>
                <span>OUR CLIENTS</span>
                <span>CONTACT</span>
              </div>
              <div className="display-bottom">CREATIVE RAHUL / INDIA</div>
            </div>
            <div className="camera-back-buttons">
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>
      </div>
      {!entered && (
        <div className="camera-scroll-cue">
          <span>SCROLL TO TURN / ENTER</span>
          <ArrowRight size={14} />
        </div>
      )}
      <CameraPortal
        active={active}
        setActive={setActive}
        onClose={returnToCamera}
        portalRef={portalRef}
        entered={entered}
      />
    </main>
  );
}

export default CameraExperience;
