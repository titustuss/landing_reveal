document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(CustomEase);
  CustomEase.create("hop", ".8, 0, .3, 1");

  // Function to wrap each character in a span
  function splitText(el, addFirstChar = false) {
    el.innerHTML = el.textContent
      .split("")
      .map((char, i) => {
        const cls = addFirstChar && i === 0 ? "char first-char" : "char";
        return `<span class="${cls}"><span>${char}</span></span>`;
      })
      .join("");
  }

  // Apply splitting
  document
    .querySelectorAll(".intro-title h1")
    .forEach((el) => splitText(el, true));
  document.querySelectorAll(".outro-title h1").forEach(splitText);
  document.querySelectorAll(".card h1").forEach(splitText);

  document.querySelectorAll(".tag p").forEach((el) => {
    el.innerHTML = el.textContent
      .split(" ")
      .map((w) => `<span class="word">${w}</span>`)
      .join(" ");
  });

  const isMobile = window.innerWidth <= 1000;

  gsap.set(".split-overlay .intro-title .first-char span", { y: "0%" });
  gsap.set(".split-overlay .intro-title .first-char", {
    x: isMobile ? "7.5rem" : "10rem",
    y: isMobile ? "-1rem" : "-2.75rem",
    fontWeight: "900",
    scale: 0.75,
  });

  const tl = gsap.timeline({ defaults: { ease: "hop" } });
  const tags = gsap.utils.toArray(".tag");

  // Animate tags in
  tags.forEach((tag, index) => {
    tl.to(
      tag.querySelectorAll("p .word"),
      { y: "0%", duration: 0.75 },
      0.5 + index * 0.1
    );
  });

  // Intro title animation
  tl.to(
    ".preloader .intro-title .char span",
    { y: "0%", duration: 0.75, stagger: 0.05 },
    0.5
  )
    .to(
      ".preloader .outro-title .char:not(.first-char) span",
      { y: "100%", duration: 0.75, stagger: 0.05 },
      2
    )
    .to(
      ".preloader .outro-title .char span",
      { y: "0%", duration: 0.75, stagger: 0.05 },
      2.5
    )
    .to(
      ".preloader .intro-title .first-char",
      { x: isMobile ? "9rem" : "21.25rem", duration: 1 },
      3.5
    )
    .to(
      ".preloader .outro-title .char",
      { x: isMobile ? "-3rem" : "-8rem", duration: 1 },
      3.5
    )
    .to(
      ".preloader .outro-title .first-char",
      {
        x: isMobile ? "7.5rem" : "18rem",
        y: isMobile ? "-1rem" : "-2.75rem",
        fontWeight: "900",
        scale: 0.75,
        duration: 0.75,
      },
      4.5
    )
    .to(
      ".preloader .outro-title .char",
      {
        x: isMobile ? "-3rem" : "-8rem",
        fontSize: isMobile ? "6rem" : "14rem",
        fontWeight: "500",
        duration: 0.75,
        onComplete: () => {
          gsap.set(".preloader", {
            clipPath: "polygon(0 0, 100% 0, 100% 50%, 0 50%)",
          });
          gsap.set(".split-overlay", {
            clipPath: "polygon(0 50%, 100% 50%, 100% 100%, 0 100%)",
          });
        },
      },
      4.5
    )
    .to(
      ".container",
      { clipPath: "polygon(0% 48%, 100% 48%, 100% 52%, 0% 52%)", duration: 1 },
      5
    );

  // Animate tags out
  tags.forEach((tag, index) => {
    tl.to(
      tag.querySelectorAll("p .word"),
      { y: "100%", duration: 0.75 },
      5.5 + index * 0.1
    );
  });

  // Reveal main container and card
  tl.to(
    [".preloader", ".split-overlay"],
    { y: (i) => (i === 0 ? "-50%" : "50%"), duration: 1 },
    6
  )
    .to(
      ".container",
      { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)", duration: 1 },
      6
    )
    .to(
      ".container .card",
      {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: 0.75,
      },
      6.25
    )
    .to(
      ".container .card h1 .char span",
      { y: "0%", duration: 0.75, stagger: 0.05 },
      6.25
    );
});
