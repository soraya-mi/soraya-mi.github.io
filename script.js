// Portfolio enhancements: scroll reveals + hero word rotator (vanilla JS).
(function () {
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Fade/slide sections and cards in as they enter the viewport.
  var revealEls = document.querySelectorAll(".reveal");
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function (el) { observer.observe(el); });
  }

  // Typing rotator for hero skills/roles.
  var wordEl = document.getElementById("rotator-word");
  if (!wordEl || reducedMotion) return;
  var words = ["React", "TypeScript", "Next.js", "front-end architecture", "performance"];
  var wordIndex = 0;
  var charIndex = words[0].length;
  var deleting = false;

  function tick() {
    var word = words[wordIndex];
    if (deleting) {
      charIndex -= 1;
      wordEl.textContent = word.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(tick, 350);
        return;
      }
      setTimeout(tick, 45);
    } else {
      charIndex += 1;
      wordEl.textContent = words[wordIndex].slice(0, charIndex);
      if (charIndex === words[wordIndex].length) {
        deleting = true;
        setTimeout(tick, 1800);
        return;
      }
      setTimeout(tick, 85);
    }
  }
  setTimeout(tick, 1800);
})();
