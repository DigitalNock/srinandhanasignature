import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function useSmoothScroll() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({
      lerp: 0.09,
      // let dialogs, tables and other inner scroll areas scroll natively
      prevent: (node) => !!node.closest?.('[role="dialog"], [data-lenis-prevent]'),
    })
    window.__lenis = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    // pause page scrolling while a Radix dialog is open
    const mo = new MutationObserver(() => {
      if (document.body.hasAttribute('data-scroll-locked')) lenis.stop()
      else lenis.start()
    })
    mo.observe(document.body, { attributes: true, attributeFilter: ['data-scroll-locked', 'style'] })
    // images/fonts changing the page height -> recalculate scroll trigger positions
    let t
    const ro = new ResizeObserver(() => { clearTimeout(t); t = setTimeout(() => ScrollTrigger.refresh(), 200) })
    ro.observe(document.body)
    return () => { ro.disconnect(); mo.disconnect(); gsap.ticker.remove(tick); lenis.destroy(); delete window.__lenis }
  }, [])
}
