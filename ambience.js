(() => {
  const AUDIO_SRC = "audio/bgm.mp3";
  const STORAGE_KEY_TIME = "op_bgm_time";
  const DEFAULT_VOLUME = 0.35;

  const audio = new Audio(AUDIO_SRC);
  audio.loop = true;
  audio.preload = "auto";
  audio.volume = DEFAULT_VOLUME;

  const rawSaved = parseFloat(sessionStorage.getItem(STORAGE_KEY_TIME) || "0");
  const savedTime = Number.isFinite(rawSaved) && rawSaved > 0 ? rawSaved : 0;
  let hasSeeked = false;

  function applySavedTime() {
    if (hasSeeked || savedTime <= 0) return;
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      audio.currentTime = savedTime % audio.duration;
      hasSeeked = true;
    } else {
      try {
        audio.currentTime = savedTime;
        hasSeeked = true;
      } catch (_) {}
    }
  }

  audio.addEventListener("loadedmetadata", applySavedTime, { once: true });
  audio.addEventListener("canplay", applySavedTime, { once: true });

  function saveTimestamp() {
    if (!audio.paused && Number.isFinite(audio.currentTime) && audio.currentTime >= 0) {
      sessionStorage.setItem(STORAGE_KEY_TIME, String(audio.currentTime));
    }
  }

  async function startMusic() {
    applySavedTime();
    try {
      await audio.play();
      saveTimestamp();
    } catch (_) {
      // Blocked until user interacts with the page
    }
  }

  startMusic();

  function unlockAudio() {
    if (audio.paused) {
      startMusic();
    }
  }

  ["pointerdown", "touchstart", "click", "keydown"].forEach((evt) => {
    window.addEventListener(evt, unlockAudio, { passive: true });
  });

  // Save timestamp every ~1s while playing so switching movies keeps position
  let lastSavedAt = 0;
  audio.addEventListener("timeupdate", () => {
    const now = Date.now();
    if (now - lastSavedAt >= 1000) {
      lastSavedAt = now;
      saveTimestamp();
    }
  });

  // Save right when clicking any link (like movie cards or Prev/Next buttons)
  document.addEventListener(
    "click",
    (e) => {
      const link = e.target.closest("a");
      if (link) {
        saveTimestamp();
      }
    },
    true
  );

  window.addEventListener("pagehide", saveTimestamp);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) saveTimestamp();
  });
})();
