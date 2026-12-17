import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { teamMembers } from "../data/team.js";
import TeamMemberCard from "../components/team/TeamMemberCard.jsx";
import TeamMemberModal from "../components/team/TeamMemberModal.jsx";

function MyTeam() {
  const sectionRef = useRef(null);
  const [activeMember, setActiveMember] = useState(null);
  const activeIndex = teamMembers.findIndex(
    (member) => member.id === activeMember,
  );

  useEffect(() => {
    if (!sectionRef.current) return undefined;
    const heading = sectionRef.current.querySelector(".team-heading");
    const cards = sectionRef.current.querySelectorAll(".team-card");
    const context = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set([heading, ...cards], { autoAlpha: 1, y: 0 });
        return;
      }
      gsap.fromTo(
        heading,
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 0.42, ease: "power2.out" },
      );
      gsap.fromTo(
        cards,
        { autoAlpha: 0, y: 18 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.08,
          delay: 0.08,
          ease: "power2.out",
          clearProps: "opacity,transform,visibility",
        },
      );
    }, sectionRef);
    return () => context.revert();
  }, []);

  const closeProfile = () => setActiveMember(null);
  const showMember = (direction) => {
    const nextIndex =
      (activeIndex + direction + teamMembers.length) % teamMembers.length;
    setActiveMember(teamMembers[nextIndex]?.id ?? null);
  };

  return (
    <section
      className="portal-panel team-panel"
      ref={sectionRef}
      aria-labelledby="team-heading"
    >
      <header className="team-heading">
        <span className="portal-kicker">BEHIND THE LENS</span>
        <h1 id="team-heading">Meet the Crew</h1>
        <p>Different perspectives. One creative vision.</p>
      </header>
      {teamMembers.length > 0 ? (
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <TeamMemberCard
              key={member.id}
              member={member}
              index={index}
              onViewProfile={(selected) => setActiveMember(selected.id)}
            />
          ))}
        </div>
      ) : (
        <p className="team-empty">The crew will be introduced here soon.</p>
      )}
      {activeIndex >= 0 && (
        <TeamMemberModal
          key={activeMember}
          member={teamMembers[activeIndex]}
          index={activeIndex}
          count={teamMembers.length}
          onClose={closeProfile}
          onPrevious={() => showMember(-1)}
          onNext={() => showMember(1)}
        />
      )}
    </section>
  );
}

export default MyTeam;
