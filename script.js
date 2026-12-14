// script.js
// Full JavaScript for the Happy Birthday Sadia website.
// Keep this file in the same folder as index.html and style.css.

(() => {
  "use strict";

  // =========================================================
  // HELPERS
  // =========================================================

  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) =>
    Array.from(parent.querySelectorAll(selector));

  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const prefersReducedMotion = () =>
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // =========================================================
  // PERSONALIZATION
  // =========================================================

  const DEFAULTS = {
    name: "Sadia",
    signature: "Bishal",
    date: ""
  };

  const stored = (() => {
    try {
      return JSON.parse(localStorage.getItem("birthdayCustomization")) || {};
    } catch {
      return {};
    }
  })();

  const settings = {
    ...DEFAULTS,
    ...stored
  };

  const inputName = $("#input-name");
  const inputDate = $("#input-date");
  const inputSignature = $("#input-signature");
  const saveCustomize = $("#save-customize");

  function setText(selector, value) {
    const element = $(selector);
    if (element) element.textContent = value;
  }

  function updatePersonalization() {
    const name = settings.name || DEFAULTS.name;
    const signature = settings.signature || DEFAULTS.signature;

    setText("#hero-name", name);
    setText("#letter-name", name);
    setText("#closing-name", name);
    setText("#closing-signature", signature);
    setText("#letter-signature", signature);

    const celebration = $("#propose-celebration");
    if (celebration) {
      celebration.innerHTML =
        `Yay! 🎉<br><span>${escapeHTML(name)}</span>, ` +
        `you deserve all the happiness in the world!`;
    }

    if (inputName) inputName.value = name;
    if (inputSignature) inputSignature.value = signature;
    if (inputDate) inputDate.value = settings.date || "";
  }

  function escapeHTML(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  updatePersonalization();

  // =========================================================
  // CUSTOMIZATION PANEL
  // =========================================================

  const customizeToggle = $("#customize-toggle");
  const customizePanel = $("#customize-panel");

  function closeCustomizePanel() {
    if (customizePanel) {
      customizePanel.classList.remove("is-open");
    }
  }

  if (customizeToggle && customizePanel) {
    customizeToggle.addEventListener("click", (event) => {
      event.stopPropagation();
      customizePanel.classList.toggle("is-open");
    });
  }

  if (customizePanel) {
    customizePanel.addEventListener("click", (event) => {
      event.stopPropagation();
    });
  }

  document.addEventListener("click", () => {
    closeCustomizePanel();
  });

  if (saveCustomize) {
    saveCustomize.addEventListener("click", () => {
      settings.name =
        inputName && inputName.value.trim()
          ? inputName.value.trim()
          : DEFAULTS.name;

      settings.signature =
        inputSignature && inputSignature.value.trim()
          ? inputSignature.value.trim()
          : DEFAULTS.signature;

      settings.date = inputDate ? inputDate.value : "";

      try {
        localStorage.setItem(
          "birthdayCustomization",
          JSON.stringify(settings)
        );
      } catch {}

      updatePersonalization();
      closeCustomizePanel();

      showToast("Birthday page updated ✨");
      createHeartBurst(window.innerWidth / 2, 140, 16);
    });
  }

  // =========================================================
  // SCROLL CUE
  // =========================================================

  const scrollCue = $("#scroll-cue");

  if (scrollCue) {
    scrollCue.addEventListener("click", () => {
      const target = $("#envelope") || $("#letter-paper");

      if (target) {
        target.scrollIntoView({
          behavior: prefersReducedMotion() ? "auto" : "smooth",
          block: "center"
        });
      }
    });
  }

  // =========================================================
  // ENVELOPE
  // =========================================================

  const envelope = $("#envelope");
  const letterPaper = $("#letter-paper");
  const envelopeHint = $("#envelope-hint");

  let envelopeOpen = false;

  function setEnvelopeState(open) {
    envelopeOpen = open;

    if (envelope) {
      envelope.classList.toggle("open", open);
      envelope.setAttribute("aria-expanded", String(open));
    }

    if (letterPaper) {
      letterPaper.classList.toggle("open", open);
    }

    if (envelopeHint) {
      envelopeHint.textContent = open
        ? "Tap the envelope to close"
        : "Tap to open";
    }

    if (open) {
      const rect = envelope
        ? envelope.getBoundingClientRect()
        : { left: window.innerWidth / 2, top: 200, width: 0, height: 0 };

      createHeartBurst(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
        20
      );
    }
  }

  function toggleEnvelope() {
    setEnvelopeState(!envelopeOpen);
  }

  if (envelope) {
    envelope.addEventListener("click", toggleEnvelope);

    envelope.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleEnvelope();
      }
    });
  }

  // =========================================================
  // FLIP CARDS
  // =========================================================

  const complimentTexts = [
    "Your smile can make an ordinary day feel special.",
    "You have a way of making people feel comfortable around you.",
    "Your kindness is one of the things people remember.",
    "You bring a positive energy wherever you go.",
    "You deserve to be celebrated today and every day.",
    "Your personality has a genuinely beautiful warmth.",
    "You have more strength and potential than you realize.",
    "The little things you do can mean a lot to others.",
    "You make memories more enjoyable simply by being there.",
    "Never forget how valuable and appreciated you are."
  ];

  const cards = $$("[data-tilt]");

  cards.forEach((card, index) => {
    const existingBack = $(".card-back", card);

    if (existingBack && !existingBack.textContent.trim()) {
      existingBack.textContent =
        complimentTexts[index] || complimentTexts[0];
    }

    card.addEventListener("click", () => {
      card.classList.toggle("flipped");
    });

    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        card.classList.toggle("flipped");
      }
    });

    if (!card.hasAttribute("tabindex")) {
      card.setAttribute("tabindex", "0");
    }
  });

  // =========================================================
  // GALLERY
  // =========================================================

  const carouselStage = $("#carousel-stage");
  const arrowLeft = $("#arrow-left");
  const arrowRight = $("#arrow-right");

  const galleryItems = [
    {
      title: "A Little Sunshine",
      subtitle: "For bright days ahead",
      emoji: "☀️"
    },
    {
      title: "Sweet Memories",
      subtitle: "Moments worth keeping",
      emoji: "🌸"
    },
    {
      title: "Birthday Magic",
      subtitle: "A day made for smiles",
      emoji: "🎂"
    },
    {
      title: "Happy Moments",
      subtitle: "Keep shining",
      emoji: "✨"
    },
    {
      title: "Beautiful Dreams",
      subtitle: "Dream big and go far",
      emoji: "🌙"
    },
    {
      title: "Forever Smiles",
      subtitle: "More happiness ahead",
      emoji: "💖"
    }
  ];

  let galleryIndex = 0;

  function svgCard(item) {
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg"
           width="900"
           height="650"
           viewBox="0 0 900 650">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ffd6e7"/>
            <stop offset="50%" stop-color="#f6c8ff"/>
            <stop offset="100%" stop-color="#cde7ff"/>
          </linearGradient>
        </defs>

        <rect width="900" height="650" rx="36" fill="url(#bg)"/>

        <circle cx="120" cy="100" r="65"
                fill="#ffffff" opacity=".45"/>
        <circle cx="760" cy="130" r="90"
                fill="#ffffff" opacity=".35"/>
        <circle cx="700" cy="520" r="110"
                fill="#ffffff" opacity=".25"/>

        <text x="450"
              y="275"
              text-anchor="middle"
              font-size="120">
          ${item.emoji}
        </text>

        <text x="450"
              y="390"
              text-anchor="middle"
              font-family="Arial, sans-serif"
              font-size="48"
              font-weight="700"
              fill="#4b2942">
          ${item.title}
        </text>

        <text x="450"
              y="445"
              text-anchor="middle"
              font-family="Arial, sans-serif"
              font-size="25"
              fill="#67445d">
          ${item.subtitle}
        </text>
      </svg>
    `;

    return "data:image/svg+xml;charset=UTF-8," +
      encodeURIComponent(svg);
  }

  function renderGallery() {
    if (!carouselStage) return;

    carouselStage.innerHTML = "";

    galleryItems.forEach((item, index) => {
      const card = document.createElement("div");

      card.className = "gallery-card";
      card.dataset.index = String(index);

      const distance = index - galleryIndex;

      let normalized = distance;

      if (normalized > galleryItems.length / 2) {
        normalized -= galleryItems.length;
      }

      if (normalized < -galleryItems.length / 2) {
        normalized += galleryItems.length;
      }

      card.style.setProperty("--distance", normalized);

      if (normalized === 0) {
        card.classList.add("active");
      }

      card.innerHTML = `
        <img src="${svgCard(item)}"
             alt="${escapeHTML(item.title)}"
             draggable="false">
        <div class="gallery-card-caption">
          <strong>${escapeHTML(item.title)}</strong>
          <span>${escapeHTML(item.subtitle)}</span>
        </div>
      `;

      card.addEventListener("click", () => {
        if (normalized === 0) {
          openLightbox(index);
        } else {
          galleryIndex = index;
          renderGallery();
        }
      });

      carouselStage.appendChild(card);
    });
  }

  function moveGallery(direction) {
    galleryIndex =
      (galleryIndex + direction + galleryItems.length) %
      galleryItems.length;

    renderGallery();
  }

  if (arrowLeft) {
    arrowLeft.addEventListener("click", () => moveGallery(-1));
  }

  if (arrowRight) {
    arrowRight.addEventListener("click", () => moveGallery(1));
  }

  renderGallery();

  // =========================================================
  // LIGHTBOX
  // =========================================================

  let lightbox = null;
  let lightboxIndex = 0;

  function createLightbox() {
    if (lightbox) return lightbox;

    lightbox = document.createElement("div");
    lightbox.id = "birthday-lightbox";
    lightbox.className = "birthday-lightbox";

    lightbox.innerHTML = `
      <button class="lightbox-close"
              type="button"
              aria-label="Close">
        ×
      </button>

      <button class="lightbox-prev"
              type="button"
              aria-label="Previous">
        ‹
      </button>

      <div class="lightbox-content">
        <img class="lightbox-image"
             alt="">
        <div class="lightbox-title"></div>
        <div class="lightbox-subtitle"></div>
      </div>

      <button class="lightbox-next"
              type="button"
              aria-label="Next">
        ›
      </button>
    `;

    document.body.appendChild(lightbox);

    $(".lightbox-close", lightbox).addEventListener(
      "click",
      closeLightbox
    );

    $(".lightbox-prev", lightbox).addEventListener(
      "click",
      () => changeLightbox(-1)
    );

    $(".lightbox-next", lightbox).addEventListener(
      "click",
      () => changeLightbox(1)
    );

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    return lightbox;
  }

  function updateLightbox() {
    const item = galleryItems[lightboxIndex];
    const box = createLightbox();

    $(".lightbox-image", box).src = svgCard(item);
    $(".lightbox-image", box).alt = item.title;
    $(".lightbox-title", box).textContent = item.title;
    $(".lightbox-subtitle", box).textContent = item.subtitle;
  }

  function openLightbox(index) {
    lightboxIndex =
      (index + galleryItems.length) % galleryItems.length;

    updateLightbox();

    lightbox.classList.add("visible");
    document.body.classList.add("lightbox-open");
  }

  function closeLightbox() {
    if (!lightbox) return;

    lightbox.classList.remove("visible");
    document.body.classList.remove("lightbox-open");
  }

  function changeLightbox(direction) {
    lightboxIndex =
      (lightboxIndex + direction + galleryItems.length) %
      galleryItems.length;

    updateLightbox();
  }

  document.addEventListener("keydown", (event) => {
    if (!lightbox || !lightbox.classList.contains("visible")) {
      return;
    }

    if (event.key === "Escape") {
      closeLightbox();
    }

    if (event.key === "ArrowLeft") {
      changeLightbox(-1);
    }

    if (event.key === "ArrowRight") {
      changeLightbox(1);
    }
  });

  // =========================================================
  // FULLSCREEN
  // =========================================================

  const fullscreenButton = $("#project-fullscreen");

  async function toggleFullscreen() {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (error) {
      console.warn("Fullscreen unavailable:", error);
      showToast("Fullscreen is not available here.");
    }
  }

  if (fullscreenButton) {
    fullscreenButton.addEventListener("click", toggleFullscreen);
  }

  document.addEventListener("fullscreenchange", () => {
    if (!fullscreenButton) return;

    fullscreenButton.setAttribute(
      "aria-label",
      document.fullscreenElement
        ? "Exit fullscreen"
        : "Enter fullscreen"
    );
  });

  // =========================================================
  // PROPOSAL / CELEBRATION
  // =========================================================

  const proposeYes = $("#propose-yes");
  const proposeNo = $("#propose-no");
  const proposeCelebration = $("#propose-celebration");
  const celebrationHearts = $("#celebration-hearts");

  let celebrationShown = false;

  function showCelebration() {
    celebrationShown = true;

    if (proposeCelebration) {
      proposeCelebration.classList.add("show");
    }

    createConfetti(120);
    createHeartBurst(
      window.innerWidth / 2,
      window.innerHeight / 2,
      35
    );

    if (celebrationHearts) {
      celebrationHearts.innerHTML = "";

      for (let i = 0; i < 18; i++) {
        const heart = document.createElement("span");

        heart.className = "celebration-heart";
        heart.textContent = "♥";

        heart.style.left = `${Math.random() * 100}%`;
        heart.style.animationDelay = `${Math.random() * 1.5}s`;
        heart.style.fontSize =
          `${18 + Math.random() * 28}px`;

        celebrationHearts.appendChild(heart);
      }
    }
  }

  if (proposeYes) {
    proposeYes.addEventListener("click", showCelebration);
  }

  function moveNoButton() {
    if (!proposeNo || celebrationShown) return;

    const parent = proposeNo.offsetParent || document.body;

    const parentRect = parent.getBoundingClientRect();
    const buttonRect = proposeNo.getBoundingClientRect();

    const maxX = Math.max(
      0,
      parentRect.width - buttonRect.width - 10
    );

    const maxY = Math.max(
      0,
      parentRect.height - buttonRect.height - 10
    );

    proposeNo.style.position = "absolute";
    proposeNo.style.left = `${Math.random() * maxX}px`;
    proposeNo.style.top = `${Math.random() * maxY}px`;
  }

  if (proposeNo) {
    proposeNo.addEventListener("mouseenter", moveNoButton);

    proposeNo.addEventListener("touchstart", (event) => {
      event.preventDefault();
      moveNoButton();
    });

    proposeNo.addEventListener("click", moveNoButton);
  }

  // =========================================================
  // CONFETTI
  // =========================================================

  function createConfetti(count = 80) {
    if (prefersReducedMotion()) return;

    const container = document.createElement("div");

    container.className = "confetti-container";
    document.body.appendChild(container);

    for (let i = 0; i < count; i++) {
      const piece = document.createElement("span");

      piece.className = "confetti-piece";

      piece.style.left = `${Math.random() * 100}vw`;
      piece.style.top = `${-10 - Math.random() * 20}px`;
      piece.style.width =
        `${5 + Math.random() * 7}px`;
      piece.style.height =
        `${8 + Math.random() * 12}px`;

      piece.style.animationDuration =
        `${2.5 + Math.random() * 3}s`;

      piece.style.animationDelay =
        `${Math.random() * 0.8}s`;

      piece.style.transform =
        `rotate(${Math.random() * 360}deg)`;

      container.appendChild(piece);
    }

    setTimeout(() => {
      container.remove();
    }, 6500);
  }

  // =========================================================
  // HEART BURST
  // =========================================================

  function createHeartBurst(x, y, count = 20) {
    if (prefersReducedMotion()) return;

    const container = document.createElement("div");

    container.className = "heart-burst-container";
    container.style.left = `${x}px`;
    container.style.top = `${y}px`;

    document.body.appendChild(container);

    for (let i = 0; i < count; i++) {
      const heart = document.createElement("span");

      heart.className = "burst-heart";
      heart.textContent = "♥";

      const angle = Math.random() * Math.PI * 2;
      const distance = 50 + Math.random() * 130;

      heart.style.setProperty(
        "--x",
        `${Math.cos(angle) * distance}px`
      );

      heart.style.setProperty(
        "--y",
        `${Math.sin(angle) * distance}px`
      );

      heart.style.animationDelay =
        `${Math.random() * 0.15}s`;

      container.appendChild(heart);
    }

    setTimeout(() => {
      container.remove();
    }, 1500);
  }

  // =========================================================
  // TOAST
  // =========================================================

  let toastTimer = null;

  function showToast(message) {
    let toast = $("#birthday-toast");

    if (!toast) {
      toast = document.createElement("div");
      toast.id = "birthday-toast";
      toast.className = "birthday-toast";
      document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add("visible");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("visible");
    }, 2200);
  }

  // =========================================================
  // SPARKLES
  // =========================================================

  const sparkleOverlay = $("#sparkle-overlay");

  function createSparkle() {
    if (!sparkleOverlay || prefersReducedMotion()) return;

    const sparkle = document.createElement("span");

    sparkle.className = "sparkle";

    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.top = `${Math.random() * 100}%`;
    sparkle.style.animationDuration =
      `${1.5 + Math.random() * 2.5}s`;

    sparkleOverlay.appendChild(sparkle);

    setTimeout(() => {
      sparkle.remove();
    }, 4500);
  }

  if (sparkleOverlay && !prefersReducedMotion()) {
    setInterval(createSparkle, 550);
  }

  // =========================================================
  // PETALS
  // =========================================================

  const petalLayer = $("#petal-layer");

  function createPetal() {
    if (!petalLayer || prefersReducedMotion()) return;

    const petal = document.createElement("span");

    petal.className = "petal";
    petal.textContent = "🌸";

    petal.style.left =
      `${Math.random() * 100}%`;

    petal.style.fontSize =
      `${12 + Math.random() * 12}px`;

    petal.style.animationDuration =
      `${7 + Math.random() * 7}s`;

    petal.style.animationDelay =
      `${Math.random() * 2}s`;

    petalLayer.appendChild(petal);

    setTimeout(() => {
      petal.remove();
    }, 16000);
  }

  if (petalLayer && !prefersReducedMotion()) {
    setInterval(createPetal, 1200);
  }

  // =========================================================
  // SCROLL REVEAL
  // =========================================================

  const revealElements = $$(
    ".reveal, .section, .stat-card, .reason-card, .gallery-card"
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -50px 0px"
      }
    );

    revealElements.forEach((element) => {
      observer.observe(element);
    });
  } else {
    revealElements.forEach((element) => {
      element.classList.add("visible");
    });
  }

  // =========================================================
  // CARD TILT
  // =========================================================

  function setupTilt(element) {
    if (
      prefersReducedMotion() ||
      window.matchMedia("(hover: none)").matches
    ) {
      return;
    }

    element.addEventListener("mousemove", (event) => {
      const rect = element.getBoundingClientRect();

      const x =
        (event.clientX - rect.left) / rect.width;

      const y =
        (event.clientY - rect.top) / rect.height;

      const rotateX = (0.5 - y) * 10;
      const rotateY = (x - 0.5) * 10;

      element.style.transform =
        `perspective(800px) ` +
        `rotateX(${rotateX}deg) ` +
        `rotateY(${rotateY}deg)`;
    });

    element.addEventListener("mouseleave", () => {
      element.style.transform = "";
    });
  }

  $$("[data-tilt]").forEach(setupTilt);

  // =========================================================
  // MUSIC
  // =========================================================

  const musicToggle = $("#music-toggle");

  let audioContext = null;
  let masterGain = null;
  let musicTimer = null;
  let musicPlaying = false;

  const melody = [
    [261.63, 0.35],
    [293.66, 0.35],
    [329.63, 0.5],
    [392.00, 0.5],
    [329.63, 0.35],
    [293.66, 0.35],
    [261.63, 0.6],

    [261.63, 0.35],
    [329.63, 0.35],
    [392.00, 0.5],
    [440.00, 0.5],
    [392.00, 0.35],
    [329.63, 0.35],
    [293.66, 0.6]
  ];

  function initAudio() {
    if (audioContext) return;

    const AudioContext =
      window.AudioContext ||
      window.webkitAudioContext;

    if (!AudioContext) {
      showToast("Audio is not supported by this browser.");
      return;
    }

    audioContext = new AudioContext();

    masterGain = audioContext.createGain();
    masterGain.gain.value = 0.06;

    masterGain.connect(audioContext.destination);
  }

  function playNote(frequency, duration, startTime) {
    if (!audioContext || !masterGain) return;

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(
      0.35,
      startTime + 0.03
    );

    gain.gain.exponentialRampToValueAtTime(
      0.001,
      startTime + duration
    );

    oscillator.connect(gain);
    gain.connect(masterGain);

    oscillator.start(startTime);
    oscillator.stop(startTime + duration + 0.05);
  }

  function playMelody() {
    if (!musicPlaying || !audioContext) return;

    const now = audioContext.currentTime;

    let cursor = now + 0.05;

    melody.forEach(([frequency, duration]) => {
      playNote(frequency, duration, cursor);
      cursor += duration + 0.04;
    });

    const totalDuration =
      melody.reduce((sum, item) => sum + item[1] + 0.04, 0);

    musicTimer = setTimeout(
      playMelody,
      totalDuration * 1000
    );
  }

  async function startMusic() {
    initAudio();

    if (!audioContext) return;

    if (audioContext.state === "suspended") {
      await audioContext.resume();
    }

    musicPlaying = true;

    if (musicToggle) {
      musicToggle.classList.add("playing");
      musicToggle.setAttribute(
        "aria-label",
        "Pause music"
      );
    }

    clearTimeout(musicTimer);
    playMelody();
  }

  function stopMusic() {
    musicPlaying = false;

    clearTimeout(musicTimer);

    if (musicToggle) {
      musicToggle.classList.remove("playing");
      musicToggle.setAttribute(
        "aria-label",
        "Play music"
      );
    }
  }

  if (musicToggle) {
    musicToggle.addEventListener("click", async () => {
      if (musicPlaying) {
        stopMusic();
      } else {
        await startMusic();
      }
    });
  }

  // =========================================================
  // THREE.JS BACKGROUND
  // =========================================================

  const canvas = $("#heart-field");

  function initThreeBackground() {
    if (!canvas || typeof THREE === "undefined") {
      return;
    }

    if (prefersReducedMotion()) {
      return;
    }

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );

    camera.position.z = 7;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true
    });

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, 2)
    );

    renderer.setSize(
      window.innerWidth,
      window.innerHeight
    );

    const particleCount = 700;

    const geometry = new THREE.BufferGeometry();

    const positions = new Float32Array(
      particleCount * 3
    );

    const sizes = new Float32Array(
      particleCount
    );

    for (let i = 0; i < particleCount; i++) {
      const index = i * 3;

      positions[index] =
        (Math.random() - 0.5) * 18;

      positions[index + 1] =
        (Math.random() - 0.5) * 12;

      positions[index + 2] =
        (Math.random() - 0.5) * 10;

      sizes[i] =
        0.03 + Math.random() * 0.07;
    }

    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(
        positions,
        3
      )
    );

    geometry.setAttribute(
      "size",
      new THREE.BufferAttribute(
        sizes,
        1
      )
    );

    const material = new THREE.PointsMaterial({
      size: 0.055,
      transparent: true,
      opacity: 0.7,
      depthWrite: false
    });

    const particles =
      new THREE.Points(
        geometry,
        material
      );

    scene.add(particles);

    let mouseX = 0;
    let mouseY = 0;

    window.addEventListener(
      "mousemove",
      (event) => {
        mouseX =
          (event.clientX / window.innerWidth - 0.5) *
          2;

        mouseY =
          (event.clientY / window.innerHeight - 0.5) *
          2;
      },
      { passive: true }
    );

    function resize() {
      camera.aspect =
        window.innerWidth / window.innerHeight;

      camera.updateProjectionMatrix();

      renderer.setSize(
        window.innerWidth,
        window.innerHeight
      );

      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, 2)
      );
    }

    window.addEventListener(
      "resize",
      resize,
      { passive: true }
    );

    const clock = new THREE.Clock();

    function animate() {
      requestAnimationFrame(animate);

      const elapsed =
        clock.getElapsedTime();

      particles.rotation.y =
        elapsed * 0.025 + mouseX * 0.05;

      particles.rotation.x =
        Math.sin(elapsed * 0.12) * 0.03 +
        mouseY * 0.025;

      renderer.render(
        scene,
        camera
      );
    }

    animate();
  }

  initThreeBackground();

  // =========================================================
  // TOUCH SWIPE FOR GALLERY
  // =========================================================

  if (carouselStage) {
    let touchStartX = 0;
    let touchStartY = 0;

    carouselStage.addEventListener(
      "touchstart",
      (event) => {
        const touch = event.changedTouches[0];

        touchStartX = touch.clientX;
        touchStartY = touch.clientY;
      },
      { passive: true }
    );

    carouselStage.addEventListener(
      "touchend",
      (event) => {
        const touch = event.changedTouches[0];

        const deltaX =
          touch.clientX - touchStartX;

        const deltaY =
          touch.clientY - touchStartY;

        if (Math.abs(deltaX) < 45) return;
        if (Math.abs(deltaX) < Math.abs(deltaY)) return;

        if (deltaX > 0) {
          moveGallery(-1);
        } else {
          moveGallery(1);
        }
      },
      { passive: true }
    );
  }

  // =========================================================
  // GLOBAL CLICK EFFECT
  // =========================================================

  document.addEventListener("click", (event) => {
    const target = event.target.closest(
      "button, .gallery-card, .reason-card, .stat-card"
    );

    if (!target) return;

    if (prefersReducedMotion()) return;

    const rect = target.getBoundingClientRect();

    createHeartBurst(
      rect.left + rect.width / 2,
      rect.top + rect.height / 2,
      5
    );
  });

  // =========================================================
  // INITIALIZATION
  // =========================================================

  document.documentElement.classList.add(
    "birthday-script-ready"
  );

  window.BirthdayPage = {
    settings,
    openEnvelope: () => setEnvelopeState(true),
    closeEnvelope: () => setEnvelopeState(false),
    showCelebration,
    createConfetti,
    createHeartBurst,
    openLightbox,
    closeLightbox
  };

})();
