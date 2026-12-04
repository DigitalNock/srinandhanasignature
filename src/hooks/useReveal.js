import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/**
 * Scroll reveal for everything inside `scope` marked with:
 *   data-reveal            -> fade up
 *   data-reveal="stagger"  -> children fade up one after another
 *   data-reveal="img"      -> clip-path wipe + slight zoom on the <img> inside
 */
export default function useReveal(scope) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('[data-reveal]', scope.current).forEach((el) => {
          const kind = el.dataset.reveal
          const st = { trigger: el, start: 'top 88%', once: true }
          // Tailwind `transition` classes fight GSAP, so switch CSS transitions off while animating
          const clear = 'transform,opacity,transition,translate,rotate,scale'
          if (kind === 'stagger') {
            gsap.set(el.children, { transition: 'none' })
            gsap.from(el.children, { y: 40, opacity: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out', clearProps: clear, scrollTrigger: st })
          } else if (kind === 'img') {
            gsap.fromTo(el, { clipPath: 'inset(12% 12% 12% 12% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.3, ease: 'power3.out', scrollTrigger: st })
            const im = el.querySelector('img')
            if (im) gsap.from(im, { scale: 1.2, duration: 1.6, ease: 'power3.out', scrollTrigger: st })
          } else {
            gsap.set(el, { transition: 'none' })
            gsap.from(el, { y: 50, opacity: 0, duration: 1, ease: 'power3.out', clearProps: clear, scrollTrigger: st })
          }
        })
      })
    },
    { scope }
  )
}
