// Scroll motion for the landing page: GSAP (ScrollTrigger, SplitText) with Lenis smooth scrolling.
// Layout.astro adds `motion` to <html> before paint, which hides the animated elements; with reduced motion
// the class comes off and every element shows as plain, still content.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger, SplitText);
const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

// Feature showcase: the sticky screenshot follows the text block in view. State, not motion, so it always runs.
const stack = document.querySelector<HTMLElement>("[data-stack]");
const features = gsap.utils.toArray<HTMLElement>("[data-feature]");
const show = (i: number) => {
  features.forEach((f, j) => f.classList.toggle("is-active", j === i));
  stack && [...stack.children].forEach((c, j) => c.classList.toggle("is-active", j === i));
};
// refreshPriority -1: measured after the pinned "How it works" section above has added its scroll distance.
features.forEach((f, i) => ScrollTrigger.create({ trigger: f, start: "top 60%", end: "bottom 60%", refreshPriority: -1, onToggle: (st) => st.isActive && show(i) }));
show(0);

if (reduced) root.classList.remove("motion");
else start();

function start() {
  (window as any).__motion = true;

  const lenis = new Lenis({ duration: 1.1, anchors: { offset: -72 } });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  const header = document.querySelector<HTMLElement>(".site-header");
  lenis.on("scroll", ({ scroll, direction }: Lenis) =>
    header?.classList.toggle("is-hidden", direction === 1 && scroll > 240 && !header.querySelector("details[open]")));

  // Hero: a soft light follows the pointer.
  document.querySelectorAll<HTMLElement>(".spot").forEach((el) =>
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    }));

  document.fonts.ready.then(() => {
    // Headings rise line by line from behind a mask.
    document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
      const now = el.hasAttribute("data-split-now");
      SplitText.create(el, {
        type: "lines", mask: "lines", linesClass: "split-line", autoSplit: true,
        onSplit(s) {
          gsap.set(el, { visibility: "visible" });
          return gsap.from(s.lines, {
            yPercent: 115, duration: now ? 1.2 : 1, ease: "expo.out", stagger: 0.09, delay: now ? 0.15 : 0,
            scrollTrigger: now ? undefined : { trigger: el, start: "top 88%", once: true },
          });
        },
      });
    });
    // The statement lights up word by word as it scrolls past.
    document.querySelectorAll<HTMLElement>("[data-words]").forEach((el) => {
      const s = SplitText.create(el, { type: "words" });
      gsap.set(el, { visibility: "visible" });
      gsap.fromTo(s.words, { opacity: 0.14 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 78%", end: "bottom 50%", scrub: true } });
    });
    ScrollTrigger.refresh();
  });

  const reveals = gsap.utils.toArray<HTMLElement>("[data-reveal]");
  gsap.set(reveals, { autoAlpha: 0, y: 28 });
  ScrollTrigger.batch(reveals, {
    start: "top 90%", once: true,
    onEnter: (b) => gsap.to(b, { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, overwrite: true }),
  });

  // Hero screenshot: arrives tilted back, then lies flat as it scrolls up.
  const tilt = document.querySelector<HTMLElement>("[data-tilt]");
  if (tilt) {
    gsap.fromTo(tilt, { rotateX: 24, scale: 0.9, y: 60, autoAlpha: 0 }, { rotateX: 24, scale: 0.9, y: 0, autoAlpha: 1, duration: 1.4, ease: "expo.out", delay: 0.45 });
    gsap.to(tilt, { rotateX: 0, scale: 1, ease: "none", scrollTrigger: { trigger: tilt, start: "top 85%", end: "top 15%", scrub: 0.6 } });
    const sheen = tilt.querySelector(".sheen");
    sheen && gsap.fromTo(sheen, { backgroundPosition: "120% 0" }, { backgroundPosition: "-20% 0", ease: "none", scrollTrigger: { trigger: tilt, start: "top 80%", end: "bottom 30%", scrub: true } });
  }

  gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
    const d = Number(el.dataset.parallax || 8);
    gsap.fromTo(el, { yPercent: d }, { yPercent: -d, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
  });

  // Marquees drift on their own and speed up with the scroll.
  document.querySelectorAll<HTMLElement>("[data-marquee]").forEach((el) => {
    const loop = gsap.to(el, { xPercent: -50, duration: Number(el.dataset.marquee || 40), ease: "none", repeat: -1 });
    ScrollTrigger.create({
      trigger: el, start: "top bottom", end: "bottom top",
      onUpdate: (st) => {
        const dir = st.direction === -1 ? -1 : 1;
        const boost = 1 + Math.min(Math.abs(st.getVelocity()) / 250, 6);
        gsap.to(loop, { timeScale: dir * boost, duration: 0.2, overwrite: true, onComplete: () => void gsap.to(loop, { timeScale: dir, duration: 1.2, ease: "power2.out" }) });
      },
    });
  });

  // Phone screens scroll through the real storefront.
  gsap.utils.toArray<HTMLElement>("[data-phone-scroll]").forEach((img) => {
    const screen = img.parentElement!;
    gsap.to(img, { y: () => -Math.max(0, img.offsetHeight - screen.offsetHeight), ease: "none", scrollTrigger: { trigger: screen, start: "top 75%", end: "bottom 15%", scrub: 0.8, invalidateOnRefresh: true } });
  });

  // How it works: on wide screens the steps slide sideways while the section is pinned.
  gsap.matchMedia().add("(min-width: 1024px)", () => {
    const section = document.querySelector<HTMLElement>("[data-hscroll]");
    const track = document.querySelector<HTMLElement>("[data-hscroll-track]");
    const bar = document.querySelector<HTMLElement>("[data-hscroll-bar]");
    if (!section || !track) return;
    const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
    const tw = gsap.to(track, {
      x: () => -dist(), ease: "none",
      scrollTrigger: { trigger: section, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true, onUpdate: (st) => bar && gsap.set(bar, { scaleX: st.progress }) },
    });
    return () => tw.scrollTrigger?.kill();
  });

  // The closing wordmark rises word by word (words, so Bangla letters stay joined).
  const mark = document.querySelector<HTMLElement>("[data-wordmark]");
  if (mark) gsap.from(mark.children, { yPercent: 70, opacity: 0, stagger: 0.08, ease: "none", scrollTrigger: { trigger: mark, start: "top bottom", end: "bottom bottom", scrub: 0.6 } });

  if (finePointer) document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
    const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - r.left - r.width / 2) * 0.28);
      y((e.clientY - r.top - r.height / 2) * 0.38);
    });
    el.addEventListener("pointerleave", () => gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)" }));
  });

  window.addEventListener("load", () => ScrollTrigger.refresh());
}
