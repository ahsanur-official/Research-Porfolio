import { useEffect } from "react";

const SELECTOR =
  "main section, main article, main .interactive-card, main .scroll-reveal";

export function useGlobalScrollAnimation(dependency?: unknown) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
        el.classList.remove("reveal-on-scroll");
        el.classList.add("is-revealed");
      });
      return;
    }

    const observed = new WeakSet<HTMLElement>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.classList.add("is-revealed");
            observer.unobserve(el);
          }
        });
      },
      {
        threshold: 0.06,
        rootMargin: "0px 0px -36px 0px",
      }
    );

    const registerElements = (root: ParentNode = document) => {
      const elements = root.querySelectorAll<HTMLElement>(SELECTOR);
      const siblingCounters = new WeakMap<Element, number>();

      elements.forEach((el) => {
        if (observed.has(el)) return;
        observed.add(el);

        // Hero section should appear immediately on first paint
        const isFirstHero =
          el.tagName === "SECTION" && !el.id && el.getBoundingClientRect().top < 200;

        const rect = el.getBoundingClientRect();
        const alreadyVisible =
          isFirstHero || (rect.top < window.innerHeight * 0.94 && rect.bottom > 0);

        el.classList.add("reveal-on-scroll");

        // Compute clean stagger index among sibling cards/articles in the same parent grid
        if (
          el.classList.contains("interactive-card") ||
          el.tagName === "ARTICLE" ||
          el.classList.contains("scroll-reveal")
        ) {
          const parent = el.parentElement;
          if (parent) {
            const count = siblingCounters.get(parent) ?? 0;
            siblingCounters.set(parent, count + 1);
            const delaySlot = (count % 6) + 1;
            el.classList.add(`reveal-delay-${delaySlot}`);
          }
        }

        if (alreadyVisible) {
          requestAnimationFrame(() => {
            el.classList.add("is-revealed");
          });
        } else {
          observer.observe(el);
        }
      });
    };

    registerElements();

    // Observe dynamic DOM additions (filter switches, accordion expansions, tab changes)
    const mutationObserver = new MutationObserver((mutations) => {
      let hasAddedNodes = false;
      for (const m of mutations) {
        if (m.addedNodes.length > 0) {
          hasAddedNodes = true;
          break;
        }
      }
      if (hasAddedNodes) {
        registerElements();
      }
    });

    const mainEl = document.querySelector("main");
    if (mainEl) {
      mutationObserver.observe(mainEl, { childList: true, subtree: true });
    }

    // Safety sweep on scroll for very tall sections where intersection ratio stays tiny
    let rafId = 0;
    const onScrollSweep = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const vh = window.innerHeight;
        document
          .querySelectorAll<HTMLElement>(".reveal-on-scroll:not(.is-revealed)")
          .forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.top < vh * 0.96 && rect.bottom > 0) {
              el.classList.add("is-revealed");
              observer.unobserve(el);
            }
          });
      });
    };

    window.addEventListener("scroll", onScrollSweep, { passive: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener("scroll", onScrollSweep);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [dependency]);
}
