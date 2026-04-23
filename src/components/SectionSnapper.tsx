import { useEffect, useRef } from "react";
import { smoother } from "./Navbar";

const sectionSelectors = [
  ".landing-section",
  ".about-section",
  ".achievements-section",
  ".whatIDO",
  ".career-section",
  ".work-section",
  ".techstack",
  ".contact-section",
];

const SectionSnapper = () => {
  const isSnapping = useRef(false);
  const wheelDelta = useRef(0);

  useEffect(() => {
    const getSections = () =>
      sectionSelectors
        .map((selector) => document.querySelector<HTMLElement>(selector))
        .filter(Boolean) as HTMLElement[];

    const getCurrentIndex = (sections: HTMLElement[]) => {
      const viewportCenter = window.innerHeight / 2;

      return sections.reduce((closestIndex, section, index) => {
        const rect = section.getBoundingClientRect();
        const sectionCenter = rect.top + rect.height / 2;
        const closestRect = sections[closestIndex].getBoundingClientRect();
        const closestCenter = closestRect.top + closestRect.height / 2;
        const currentDistance = Math.abs(
          sectionCenter - viewportCenter
        );
        const closestDistance = Math.abs(
          closestCenter - viewportCenter
        );

        return currentDistance < closestDistance ? index : closestIndex;
      }, 0);
    };

    const goToSection = (index: number, sections: HTMLElement[]) => {
      const section = sections[index];
      if (!section) return;

      isSnapping.current = true;
      wheelDelta.current = 0;

      if (smoother) {
        smoother.scrollTo(section, true, "top top");
      } else {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      window.setTimeout(() => {
        isSnapping.current = false;
      }, 650);
    };

    const onWheel = (event: WheelEvent) => {
      if (window.innerWidth <= 1024 || Math.abs(event.deltaY) < 18) return;

      const sections = getSections();
      if (!sections.length || isSnapping.current) return;

      wheelDelta.current += event.deltaY;
      if (Math.abs(wheelDelta.current) < 90) return;

      const currentIndex = getCurrentIndex(sections);
      const direction = wheelDelta.current > 0 ? 1 : -1;
      const nextIndex = Math.max(
        0,
        Math.min(sections.length - 1, currentIndex + direction)
      );

      if (nextIndex !== currentIndex) {
        event.preventDefault();
        goToSection(nextIndex, sections);
      } else {
        wheelDelta.current = 0;
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (window.innerWidth <= 1024 || isSnapping.current) return;

      const directionKeys: Record<string, number> = {
        ArrowDown: 1,
        PageDown: 1,
        ArrowUp: -1,
        PageUp: -1,
      };

      const direction = directionKeys[event.key];
      if (!direction) return;

      const sections = getSections();
      const currentIndex = getCurrentIndex(sections);
      const nextIndex = Math.max(
        0,
        Math.min(sections.length - 1, currentIndex + direction)
      );

      if (nextIndex !== currentIndex) {
        event.preventDefault();
        goToSection(nextIndex, sections);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return null;
};

export default SectionSnapper;
