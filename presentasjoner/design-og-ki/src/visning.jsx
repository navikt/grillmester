import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { startDeck } from "@navikt/lysark";
import { chapters, Kart } from "./kart";
import "./stil.css";

function Scrollfortelling() {
  const [position, setPosition] = useState(0);
  const track = useRef(null);
  const reduceMotion = useRef(null);
  const active = Math.round(position);

  function moveTo(index, smooth) {
    const clamped = Math.max(0, Math.min(chapters.length - 1, index));
    const range = track.current.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: range * clamped / (chapters.length - 1),
      behavior: smooth && !reduceMotion.current?.matches ? "smooth" : "instant",
    });
  }

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduceMotion.current = motion;
    let frame = 0;
    function readScroll() {
      frame = 0;
      const range = track.current.offsetHeight - window.innerHeight;
      const fraction = range > 0 ? Math.max(0, Math.min(1, window.scrollY / range)) : 0;
      const progress = fraction * (chapters.length - 1);
      setPosition(motion.matches ? Math.round(progress) : progress);
    }
    function queueRead() {
      if (!frame) frame = requestAnimationFrame(readScroll);
    }
    function jumpToHash() {
      const index = chapters.findIndex(chapter => '#' + chapter.id === location.hash);
      if (index >= 0) moveTo(index, false);
    }
    function onKey(event) {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      if ((event.key === " " || event.key === "Enter") && event.target.closest("button,a")) return;
      const range = track.current.offsetHeight - window.innerHeight;
      const page = Math.round(window.scrollY / range * (chapters.length - 1));
      const targets = {ArrowRight: page + 1, ArrowLeft: page - 1, PageDown: page + 1, PageUp: page - 1, Home: 0, End: chapters.length - 1};
      if (Object.hasOwn(targets, event.key)) {
        event.preventDefault();
        moveTo(targets[event.key], true);
      }
    }
    jumpToHash();
    readScroll();
    window.addEventListener("scroll", queueRead, {passive:true});
    window.addEventListener("resize", queueRead);
    window.addEventListener("hashchange", jumpToHash);
    window.addEventListener("keydown", onKey);
    motion.addEventListener("change", queueRead);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queueRead);
      window.removeEventListener("resize", queueRead);
      window.removeEventListener("hashchange", jumpToHash);
      window.removeEventListener("keydown", onKey);
      motion.removeEventListener("change", queueRead);
    };
  }, []);
  return <>
    <main className="scroll-track" ref={track} style={{"--kapitler": chapters.length}}>
      <div className="sticky-stage"><Kart position={position} scroll/></div>
    </main>
    <nav className="scroll-nav" aria-label="Hopp til tema">
      {chapters.map(({id,title}, index) => <button key={id} type="button" aria-current={active === index ? "step" : undefined} onClick={() => moveTo(index, true)}>{title}</button>)}
    </nav>
  </>;
}

if (document.documentElement.dataset.variant === "rull") {
  createRoot(document.getElementById("root")).render(<Scrollfortelling/>);
} else {
  startDeck({
    id: "design-og-ki-modellkart",
    title: "Design med GitHub Copilot · Lysark",
    print: { title: "Design med GitHub Copilot – Faggruppe design og KI i Nav" },
    rooms: ["salen"],
    defaultRoom: "salen",
    slides: chapters.map(({id, title}, index) => ({
      id, title, Component: () => <Kart position={index}/>,
    })),
  });
}
