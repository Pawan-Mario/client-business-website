import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduced) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.utils.toArray<HTMLElement>('[data-reveal], .section-head, .page-hero .container, .grid-2 > :not(script)').forEach((element) => {
    gsap.from(element, {
      y: Number(element.dataset.revealDistance || 24), opacity: 0, duration: Number(element.dataset.revealDuration || .72),
      ease: 'power2.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: element, start: 'top 88%', once: true }
    });
  });
  gsap.utils.toArray<HTMLElement>('[data-stagger], .grid-3, .grid-4').forEach((group) => {
    gsap.from([...group.children], { y: 22, opacity: 0, duration: .65, stagger: .1, ease: 'power2.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: group, start: 'top 86%', once: true } });
  });
}
