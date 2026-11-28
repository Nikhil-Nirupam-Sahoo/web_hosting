/* ============================================================
   For you — short, animated, and sealed with love

   >>> REPLACE YOUR SAMPLES HERE <<<
   hero:            the big background photo/video
   memory-night / lake / us:  the three polaroids
   final-sunrise:   the background behind the envelope
   image: { src: "assets/photo.jpg", type: "image" }
   video: { src: "assets/clip.mp4", type: "video", poster: "assets/cover.jpg" }
   Direct https:// URLs work too. Set song.src for your own song.
   ============================================================ */

const MEDIA = {
  hero:          { src: "assets/hero.jpg",           type: "image", alt: "" },
  "memory-night": { src: "assets/memory-rooftop.jpg", type: "image", alt: "" },
  "memory-lake":  { src: "assets/memory-morning.jpg", type: "image", alt: "" },
  "memory-us":    { src: "assets/memory-us.jpg",      type: "image", alt: "" },
  "final-sunrise": { src: "assets/final-sunrise.jpg", type: "image", alt: "" },

  // Your real voice note is in place; the video card still shows its sample cover.
  "voice-note":    { src: "assets/voice-note.mp3", type: "audio" },
  "apology-video": { src: "assets/apology-web.mp4", type: "video", poster: "assets/video-poster.jpg" },
  "video-poster":  { src: "assets/video-poster.jpg", type: "image", alt: "" },

  song: { src: "", type: "audio" },
};

const HEART_TONES = ["#ff7aa8", "#ff9e7d", "#ffd98a", "#c9a7ff", "#ffb4cd", "#a77bff"];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ============================================================
   THE LOCK — she types her name to open the page.
   This is a sweet gate, not real security: the answer is visible
   in the source, so don't use it to protect anything sensitive.
   ============================================================ */
const LOCK = {
  name: "Anamika Suryawanshi",      // her full name — the unlock answer
  aliases: ["Anamika"],             // also accepts just her first name
  hint: "psst… it's your name ♥",
  subtitle: "I made this for someone specific. Tell me who you are.",
  remember: true,                   // stay unlocked for this browser tab session
};

/* The letter that lives inside the envelope. Edit this, or click
   "write my own" on the note once the envelope is open. */
const ENVELOPE_LETTER = {
  greeting: "My love,",
  lines: [
    "I'm sorry I was asleep when you needed me. You reached out, and I was nowhere to be found.",
    "You deserved me awake that night. I know that now, and I'll never make you feel alone like that again.",
    "I'm here, wide awake, and I mean every word. Will you let me make it up to you?",
  ],
  signOff: "Always yours,",
  name: "me ♥",
};

/* ------------------------------------------------------------
   The letter inside the envelope — editable in the browser too
   ------------------------------------------------------------ */
const ENVELOPE_LETTER_KEY = "apologyEnvelopeLetterMine";

function applyEnvelopeLetter(data) {
  document.getElementById("envLetterGreeting").textContent = data.greeting || "";
  document.getElementById("envLetterSignOff").textContent = data.signOff || "";
  document.getElementById("envLetterName").textContent = data.name || "";

  const wrap = document.getElementById("envLetterLines");
  wrap.replaceChildren();
  (data.lines || []).forEach((text) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    wrap.appendChild(paragraph);
  });
}

function setupEnvelopeLetter() {
  const note = document.getElementById("envLetterOut");
  const button = document.getElementById("envNoteEditBtn");
  const greeting = document.getElementById("envLetterGreeting");
  const signOff = document.getElementById("envLetterSignOff");
  const name = document.getElementById("envLetterName");
  const wrap = document.getElementById("envLetterLines");
  if (!note || !button || !greeting || !signOff || !name || !wrap) return;

  let saved = null;
  try { saved = JSON.parse(window.localStorage.getItem(ENVELOPE_LETTER_KEY) || "null"); } catch (error) { saved = null; }
  applyEnvelopeLetter(saved || ENVELOPE_LETTER);

  let editing = false;
  button.addEventListener("click", () => {
    editing = !editing;
    note.classList.toggle("is-editing", editing);
    button.textContent = editing ? "✓ save" : "✎ write my own";

    [greeting, ...wrap.querySelectorAll("p"), signOff, name].forEach((field) => {
      field.contentEditable = editing ? "true" : "false";
      field.spellcheck = true;
    });
    if (editing) { greeting.focus(); return; }

    try {
      window.localStorage.setItem(ENVELOPE_LETTER_KEY, JSON.stringify({
        greeting: greeting.textContent.trim(),
        lines: [...wrap.querySelectorAll("p")].map((p) => p.textContent.trim()),
        signOff: signOff.textContent.trim(),
        name: name.textContent.trim(),
      }));
    } catch (error) { /* words still stay for this visit */ }
  });
}

/* ------------------------------------------------------------
   Media slots
   ------------------------------------------------------------ */
function renderMedia() {
  document.querySelectorAll("[data-media]").forEach((slot) => {
    const media = MEDIA[slot.dataset.media];
    if (!media || !media.src) return;

    let el;
    if (media.type === "video") {
      el = document.createElement("video");
      el.src = media.src;
      el.muted = true;
      el.loop = true;
      el.autoplay = true;
      el.playsInline = true;
      el.setAttribute("muted", "");
      el.setAttribute("playsinline", "");
      el.preload = "metadata";
      if (media.poster) el.poster = media.poster;
      el.play().catch(() => {});
    } else {
      el = document.createElement("img");
      el.src = media.src;
      el.alt = media.alt || "";
      el.loading = slot.closest(".hero") ? "eager" : "lazy";
    }
    slot.replaceChildren(el);
  });
}

/* ------------------------------------------------------------
   Twinkling star field
   ------------------------------------------------------------ */
function createStars() {
  const layer = document.getElementById("stars");
  if (!layer) return;
  for (let i = 0; i < 46; i += 1) {
    const star = document.createElement("span");
    const size = 1 + Math.random() * 2.5;
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.animationDelay = `${Math.random() * -4}s`;
    star.style.setProperty("--dur", `${2 + Math.random() * 3.5}s`);
    layer.appendChild(star);
  }
}

/* ------------------------------------------------------------
   Typewriter hero line
   ------------------------------------------------------------ */
function typewriter() {
  const el = document.getElementById("typeText");
  if (!el) return;
  const phrases = [
    "I was asleep when you needed me.",
    "You reached out. I was gone.",
    "I'm awake now. Come back to me?",
  ];

  if (reduceMotion) {
    el.textContent = phrases[0];
    return;
  }

  let phrase = 0;
  let char = 0;
  let deleting = false;

  function tick() {
    const text = phrases[phrase];
    if (!deleting) {
      char += 1;
      el.textContent = text.slice(0, char);
      if (char === text.length) {
        deleting = true;
        window.setTimeout(tick, 1900);
        return;
      }
    } else {
      char -= 1;
      el.textContent = text.slice(0, char);
      if (char === 0) {
        deleting = false;
        phrase = (phrase + 1) % phrases.length;
      }
    }
    window.setTimeout(tick, deleting ? 32 : 82);
  }
  window.setTimeout(tick, 600);
}

/* ------------------------------------------------------------
   Reveal everything as it scrolls in
   ------------------------------------------------------------ */
function setupReveals() {
  const items = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-tilt");
  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -4% 0px" }
  );
  items.forEach((item) => observer.observe(item));

  // Safety net: if the observer misses an item (fast scroll or a browser
  // quirk), show it as soon as it reaches the viewport anyway.
  function revealNearby() {
    items.forEach((item) => {
      if (!item.classList.contains("is-visible") &&
          item.getBoundingClientRect().top < window.innerHeight * 0.98) {
        item.classList.add("is-visible");
        observer.unobserve(item);
      }
    });
  }
  window.addEventListener("scroll", revealNearby, { passive: true });
  window.addEventListener("resize", revealNearby);
  revealNearby();
}

/* ------------------------------------------------------------
   Parallax + back-to-top
   ------------------------------------------------------------ */
function setupScrollEffects() {
  const hero = document.querySelector(".hero-media");
  const topLink = document.querySelector(".top-link");
  let ticking = false;

  function update() {
    const y = window.scrollY;
    if (topLink) topLink.classList.toggle("is-visible", y > 600);
    if (hero && !reduceMotion && y < window.innerHeight * 1.3) {
      hero.style.transform = `translate3d(0, ${Math.min(y * 0.16, 150)}px, 0)`;
    }
    ticking = false;
  }
  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });
  update();
}

/* ------------------------------------------------------------
   Music: your song, or a soft generated chord pad
   ------------------------------------------------------------ */
const musicToggle = document.getElementById("musicToggle");
const musicLabel = musicToggle.querySelector(".music-label");
let audioContext = null;
let masterGain = null;
let chordTimer = null;
let chordIndex = 0;
let songAudio = null;
let musicOn = false;

const CHORDS = [
  [220.0, 261.63, 329.63],
  [196.0, 246.94, 293.66],
  [174.61, 220.0, 261.63],
  [196.0, 233.08, 293.66],
];

function ensureAudio() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return false;
  if (!audioContext) {
    audioContext = new AudioCtx();
    masterGain = audioContext.createGain();
    masterGain.gain.value = 0;
    masterGain.connect(audioContext.destination);
  }
  if (audioContext.state === "suspended") audioContext.resume();
  return true;
}

function playChord() {
  if (!audioContext || !masterGain) return;
  const now = audioContext.currentTime;
  const notes = CHORDS[chordIndex % CHORDS.length];
  chordIndex += 1;
  notes.forEach((frequency, i) => {
    const osc = audioContext.createOscillator();
    const voice = audioContext.createGain();
    osc.type = i === 1 ? "triangle" : "sine";
    osc.frequency.value = frequency;
    osc.detune.value = (i - 1) * 3;
    const peak = i === 1 ? 0.045 : 0.075;
    voice.gain.setValueAtTime(0, now);
    voice.gain.linearRampToValueAtTime(peak, now + 1.8);
    voice.gain.setValueAtTime(peak, now + 3.2);
    voice.gain.linearRampToValueAtTime(0, now + 5.2);
    osc.connect(voice);
    voice.connect(masterGain);
    osc.start(now);
    osc.stop(now + 5.3);
  });
}

function startMusic() {
  musicOn = true;
  musicToggle.classList.add("is-playing");
  musicToggle.setAttribute("aria-pressed", "true");
  musicLabel.textContent = "pause the music";

  if (MEDIA.song && MEDIA.song.src) {
    if (!songAudio) {
      songAudio = new Audio(MEDIA.song.src);
      songAudio.loop = true;
      songAudio.volume = 0.55;
    }
    songAudio.play().catch(() => {});
    return;
  }
  if (!ensureAudio()) {
    musicLabel.textContent = "music unavailable";
    return;
  }
  masterGain.gain.cancelScheduledValues(audioContext.currentTime);
  masterGain.gain.linearRampToValueAtTime(0.9, audioContext.currentTime + 0.8);
  playChord();
  chordTimer = window.setInterval(playChord, 4200);
}

function stopMusic() {
  musicOn = false;
  musicToggle.classList.remove("is-playing");
  musicToggle.setAttribute("aria-pressed", "false");
  musicLabel.textContent = "play something soft";
  if (songAudio) songAudio.pause();
  if (chordTimer) {
    window.clearInterval(chordTimer);
    chordTimer = null;
  }
  if (audioContext && masterGain) {
    masterGain.gain.cancelScheduledValues(audioContext.currentTime);
    masterGain.gain.linearRampToValueAtTime(0, audioContext.currentTime + 0.4);
  }
}

musicToggle.addEventListener("click", () => {
  if (musicOn) stopMusic();
  else startMusic();
});

/* ------------------------------------------------------------
   Paper rustle when the envelope opens
   ------------------------------------------------------------ */
function rustle() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const duration = 0.55;
    const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * duration), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i += 1) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1800;
    filter.Q.value = 0.7;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.1, ctx.currentTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start();
    window.setTimeout(() => ctx.close(), 900);
  } catch (error) {
    /* audio is a bonus — the visuals still work */
  }
}

/* ------------------------------------------------------------
   Confetti hearts
   ------------------------------------------------------------ */
function burstHearts(count) {
  const layer = document.getElementById("heartsLayer");
  const symbols = ["♥", "♡", "✦", "♥"];
  for (let i = 0; i < count; i += 1) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${14 + Math.random() * 26}px`;
    heart.style.animationDelay = `${Math.random() * 0.9}s`;
    heart.style.setProperty("--drift", `${(Math.random() - 0.5) * 260}px`);
    heart.style.setProperty("--spin", `${(Math.random() - 0.5) * 320}deg`);
    heart.style.setProperty("--dur", `${3.6 + Math.random() * 3}s`);
    heart.style.setProperty("--tone", HEART_TONES[Math.floor(Math.random() * HEART_TONES.length)]);
    layer.appendChild(heart);
    window.setTimeout(() => heart.remove(), 8000);
  }
}

/* ------------------------------------------------------------
   Voice note — your file, or the apology read aloud as a sample
   ------------------------------------------------------------ */
const VOICE_SAMPLE_TEXT =
  "Hey love. I'm sorry I was asleep when you needed me. You reached out and I was gone, and I've thought about that message a hundred times since. You deserved me awake. I don't have to be forgiven tonight, but I'm here, awake, and meaning every word.";

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

function setupVoiceNote() {
  const button = document.getElementById("voicePlay");
  const icon = document.getElementById("voicePlayIcon");
  const label = document.getElementById("voicePlayLabel");
  const waveform = document.getElementById("waveform");
  const time = document.getElementById("voiceTime");
  const status = document.getElementById("voiceStatus");
  const audio = document.getElementById("voiceAudio");
  const file = MEDIA["voice-note"] && MEDIA["voice-note"].src;
  if (!button || !icon || !label || !waveform || !time || !status || !audio) return;

  for (let i = 0; i < 30; i += 1) {
    const bar = document.createElement("span");
    bar.style.setProperty("--h", `${22 + Math.random() * 68}%`);
    bar.style.animationDelay = `${Math.random() * -1.2}s`;
    bar.style.animationDuration = `${0.6 + Math.random() * 0.7}s`;
    waveform.appendChild(bar);
  }

  function setPlaying(on) {
    waveform.classList.toggle("is-playing", on);
    icon.textContent = on ? "❚❚" : "▶";
    label.textContent = on ? (file ? "pause voice note" : "stop reading") : "play my voice note";
  }

  if (file) {
    audio.src = file;
    status.textContent = "tap to listen ♥";
    audio.addEventListener("timeupdate", () => {
      time.textContent = formatTime(audio.currentTime);
    });
    audio.addEventListener("ended", () => setPlaying(false));
    button.addEventListener("click", () => {
      if (audio.paused) {
        audio.play().then(() => setPlaying(true)).catch(() => {});
      } else {
        audio.pause();
        setPlaying(false);
      }
    });
    return;
  }

  status.textContent = "reading the apology aloud (sample)";
  let speaking = false;

  button.addEventListener("click", () => {
    if (!("speechSynthesis" in window)) {
      status.textContent = "add your voice note in script.js ♥";
      return;
    }
    if (speaking) {
      window.speechSynthesis.cancel();
      speaking = false;
      setPlaying(false);
      time.textContent = "0:00";
      return;
    }

    const utterance = new SpeechSynthesisUtterance(VOICE_SAMPLE_TEXT);
    utterance.rate = 0.92;
    utterance.pitch = 1.05;
    utterance.volume = 1;
    utterance.onend = () => {
      speaking = false;
      setPlaying(false);
      time.textContent = "0:00";
    };
    utterance.onerror = () => {
      speaking = false;
      setPlaying(false);
    };

    speaking = true;
    setPlaying(true);
    window.speechSynthesis.speak(utterance);

    let seconds = 0;
    const timer = window.setInterval(() => {
      if (!speaking) {
        window.clearInterval(timer);
        return;
      }
      seconds += 1;
      time.textContent = formatTime(seconds);
    }, 1000);
  });
}

/* ------------------------------------------------------------
   Apology video — your clip, or a labelled sample cover
   ------------------------------------------------------------ */
function setupVideo() {
  const frame = document.querySelector(".video-frame");
  const slot = frame.querySelector('[data-media="video-poster"]');
  const video = document.getElementById("apologyVideo");
  const playButton = document.getElementById("videoPlay");
  const hint = document.getElementById("videoHint");
  const config = MEDIA["apology-video"];
  if (!frame || !slot || !video || !playButton || !hint) return;

  if (config && config.src) {
    video.src = config.src;
    if (config.poster) video.poster = config.poster;
    video.hidden = false;
    slot.hidden = true;
    frame.classList.add("has-video");
    playButton.addEventListener("click", () => video.play().catch(() => {}));
    return;
  }

  video.hidden = true;
  playButton.addEventListener("click", () => {
    frame.classList.remove("attention");
    void frame.offsetWidth; // restart the shake animation
    frame.classList.add("attention");
    hint.textContent = "set MEDIA.apology-video.src to your clip ♥";
  });
}

/* ------------------------------------------------------------
   Envelope, dodging "not yet", and the yes ending
   ------------------------------------------------------------ */
function setupFinale() {
  const stage = document.getElementById("envelopeStage");
  const envelopeBtn = document.getElementById("envelopeBtn");
  const hint = document.getElementById("envHint");
  const noBtn = document.getElementById("noBtn");
  const yesBtn = document.getElementById("yesBtn");
  const message = document.getElementById("yesMessage");

  let isOpen = false;
  let forgiven = false;
  let dodges = 0;
  let lastDodge = 0;
  const phrases = ["not yet...", "are you sure?", "please?", "pretty please?", "🥺 please?", "okay... but hurry ♥"];

  const letterOut = document.getElementById("envLetterOut");
  const flap = stage.querySelector(".env-flap");
  const seal = stage.querySelector(".env-seal");
  const back = stage.querySelector(".env-back");
  const front = stage.querySelector(".env-front");

  function openEnvelope() {
    if (isOpen) return;
    isOpen = true;

    // Class handles the choreography; inline styles force the end state too,
    // so the letter is guaranteed to appear even if a browser ignores a rule.
    stage.classList.add("is-open");
    flap.style.transform = "rotateX(-180deg)";
    seal.style.opacity = "0";
    letterOut.style.transform = "translateY(-220px) rotate(-3deg) scale(1.02)";
    letterOut.style.zIndex = "6";
    letterOut.removeAttribute("aria-hidden");
    envelopeBtn.style.pointerEvents = "none";
    window.setTimeout(() => {
      [back, front, flap].forEach((part) => {
        part.style.transition = "opacity 0.5s ease";
        part.style.opacity = "0";
      });
    }, 900);

    hint.textContent = "for you, always ♥";
    burstHearts(24);
    rustle();
  }

  envelopeBtn.addEventListener("click", openEnvelope);
  envelopeBtn.addEventListener("touchstart", openEnvelope, { passive: true });

  function dodge(event) {
    if (!isOpen || forgiven) return;
    const now = Date.now();
    if (now - lastDodge < 130) return;
    lastDodge = now;
    dodges += 1;

    const rect = noBtn.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const pointerX = event && typeof event.clientX === "number" ? event.clientX : rect.left + width / 2;
    const pointerY = event && typeof event.clientY === "number" ? event.clientY : rect.top + height / 2;
    const pad = 16;
    const maxX = Math.max(pad, window.innerWidth - width - pad);
    const maxY = Math.max(pad, window.innerHeight - height - pad);

    // Sample spots and pick the one furthest from the pointer.
    let best = { x: pad, y: pad, distance: -1 };
    for (let i = 0; i < 18; i += 1) {
      const x = pad + Math.random() * (maxX - pad);
      const y = pad + Math.random() * (maxY - pad);
      const distance = Math.hypot(x + width / 2 - pointerX, y + height / 2 - pointerY);
      if (distance > best.distance) best = { x, y, distance };
    }

    // Move it to <body> so fixed coordinates are always viewport coordinates.
    if (!noBtn.classList.contains("is-dodging")) document.body.appendChild(noBtn);
    noBtn.classList.add("is-dodging");
    noBtn.style.left = `${best.x}px`;
    noBtn.style.top = `${best.y}px`;
    noBtn.textContent = phrases[Math.min(dodges, phrases.length - 1)];
  }

  // Cursor approaching, pointer on the button, keyboard focus, and taps all dodge it.
  document.addEventListener("pointermove", (event) => {
    if (!isOpen || forgiven) return;
    const rect = noBtn.getBoundingClientRect();
    if (
      event.clientX > rect.left - 70 && event.clientX < rect.right + 70 &&
      event.clientY > rect.top - 70 && event.clientY < rect.bottom + 70
    ) {
      dodge(event);
    }
  }, { passive: true });

  noBtn.addEventListener("pointerenter", dodge);
  noBtn.addEventListener("focus", dodge);
  noBtn.addEventListener("click", (event) => {
    event.preventDefault();
    dodge(event);
  });
  noBtn.addEventListener("touchstart", dodge, { passive: true });

  yesBtn.addEventListener("click", () => {
    forgiven = true;
    message.classList.add("is-visible");
    noBtn.style.display = "none";
    yesBtn.textContent = "I love you ♥";
    burstHearts(42);
  });
}

/* ------------------------------------------------------------
   Little interactive toys at the end (no letter down here)
   ------------------------------------------------------------ */
function setupPlay() {
  const reasonBtn = document.getElementById("reasonBtn");
  const reasonText = document.getElementById("reasonText");
  const reasonBox = document.getElementById("reasonBox");
  const reasons = [
    "the way you laugh at your own jokes before you finish telling them",
    "how you say my name when you're not even angry",
    "that you still wait up for me, even when you're tired",
    "the way you make an ordinary day feel like something happened",
    "your hand in mine when we say nothing at all",
    "that you're still here, reading this ♥",
  ];
  let index = -1;

  if (reasonBtn && reasonText && reasonBox) {
    reasonBtn.addEventListener("click", () => {
      index = (index + 1) % reasons.length;
      reasonText.textContent = reasons[index];
      reasonBox.classList.remove("pop");
      void reasonBox.offsetWidth;
      reasonBox.classList.add("pop");
      reasonBtn.textContent = index === reasons.length - 1 ? "one more? ♥" : "another reason ♥";
    });
  }

  const slider = document.getElementById("loveSlider");
  const value = document.getElementById("loveValue");
  const heart = document.getElementById("loveHeart");
  const caption = document.getElementById("loveCaption");
  if (slider && value && heart && caption) {
    function updateLove() {
      const n = Number(slider.value);
      value.textContent = `${n}%`;
      slider.style.setProperty("--fill", `${n}%`);
      heart.style.transform = `scale(${(0.75 + n / 130).toFixed(2)})`;
      caption.textContent = n < 34 ? "a lot — but not enough" : n < 75 ? "more than I can say" : "pretty much infinite ♥";
    }
    slider.addEventListener("input", updateLove);
    updateLove();
  }

  const rainBtn = document.getElementById("rainBtn");
  const miniHearts = document.getElementById("miniHearts");
  if (rainBtn && miniHearts) {
    rainBtn.addEventListener("click", () => {
      for (let i = 0; i < 14; i += 1) {
        const heartEl = document.createElement("span");
        heartEl.className = "mini-heart";
        heartEl.textContent = i % 4 === 0 ? "✦" : "♥";
        heartEl.style.left = `${Math.random() * 96}%`;
        heartEl.style.animationDelay = `${Math.random() * 0.4}s`;
        heartEl.style.setProperty("--drift", `${(Math.random() - 0.5) * 140}px`);
        heartEl.style.setProperty("--spin", `${(Math.random() - 0.5) * 180}deg`);
        heartEl.style.setProperty("--dur", `${2.2 + Math.random() * 2}s`);
        miniHearts.appendChild(heartEl);
        window.setTimeout(() => heartEl.remove(), 5000);
      }
    });
  }
}

/* ------------------------------------------------------------
   The lock — she types her name to open the page
   ------------------------------------------------------------ */
const LOCK_KEY = "apologyUnlocked";

function normaliseName(value) {
  return String(value || "").trim().replace(/\s+/g, " ").toLocaleLowerCase();
}

function unlock(silent) {
  const screen = document.getElementById("lockScreen");
  const card = document.getElementById("lockCard");
  if (!silent) {
    const title = document.getElementById("lockTitle");
    const sub = document.getElementById("lockSub");
    if (title) title.textContent = "Hi, you ♥";
    if (sub) sub.textContent = "I knew it was you. This is all for you.";
  }
  if (card) card.classList.add("is-unlocking");
  if (screen) screen.classList.add("is-unlocked");
  document.body.classList.remove("is-locked");
  ["main", "footer"].forEach((selector) => {
    const el = document.querySelector(selector);
    if (!el) return;
    el.removeAttribute("inert");
    el.removeAttribute("aria-hidden");
  });
  if (!silent && LOCK.remember) {
    try { window.sessionStorage.setItem(LOCK_KEY, "1"); } catch (error) { /* private mode */ }
  }
}

function setupLock() {
  const screen = document.getElementById("lockScreen");
  const card = document.getElementById("lockCard");
  const form = document.getElementById("lockForm");
  const input = document.getElementById("lockInput");
  const error = document.getElementById("lockError");
  const hint = document.getElementById("lockHint");
  const sub = document.getElementById("lockSub");
  if (!screen || !card || !form || !input || !error) { unlock(true); return; }

  if (hint) hint.textContent = LOCK.hint;
  if (sub) sub.textContent = LOCK.subtitle;

  // Keep the page behind the lock out of the tab order and screen readers.
  ["main", "footer"].forEach((selector) => {
    const el = document.querySelector(selector);
    if (el) { el.setAttribute("inert", ""); el.setAttribute("aria-hidden", "true"); }
  });

  let alreadyUnlocked = false;
  try { alreadyUnlocked = window.sessionStorage.getItem(LOCK_KEY) === "1"; } catch (error) { /* ignore */ }
  if (alreadyUnlocked) { unlock(true); return; }

  const accepted = [LOCK.name].concat(LOCK.aliases || []).filter(Boolean).map(normaliseName);
  let wrong = 0;
  let finished = false;

  function tryUnlock() {
    if (finished) return;
    const answer = normaliseName(input.value);
    if (!answer) return;

    if (accepted.indexOf(answer) !== -1) {
      finished = true;
      unlock();
      window.setTimeout(() => { if (screen.parentNode) screen.remove(); }, 900);
      return;
    }

    wrong += 1;
    error.textContent = wrong >= 2 ? "mmm… not quite. check the little hint ♥" : "that's not her… try again ♥";
    error.classList.add("is-visible");
    card.classList.remove("is-wrong");
    void card.offsetWidth; // restart the shake
    card.classList.add("is-wrong");
    input.value = "";
    input.focus();
  }

  form.addEventListener("submit", (event) => {
    if (event && typeof event.preventDefault === "function") event.preventDefault();
    tryUnlock();
  });

  input.addEventListener("input", () => {
    error.classList.remove("is-visible");
    card.classList.remove("is-wrong");
  });

  input.focus();
}

/* ------------------------------------------------------------ */
function safely(name, fn, onError) {
  try {
    fn();
  } catch (error) {
    console.error(`Could not set up ${name}:`, error);
    if (onError) onError();
  }
}

// The lock goes first; if it ever breaks, fail open rather than trap her outside.
safely("lock", setupLock, () => unlock(true));
// Wire the finale next: nothing else can prevent the envelope from opening.
safely("finale", setupFinale);
safely("media", renderMedia);
safely("envelope letter", setupEnvelopeLetter);
safely("stars", createStars);
safely("typewriter", typewriter);
safely("reveals", setupReveals);
safely("scroll effects", setupScrollEffects);
safely("voice note", setupVoiceNote);
safely("video", setupVideo);
safely("play", setupPlay);
