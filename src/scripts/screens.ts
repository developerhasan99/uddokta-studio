// Recordings of the real screens (components/home/Screen.astro): each one loads when it is first near the view and
// plays only while it is on screen.
export function playScreens() {
  const seen = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
    const v = target as HTMLVideoElement;
    if (!isIntersecting) return v.pause();
    if (!v.src) v.src = (matchMedia("(max-width: 719px)").matches && v.dataset.screenPhone) || v.dataset.screen!;
    v.play().catch(() => {}); // a phone saving power may refuse; the first frame stays
  }), { threshold: 0.25 });
  document.querySelectorAll<HTMLVideoElement>("video[data-screen]").forEach((v) => seen.observe(v));
}
