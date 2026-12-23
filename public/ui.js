const menu = document.querySelector("#toggle"),
  nav = document.querySelector("nav");
function toggle(open) {
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
}
menu.onclick = () => toggle(!nav.classList.contains("open"));
nav.onclick = () => toggle(false);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    toggle(false);
    menu.focus();
  }
});
function track(event, book) {
  window.dispatchEvent(
    new CustomEvent("playbook", { detail: { event, book, mode: "demo" } }),
  );
}
document
  .querySelectorAll("[data-event]")
  .forEach((a) => (a.onclick = () => track(a.dataset.event)));
document.querySelectorAll("#books details").forEach(
  (d, i) =>
    (d.ontoggle = () => {
      if (d.open) track("curriculum_open", i + 1);
    }),
);
document.querySelectorAll(".volume").forEach((link) =>
  link.addEventListener("click", () => {
    const book = document.querySelector(link.hash);
    book.open = true;
    book.querySelector("summary").focus({ preventScroll: true });
  }),
);

// All content remains visible with scripts disabled or motion reduced.
if (window.gsap && document.querySelector(".collection")) {
  const motion = gsap.matchMedia();
  motion.add("(prefers-reduced-motion: no-preference)", (context) => {
    const listeners = new AbortController();
    const options = { signal: listeners.signal };
    const volumes = gsap.utils.toArray(".volume");
    if (!location.hash && scrollY < 10) {
      gsap.from(".eyebrow, .hero h1, .hero p", {
        y: 14,
        opacity: 0.55,
        duration: 0.48,
        stagger: 0.055,
        ease: "power3.out",
        clearProps: "opacity,transform",
      });
      gsap.fromTo(
        volumes,
        {
          "--spread": (i) => (2 - i) * 26 + "%",
          "--turn": (i) => (2 - i) * 4 + "deg",
          "--lift": "42px",
          opacity: 0.55,
        },
        {
          "--spread": "0%",
          "--turn": "0deg",
          "--lift": "0px",
          opacity: 1,
          duration: 0.78,
          stagger: { from: "center", each: 0.065 },
          ease: "power3.out",
          clearProps: "opacity",
        },
      );
    }

    // Observe once, keeping anchors and keyboard targets in their natural positions.
    context.add("reveal", (node) => {
      gsap.from(node, {
        y: 18,
        opacity: 0.58,
        duration: 0.48,
        ease: "power2.out",
        clearProps: "opacity,transform",
      });
    });
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          observer.unobserve(entry.target);
          context.reveal(entry.target);
        }
    });
    document
      .querySelectorAll(
        "section:not(.hero) h2, .split .label, #books summary strong, .panel .btn",
      )
      .forEach((el) => observer.observe(el));

    // Keep the native details state and keyboard semantics.
    const panels = gsap.utils.toArray("details");
    panels.forEach((panel) => {
      const summary = panel.querySelector("summary");
      summary.addEventListener(
        "click",
        (event) => {
          event.preventDefault();
          const start = panel.getBoundingClientRect().height;
          const opening = panel.dataset.closing === "yes" || !panel.open;
          gsap.killTweensOf(panel);
          panel.open = true;
          panel.dataset.closing = opening ? "no" : "yes";
          panel.style.height = "auto";
          const end = opening
            ? panel.getBoundingClientRect().height
            : summary.offsetHeight + 1;
          gsap.fromTo(
            panel,
            { height: start, overflow: "hidden" },
            {
              height: end,
              duration: 0.27,
              ease: "power2.inOut",
              onComplete() {
                panel.open = opening;
                panel.style.height = panel.style.overflow = "";
                delete panel.dataset.closing;
              },
            },
          );
        },
        options,
      );
    });
    return () => {
      observer.disconnect();
      listeners.abort();
      panels.forEach((panel) => {
        gsap.killTweensOf(panel);
        if (panel.dataset.closing === "yes") panel.open = false;
        delete panel.dataset.closing;
        panel.style.height = panel.style.overflow = "";
      });
    };
  });

  motion.add(
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    () => {
      const controller = new AbortController();
      document.querySelectorAll(".volume > svg").forEach((art, index) => {
        const book = art.parentElement;
        const tween = gsap.to(art, {
          rotation: [30, 0, 0, -25, 0][index],
          scale: index === 1 ? 1.06 : 1.035,
          duration: 0.52,
          ease: "power3.out",
          paused: true,
        });
        for (const type of ["pointerenter", "pointerleave", "focus", "blur"]) {
          book.addEventListener(
            type,
            () =>
              book.matches(":hover,:focus-visible")
                ? tween.play()
                : tween.reverse(),
            { signal: controller.signal },
          );
        }
      });
      return () => controller.abort();
    },
  );
}
