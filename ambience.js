(() => {
  const AUDIO_SRC = "audio/bgm.mp3";
  const STORAGE_KEY_TIME = "op_bgm_time";
  const DEFAULT_VOLUME = 0.35;

  const audio = new Audio(AUDIO_SRC);
  audio.loop = true;
  audio.preload = "metadata";
  audio.volume = DEFAULT_VOLUME;

  const savedTime = parseFloat(sessionStorage.getItem(STORAGE_KEY_TIME) || "0");
  if (!Number.isNaN(savedTime) && savedTime > 0) {
    audio.addEventListener(
      "loadedmetadata",
      () => {
        if (savedTime < audio.duration) {
          audio.currentTime = savedTime;
        }
      },
      { once: true }
    );
  }

  async function startMusic() {
    try {
      await audio.play();
    } catch (_) {
      // Wait for user interaction when browser autoplay blocks audio
    }
  }

  startMusic();

  function handleFirstInteraction() {
    if (audio.paused) {
      startMusic();
    }
    window.removeEventListener("pointerdown", handleFirstInteraction);
    window.removeEventListener("keydown", handleFirstInteraction);
  }

  window.addEventListener("pointerdown", handleFirstInteraction, { passive: true });
  window.addEventListener("keydown", handleFirstInteraction, { passive: true });

  window.addEventListener("pagehide", () => {
    if (!Number.isNaN(audio.currentTime)) {
      sessionStorage.setItem(STORAGE_KEY_TIME, String(audio.currentTime));
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && !Number.isNaN(audio.currentTime)) {
      sessionStorage.setItem(STORAGE_KEY_TIME, String(audio.currentTime));
    }
  });
})();
