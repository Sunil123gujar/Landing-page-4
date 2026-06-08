// ── Page Load Fade-in Sequence ──
window.addEventListener("DOMContentLoaded", () => {
  const heroContent = document.getElementById("heroContent");
  const navbar = document.getElementById("navbar");

  setTimeout(() => {
    heroContent.classList.add("visible");
  }, 100);
  setTimeout(() => {
    navbar.classList.add("visible");
  }, 700);
});

// ── Menu toggle removed — handled by CSS hover on .menuWrapper ──

// ── Background video controls ──
const bgVideo = document.getElementById("bg-video");
const pauseBtn = document.getElementById("pauseBtn");
const pauseIcon = document.getElementById("pauseIcon");
const muteBtn = document.getElementById("muteBtn");
const muteIcon = document.getElementById("muteIcon");

let playing = true;
let bgMuted = true;

const playPath = '<path d="M8 5v14l11-7z"/>';
const pausePath = '<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>';
const muteOnPath =
  '<path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/>';
const muteOffPath =
  '<path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>';

pauseBtn.addEventListener("click", () => {
  if (playing) {
    bgVideo.pause();
    pauseIcon.innerHTML = playPath;
  } else {
    bgVideo.play();
    pauseIcon.innerHTML = pausePath;
  }
  playing = !playing;
});

muteBtn.addEventListener("click", () => {
  bgMuted = !bgMuted;
  bgVideo.muted = bgMuted;
  muteIcon.innerHTML = bgMuted ? muteOnPath : muteOffPath;
  muteBtn.style.background = bgMuted
    ? "rgba(236,188,14,.1)"
    : "rgba(236,188,14,.35)";
});

// ── Watch Demo button also opens YouTube ──
const watchBtn = document.getElementById("watchBtn");
if (watchBtn) {
  watchBtn.addEventListener("click", () => {
    window.open("https://www.youtube.com/watch?v=leFT8h4N978", "_blank");
  });
}

// ── Progress bar for bg video ──
bgVideo.addEventListener("timeupdate", () => {
  const pct = (bgVideo.currentTime / bgVideo.duration) * 100;
  const bar = document.getElementById("progressBar");
  if (bar && !isNaN(pct)) bar.style.width = pct + "%";
});

// ── Navbar hide on scroll down, show on scroll up ──
let lastScrollY = window.scrollY;

window.addEventListener("scroll", () => {
  const currentScrollY = window.scrollY;
  const navbar = document.getElementById("navbar");

  if (currentScrollY > lastScrollY && currentScrollY > 80) {
    // Scrolling DOWN — hide navbar
    navbar.classList.add("hidden");
  } else {
    // Scrolling UP — show navbar
    navbar.classList.remove("hidden");
  }

  lastScrollY = currentScrollY;
});

///Bottam Baar
let bar = document.getElementById("adBar");

/* show once */
setTimeout(() => {
  bar.classList.add("show");
}, 2500);

// ── Reality Check Section — pause animations until in view ──
(function () {
  const section = document.getElementById("realitySection");
  if (!section) return;

  // Pause all animations by default until section is visible
  const animatedEls = section.querySelectorAll(
    ".reality-eyebrow, .rw, .rgw, .reality-subline-wrap, .rsw, .rsw-em, " +
      ".reality-pills-zone, .reality-divider, .reality-connects-head, " +
      ".reality-connects-body, .reality-bottom-area",
  );

  animatedEls.forEach((el) => {
    el.style.animationPlayState = "paused";
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animatedEls.forEach((el) => {
            el.style.animationPlayState = "running";
          });
          observer.disconnect();
        }
      });
    },
    { threshold: 0.15 },
  );

  observer.observe(section);
})();

// ── Section 3 — Cinematic Lens Snap Animations ──
(function () {
  const anchor = document.getElementById("sec3TriggerAnchor");
  if (!anchor) return;

  const sec3 = document.getElementById("sec3Anchor");
  const words = sec3.querySelectorAll(".word-reveal");
  const dropEls = sec3.querySelectorAll(".animate-drop");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          executeSec3Sequence();
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );

  observer.observe(anchor);

  function executeSec3Sequence() {
    // Step 1: Lens focus word cascade (90ms per word)
    words.forEach((word, i) => {
      setTimeout(() => {
        word.classList.add("revealed");
      }, i * 90);
    });

    // Step 2: Cards + footer fade up after words finish
    const delay = words.length * 90 + 100;
    setTimeout(() => {
      dropEls.forEach((el, i) => {
        setTimeout(() => {
          el.classList.add("visible");
        }, i * 120);
      });
    }, delay);
  }
})();

// ── Section 4 — Where Things Change ──
(function () {
  const container = document.querySelector(".sec4-container");
  if (!container) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          triggerSec4Sequence();
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );

  observer.observe(container);

  function triggerSec4Sequence() {
    const words = document.querySelectorAll(".drop-word");
    const descParagraph = document.getElementById("desc-p");
    const coreBox = document.getElementById("core-box");
    const card = document.getElementById("sec4-card");
    const items = document.querySelectorAll(".drop-item");
    const button = document.getElementById("cta-btn");

    words.forEach((word, index) => {
      setTimeout(() => {
        word.classList.add("landed");
      }, index * 180);
    });

    const wordsFinishTime = words.length * 180;
    setTimeout(() => {
      if (descParagraph) descParagraph.classList.add("show");
    }, wordsFinishTime + 100);
    setTimeout(() => {
      if (coreBox) coreBox.classList.add("show");
    }, wordsFinishTime + 300);

    setTimeout(() => {
      if (card) card.classList.add("show");
      setTimeout(() => {
        items.forEach((item, index) => {
          setTimeout(() => {
            item.classList.add("landed");
          }, index * 350);
        });
        setTimeout(
          () => {
            if (button) button.classList.add("landed");
          },
          items.length * 350 + 150,
        );
      }, 600);
    }, wordsFinishTime + 400);
  }

  // Magnetic card effect
  const card = document.getElementById("sec4-card");
  if (card) {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      card.style.transform = `rotateY(${x * 0.022}deg) rotateX(${y * -0.022}deg) translateY(-2px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "rotateY(0deg) rotateX(0deg) translateY(0)";
    });
  }
})();

// ── Section 5 — Flow Cards ──
(function () {
  const steps = document.querySelectorAll(".step");
  if (!steps.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          steps.forEach((step, index) => {
            setTimeout(() => {
              step.classList.add("show");
            }, index * 250);
          });
          observer.disconnect();
        }
      });
    },
    { threshold: 0.15 },
  );

  observer.observe(document.querySelector(".system-section") || steps[0]);

  // Magnetic CTA
  const magneticBtn = document.getElementById("magnetic-system-cta");
  const triggerZone = document.getElementById("cta-intersection-trigger");
  if (magneticBtn && triggerZone) {
    triggerZone.addEventListener("mousemove", (e) => {
      const btnBox = magneticBtn.getBoundingClientRect();
      const targetX = e.clientX - (btnBox.left + btnBox.width / 2);
      const targetY = e.clientY - (btnBox.top + btnBox.height / 2);
      magneticBtn.style.transform = `translate(${targetX * 0.2}px, ${targetY * 0.2}px)`;
      magneticBtn.style.transition = "transform 0.1s ease-out";
    });
    triggerZone.addEventListener("mouseleave", () => {
      magneticBtn.style.transition =
        "transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
      magneticBtn.style.transform = "translate(0px, 0px)";
    });
  }
})();

// ── Section 6 — Curriculum ──
(function () {
  const scrollHeader = document.getElementById("scroll-header");
  const cards = document.querySelectorAll(".curri-card");
  if (!scrollHeader || !cards.length) return;

  const viewObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          if (entry.target.classList.contains("curri-card")) {
            const listItems = entry.target.querySelectorAll(".list-item");
            listItems.forEach((item, i) => {
              setTimeout(
                () => {
                  item.classList.add("show");
                },
                100 + i * 60,
              );
            });
          }
        } else {
          entry.target.classList.remove("show");
          if (entry.target.classList.contains("curri-card")) {
            entry.target
              .querySelectorAll(".list-item")
              .forEach((item) => item.classList.remove("show"));
          }
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -8% 0px" },
  );

  viewObserver.observe(scrollHeader);
  cards.forEach((card) => viewObserver.observe(card));

  // Spotlight shimmer
  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const bounds = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - bounds.left + "px");
      card.style.setProperty("--my", e.clientY - bounds.top + "px");
    });
  });

  // Magnetic CTA
  const magneticFrame = document.getElementById("magnetic-frame");
  const luxuryBtn = document.getElementById("luxury-btn");
  if (magneticFrame && luxuryBtn) {
    magneticFrame.addEventListener("mousemove", (e) => {
      const btnBox = luxuryBtn.getBoundingClientRect();
      const x = e.clientX - (btnBox.left + btnBox.width / 2);
      const y = e.clientY - (btnBox.top + btnBox.height / 2);
      luxuryBtn.style.transform =
        "translate(" + x * 0.35 + "px, " + y * 0.35 + "px)";
      luxuryBtn.style.transition =
        "transform 0.1s cubic-bezier(0.25, 1, 0.5, 1)";
    });
    magneticFrame.addEventListener("mouseleave", () => {
      luxuryBtn.style.transform = "translate(0px, 0px)";
      luxuryBtn.style.transition =
        "transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
    });
  }
})();

// ── Skill Rating System ──
const ratings = { seo: 0, ads: 0, social: 0, copy: 0, funnel: 0, analytics: 0 };

document.querySelectorAll(".rating-row").forEach((row) => {
  const key = row.dataset.key;
  if (!key) return;
  const stars = row.querySelectorAll(".star");
  stars.forEach((star) => {
    star.addEventListener("click", () => {
      const val = parseInt(star.dataset.v);
      ratings[key] = val;
      stars.forEach((s) =>
        s.classList.toggle("active", parseInt(s.dataset.v) <= val),
      );
      const pctEl = document.getElementById("pct-" + key);
      if (pctEl)
        pctEl.textContent = [
          "Beginner",
          "Elementary",
          "Intermediate",
          "Advanced",
          "Expert",
        ][val - 1];
      const bar = document.getElementById("bar-" + key);
      if (bar) {
        bar.style.transition = "none";
        bar.style.transform = "scaleX(0)";
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            bar.style.transition = "";
            bar.style.transform = `scaleX(${val / 5})`;
          }),
        );
      }
    });
    star.addEventListener("mouseenter", () => {
      const hv = parseInt(star.dataset.v);
      stars.forEach((s) => {
        s.style.color =
          parseInt(s.dataset.v) <= hv ? "rgba(201,168,76,0.6)" : "";
      });
    });
    row.addEventListener("mouseleave", () => {
      stars.forEach((s) => {
        s.style.color = "";
      });
    });
  });
});

function showToast(msg) {
  let toast = document.getElementById("skill-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "skill-toast";
    toast.style.cssText =
      "position:fixed;bottom:32px;left:50%;transform:translateX(-50%) translateY(20px);background:#1a1400;border:1px solid rgba(255,215,0,0.3);color:#ffe17d;padding:14px 28px;border-radius:100px;font-size:13px;font-weight:600;letter-spacing:1px;opacity:0;transition:all 0.4s cubic-bezier(0.16,1,0.3,1);z-index:9999;pointer-events:none;white-space:nowrap;";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  requestAnimationFrame(() => {
    toast.style.opacity = "1";
    toast.style.transform = "translateX(-50%) translateY(0)";
  });
  clearTimeout(toast._t);
  toast._t = setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(-50%) translateY(10px)";
  }, 3000);
}

function analyzeSkills() {
  const keys = Object.keys(ratings);
  const rated = keys.filter((k) => ratings[k] > 0);
  if (rated.length < 3) {
    showToast("⚠️  Rate at least 3 skills to unlock your analysis");
    return;
  }

  const nameMap = {
    seo: "SEO",
    ads: "Paid Ads",
    social: "Social Media",
    copy: "Content & Copy",
    funnel: "Funnels & Landing Pages",
    analytics: "Analytics",
  };
  const sorted = [...keys].sort((a, b) => ratings[a] - ratings[b]);
  const weakest = sorted
    .slice(0, 2)
    .filter((k) => ratings[k] > 0 && ratings[k] <= 3);
  const strong = sorted.slice(-2).filter((k) => ratings[k] >= 4);
  const avg = rated.reduce((s, k) => s + ratings[k], 0) / rated.length;
  const profile =
    avg < 2 ? "Beginner" : avg < 3.5 ? "Intermediate" : "Advanced";

  let text = `You're at an <strong>${profile} level</strong> overall. `;
  if (weakest.length)
    text += `Your biggest growth opportunities are in <strong>${weakest.map((k) => nameMap[k]).join(" and ")}</strong> — starting there will give you the fastest results. `;
  if (strong.length)
    text += `You already show strength in <strong>${strong.map((k) => nameMap[k]).join(" and ")}</strong> — build on that foundation. `;
  const unrated = keys.filter((k) => ratings[k] === 0);
  if (unrated.length)
    text += `Don't skip <strong>${unrated.map((k) => nameMap[k]).join(", ")}</strong> — even a quick pass will connect the dots.`;
  else
    text += `With a complete self-assessment, you're ready to build a structured 4-week sprint.`;

  const result = document.getElementById("analysisResult");
  const resultText = document.getElementById("resultText");
  if (result && resultText) {
    resultText.innerHTML = text;
    result.classList.remove("visible");
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        result.classList.add("visible");
        result.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }),
    );
  }
}

// ══ Section 7 — playVideo (global, needed for onclick) ══
function playVideo(overlay, embedUrl) {
  const thumb = overlay.parentElement;
  const iframe = document.createElement("iframe");
  iframe.src = embedUrl;
  iframe.allow = "autoplay; encrypted-media; picture-in-picture";
  iframe.allowFullscreen = true;
  thumb.appendChild(iframe);
  overlay.classList.add("hidden");
}

// ══ Section 7 — 3D Coverflow Slider (runs after DOM ready) ══

(function initSlider() {
  const track = document.getElementById("sliderTrack");
  if (!track) return;

  /* ── 3D Tilt on center card ── */
  const STRENGTH = 10;
  function applyTilt(card, clientX, clientY) {
    if (!card.classList.contains("is-center")) return;
    const r = card.getBoundingClientRect();
    const rotY = ((clientX - r.left - r.width / 2) / (r.width / 2)) * STRENGTH;
    const rotX =
      -((clientY - r.top - r.height / 2) / (r.height / 2)) * STRENGTH;
    card.style.transition =
      "transform .08s ease, box-shadow .3s ease, border-color .3s ease";
    card.style.transform = `perspective(1200px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.04)`;
    card.classList.add("card-active");
  }
  function resetTilt(card) {
    card.style.transition =
      "transform .6s cubic-bezier(.22,.68,0,1.1), box-shadow .4s ease, border-color .4s ease";
    card.style.transform = `perspective(1200px) rotateX(0deg) rotateY(0deg) scale(1)`;
    card.classList.remove("card-active");
  }
  document.querySelectorAll(".video-card").forEach((card) => {
    card.addEventListener("mousemove", (e) =>
      applyTilt(card, e.clientX, e.clientY),
    );
    card.addEventListener("mouseleave", () => resetTilt(card));
    card.addEventListener(
      "touchmove",
      (e) => applyTilt(card, e.touches[0].clientX, e.touches[0].clientY),
      { passive: true },
    );
    card.addEventListener("touchend", () => resetTilt(card));
  });

  const cards = Array.from(track.querySelectorAll(".video-card"));
  const dotsWrap = document.getElementById("dotsWrap");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  if (!dotsWrap || !prevBtn || !nextBtn) return;

  const N = cards.length;
  dotsWrap.innerHTML = "";
  cards.forEach((_, i) => {
    const d = document.createElement("div");
    d.className = "dot" + (i === 0 ? " active" : "");
    d.addEventListener("click", () => goTo(i));
    dotsWrap.appendChild(d);
  });
  const dots = Array.from(dotsWrap.querySelectorAll(".dot"));

  const PERSP = 1100,
    SIDE_ROT = 45,
    SIDE_SCALE = 0.75,
    SIDE_OP = 0.5,
    GAP_FACTOR = 1.05;
  let offset = 0,
    target = 0,
    dragging = false,
    dragStartX = 0,
    dragOffset = 0,
    rafId = null;
  let currentIndex = 0;

  function cardWidth() {
    return cards[0].offsetWidth;
  }

  function render(off) {
    const cw = cardWidth();
    const normOff = ((off % N) + N) % N;
    cards.forEach((card, i) => {
      let diff = i - normOff;
      if (diff > N / 2) diff -= N;
      if (diff < -N / 2) diff += N;
      const absDiff = Math.abs(diff);
      const tx = diff * cw * GAP_FACTOR;
      const rotY = -Math.sign(diff) * Math.min(absDiff, 1) * SIDE_ROT;
      const sc =
        absDiff < 1
          ? 1 - (1 - SIDE_SCALE) * absDiff
          : Math.max(SIDE_SCALE - (absDiff - 1) * 0.1, 0.3);
      const op =
        absDiff < 1
          ? 1 - (1 - SIDE_OP) * absDiff
          : Math.max(SIDE_OP - (absDiff - 1) * 0.18, 0);
      const zi = Math.round(100 - absDiff * 10);
      card.style.zIndex = zi;
      card.style.opacity = op.toFixed(3);
      card.style.transform = `perspective(${PERSP}px) translateX(${tx.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
      card.style.pointerEvents = absDiff > 1.8 ? "none" : "auto";
      card.classList.toggle("is-center", absDiff < 0.3);
    });
    const clamped = Math.round(normOff) % N;
    dots.forEach((d, i) => d.classList.toggle("active", i === clamped));
  }

  function animate() {
    if (!dragging) {
      offset += (target - offset) * 0.12;
      if (Math.abs(target - offset) < 0.001) {
        offset = target;
        currentIndex = ((Math.round(offset) % N) + N) % N;
        offset = currentIndex;
        target = currentIndex;
      }
    }
    render(offset);
    rafId = requestAnimationFrame(animate);
  }

  function goTo(idx) {
    currentIndex = ((idx % N) + N) % N;
    target = currentIndex;
    offset = currentIndex;
  }

  prevBtn.addEventListener("click", () => {
    goTo(currentIndex - 1);
  });
  nextBtn.addEventListener("click", () => {
    goTo(currentIndex + 1);
  });
  dots.forEach((d, i) =>
    d.addEventListener("click", () => {
      goTo(i);
    }),
  );
  cards.forEach((card, i) => {
    card.addEventListener("click", () => {
      if (!card.classList.contains("is-center")) goTo(i);
    });
  });

  function startDrag(x) {
    dragging = true;
    dragStartX = x;
    dragOffset = offset;
    track.classList.add("grabbing");
    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(animate);
  }
  function moveDrag(x) {
    if (!dragging) return;
    offset = dragOffset + (dragStartX - x) / (cardWidth() * GAP_FACTOR);
    render(offset);
  }
  function endDrag(x) {
    if (!dragging) return;
    dragging = false;
    track.classList.remove("grabbing");
    const raw = dragOffset + (dragStartX - x) / (cardWidth() * GAP_FACTOR);
    goTo(Math.round(raw));
  }

  track.addEventListener("mousedown", (e) => {
    e.preventDefault();
    startDrag(e.clientX);
  });
  window.addEventListener("mousemove", (e) => moveDrag(e.clientX));
  window.addEventListener("mouseup", (e) => endDrag(e.clientX));
  track.addEventListener("touchstart", (e) => startDrag(e.touches[0].clientX), {
    passive: true,
  });
  track.addEventListener("touchmove", (e) => moveDrag(e.touches[0].clientX), {
    passive: true,
  });
  track.addEventListener(
    "touchend",
    (e) => endDrag(e.changedTouches[0].clientX),
    { passive: true },
  );

  let autoPlay = setInterval(() => {
    goTo(currentIndex + 1);
  }, 3500);
  track.addEventListener("mouseenter", () => clearInterval(autoPlay));
  track.addEventListener("mouseleave", () => {
    autoPlay = setInterval(() => {
      target = Math.round(target) + 1;
    }, 3500);
  });

  animate();
  window.addEventListener("resize", () => render(offset));
})();

// ══════════════════════════════════════════════
// SECTION 8 — Why This Feels Simpler (3D tilt)
// ══════════════════════════════════════════════
(function () {
  const sec8Cards = document.querySelectorAll(".why-section .card");
  if (!sec8Cards.length) return;
  sec8Cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateY = (x / rect.width - 0.5) * 10;
      const rotateX = -(y / rect.height - 0.5) * 10;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-12px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
})();

// ══════════════════════════════════════════════
// SECTION 9 — Who This Is For (3D tilt + reveal)
// ══════════════════════════════════════════════
(function () {
  const whoCards = document.querySelectorAll(".who-card");
  if (!whoCards.length) return;
  whoCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const rY = ((e.clientX - r.left) / r.width - 0.5) * 12;
      const rX = -((e.clientY - r.top) / r.height - 0.5) * 12;
      card.style.transform = `perspective(900px) rotateX(${rX}deg) rotateY(${rY}deg) translateY(-8px) scale(1.01)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transition = "transform .5s cubic-bezier(.22,.68,0,1.1)";
      card.style.transform = "";
      setTimeout(() => (card.style.transition = ""), 500);
    });
    card.addEventListener("mouseenter", () => {
      card.style.transition = "none";
    });
  });
  const obsWho = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.style.animationPlayState = "running";
      });
    },
    { threshold: 0.15 },
  );
  whoCards.forEach((c) => {
    c.style.animationPlayState = "paused";
    obsWho.observe(c);
  });
})();

// ══════════════════════════════════════════════
// SECTION 10 — What Changes After This (ripple)
// ══════════════════════════════════════════════
(function () {
  const outcomeCards = document.querySelectorAll(".outcome-card");
  if (!outcomeCards.length) return;
  outcomeCards.forEach((card) => {
    card.addEventListener("click", function (e) {
      const x = e.clientX - e.target.getBoundingClientRect().left;
      const y = e.clientY - e.target.getBoundingClientRect().top;
      const ripple = document.createElement("span");
      ripple.classList.add("ripple");
      ripple.style.left = x + "px";
      ripple.style.top = y + "px";
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 800);
    });
  });
})();

// ══════════════════════════════════════════════
// SECTION 12 — FAQ Accordion + Reveal
// ══════════════════════════════════════════════
(function () {
  const faqItems = document.querySelectorAll(".faq-item");
  if (!faqItems.length) return;

  // Hover-based active (kinetic hover)
  faqItems.forEach((item) => {
    item.addEventListener("mouseenter", () => {
      faqItems.forEach((i) => i.classList.remove("active"));
      item.classList.add("active");
    });
    // Also support click for mobile
    const question = item.querySelector(".faq-question");
    if (question) {
      question.addEventListener("click", () => {
        const isActive = item.classList.contains("active");
        faqItems.forEach((i) => i.classList.remove("active"));
        if (!isActive) item.classList.add("active");
      });
    }
  });

  // Entrance reveal
  const faqRevealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("show");
      });
    },
    { threshold: 0.12 },
  );

  document
    .querySelectorAll(".reveal")
    .forEach((el) => faqRevealObs.observe(el));

  // Parallax glow
  const glow = document.querySelector(".faq-glow");
  if (glow) {
    document.addEventListener("mousemove", (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 35;
      const y = (e.clientY / window.innerHeight - 0.5) * 35;
      glow.style.transform = `translateX(calc(-50% + ${x}px)) translateY(${y}px)`;
    });
  }
})();

// ══════════════════════════════════════════════
// SECTION 13 — Final CTA Animate Reveal
// ══════════════════════════════════════════════
(function () {
  const revealEls = document.querySelectorAll(".animate-reveal");
  if (!revealEls.length) return;
  const obs13 = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs13.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );
  revealEls.forEach((el, i) => {
    el.style.animationDelay = i * 0.15 + "s";
    obs13.observe(el);
  });
})();

// ══════════════════════════════════════════════
// SECTION 11 — Curriculum Cards Hover Effect
// ══════════════════════════════════════════════
(function () {
  const currCards = document.querySelectorAll(".curriculum-card");
  if (!currCards.length) return;
  const obs11 = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateX(0)";
        }
      });
    },
    { threshold: 0.1 },
  );
  currCards.forEach((card, i) => {
    card.style.opacity = "0";
    card.style.transform = "translateX(-30px)";
    card.style.transition = `opacity 0.5s ease ${i * 0.1}s, transform 0.5s ease ${i * 0.1}s`;
    obs11.observe(card);
  });
})();
