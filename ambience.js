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
    if (Number.isFinite(audio.currentTime) && audio.currentTime >= 0) {
      sessionStorage.setItem(STORAGE_KEY_TIME, String(audio.currentTime));
    }
  }

  async function startMusic() {
    applySavedTime();
    try {
      await audio.play();
      saveTimestamp();
    } catch (_) {
      // Browser may wait for a tap if autoplay is blocked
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

  // Resume when returning via mobile Back button (including bfcache restores)
  window.addEventListener("pageshow", (event) => {
    const latestSaved = parseFloat(sessionStorage.getItem(STORAGE_KEY_TIME) || "0");
    if (Number.isFinite(latestSaved) && latestSaved > 0 && Number.isFinite(audio.duration) && audio.duration > 0) {
      const targetTime = latestSaved % audio.duration;
      if (Math.abs(audio.currentTime - targetTime) > 1.5) {
        try {
          audio.currentTime = targetTime;
        } catch (_) {}
      }
    }
    if (event.persisted || audio.paused) {
      startMusic();
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      saveTimestamp();
    } else if (audio.paused) {
      startMusic();
    }
  });

  let lastSavedAt = 0;
  audio.addEventListener("timeupdate", () => {
    const now = Date.now();
    if (now - lastSavedAt >= 1000) {
      lastSavedAt = now;
      saveTimestamp();
    }
  });

  document.addEventListener(
    "click",
    (e) => {
      if (e.target.closest("a")) {
        saveTimestamp();
      }
    },
    true
  );

  window.addEventListener("pagehide", saveTimestamp);
})();
