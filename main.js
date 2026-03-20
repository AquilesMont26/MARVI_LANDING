gsap.registerPlugin(ScrollTrigger);

// =====================
// HERO ANIMATION
// =====================
gsap.from(".hero h1", {
  y: 50,
  opacity: 0,
  duration: 1,
  ease: "power3.out",
});

gsap.from(".hero p", {
  y: 30,
  opacity: 0,
  duration: 1,
  delay: 0.3,
});

gsap.from(".hero .btn", {
  scale: 0.8,
  opacity: 0,
  duration: 0.8,
  delay: 0.6,
});

// =====================
// NAVBAR
// =====================
gsap.from(".navbar", {
  y: -80,
  opacity: 0,
  duration: 1,
});

// =====================
// CARDS (STAGGER)
// =====================
gsap.from(".card", {
  scrollTrigger: {
    trigger: ".values",
    start: "top 80%",
  },
  y: 60,
  opacity: 0,
  duration: 0.8,
  stagger: 0.2,
});

// =====================
// SCROLL HORIZONTAL EFFECT
// =====================
gsap.to("#scroll-container", {
  x: () =>
    -(
      document.querySelector("#scroll-container").scrollWidth -
      window.innerWidth
    ),
  ease: "none",
  scrollTrigger: {
    trigger: ".values",
    start: "top top",
    end: "+=1000",
    scrub: true,
    pin: true,
  },
});

// =====================
// FADE IN SECTIONS
// =====================
gsap.utils.toArray("section").forEach((section) => {
  gsap.from(section, {
    scrollTrigger: {
      trigger: section,
      start: "top 85%",
    },
    opacity: 0,
    y: 50,
    duration: 1,
  });
});
