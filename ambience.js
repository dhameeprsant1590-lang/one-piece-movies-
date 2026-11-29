(function () {
  const AUDIO_SRC = "audio/bgm.mp3"; // Change to your exact audio file path
  const STORAGE_MUTED_KEY = "op_ambience_muted";

  if (window.__opAmbienceInitialized) {
    return;
  }
  window.__opAmbienceInitialized = true;

  let isMuted = localStorage.getItem(STORAGE_MUTED_KEY) === "true";

  const audio = window.__opAmbienceAudio || new Audio(AUDIO_SRC);
  window.__opAmbienceAudio = audio;
  audio.loop = true;
  audio.preload = "auto";
  audio.volume = 0.35;
  audio.muted = isMuted;

  const btn = document.createElement("button");
  btn.type = "button";
  btn.id = "ambienceToggleBtn";
  btn.setAttribute("aria-label", "Toggle background music");
  btn.style.cssText = [
    "position: fixed",
    "right: 16px",
    "bottom: 16px",
    "z-index: 9999",
    "padding: 0.55rem 0.9rem",
    "border-radius: 999px",
    "border: 1px solid rgba(245, 158, 11, 0.55)",
    "background: rgba(15, 23, 42, 0.92)",
    "color: #f8fafc",
    "font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    "font-size: 0.82rem",
    "font-weight: 700",
    "cursor: pointer",
    "box-shadow: 0 8px 20px rgba(0, 0, 0, 0.45)"
  ].join(";");

  function updateButtonLabel() {
    if (isMuted) {
      btn.textContent = "Music: Off";
      btn.style.color = "#94a3b8";
    } else if (audio.paused) {
      btn.textContent = "Tap for Music";
      btn.style.color = "#f59e0b";
    } else {
      btn.textContent = "Music: On";
      btn.style.color = "#f59e0b";
    }
  }

  function tryPlay() {
    if (isMuted) {
      updateButtonLabel();
      return;
    }
    if (!audio.paused) {
      updateButtonLabel();
      return;
    }
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(function () {
          updateButtonLabel();
        })
        .catch(function () {
          updateButtonLabel();
        });
    } else {
      updateButtonLabel();
    }
  }

  btn.addEventListener("click", function (event) {
    event.stopPropagation();
    if (isMuted) {
      isMuted = false;
      audio.muted = false;
      localStorage.setItem(STORAGE_MUTED_KEY, "false");
      tryPlay();
    } else if (audio.paused) {
      tryPlay();
    } else {
      isMuted = true;
      audio.muted = true;
      localStorage.setItem(STORAGE_MUTED_KEY, "true");
      updateButtonLabel();
    }
  });

  function unlockOnFirstInteraction() {
    tryPlay();
    document.removeEventListener("pointerdown", unlockOnFirstInteraction);
    document.removeEventListener("keydown", unlockOnFirstInteraction);
  }

  document.addEventListener("pointerdown", unlockOnFirstInteraction, { passive: true });
  document.addEventListener("keydown", unlockOnFirstInteraction);

  document.body.appendChild(btn);
  updateButtonLabel();
  tryPlay();
})();
