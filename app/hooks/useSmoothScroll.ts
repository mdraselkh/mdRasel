
import { useEffect } from "react";

export function useSmoothScroll() {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLAnchorElement;

      if (
        target.tagName === "A" &&
        target.getAttribute("href")?.startsWith("#")
      ) {
        e.preventDefault();

        const id = target.getAttribute("href")!.slice(1);
        const section = document.getElementById(id);
        if (!section) return;

        // custom smooth scroll
        const targetY = section.getBoundingClientRect().top + window.scrollY;
        const startY = window.scrollY;
        const distance = targetY - startY;
        const duration = 1200; // make it longer = slower
        let startTime: number | null = null;

        function animation(currentTime: number) {
          if (!startTime) startTime = currentTime;
          const elapsed = currentTime - startTime;

          // easing function → easeInOutQuad
          const progress = Math.min(elapsed / duration, 1);
          const ease =
            progress < 0.5
              ? 2 * progress * progress
              : -1 + (4 - 2 * progress) * progress;

          window.scrollTo(0, startY + distance * ease);

          if (elapsed < duration) requestAnimationFrame(animation);
        }

        requestAnimationFrame(animation);
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);
}
