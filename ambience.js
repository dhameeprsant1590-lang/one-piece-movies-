(() => {
  const AUDIO_SRC = "audio/bgm.mp3";
  const STORAGE_KEY_ENABLED = "op_bgm_enabled";
  const STORAGE_KEY_TIME = "op_bgm_time";
  const DEFAULT_VOLUME = 0.35;

  const audio = new Audio(AUDIO_SRC);
  audio.loop = true;
  audio.preload = "metadata";
  audio.volume = DEFAULT_VOLUME;

  // Restore saved playback position when navigating between index.html and movie.html
  const savedTime = parseFloat(sessionStorage.getItem(STORAGE_KEY_TIME) || "0");
  const wasEnabled = localStorage.getItem(STORAGE_KEY_ENABLED);
  let musicEnabled = wasEnabled === null ? true : wasEnabled === "true";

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

  // Create floating toggle button styled to match your dark + amber theme
  const style = document.createElement("style");
  style.textContent = `
    .bgm-toggle {
      position: fixed;
      bottom: 18px;
      right: 18px;
      z-index: 999;
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      padding: 0.55rem 0.95rem;
      border-radius: 999px;
      border: 1px solid rgba(245, 158, 11, 0.5);
      background: rgba(15, 23, 42, 0.92);
      color: #f8fafc;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      font-size: 0.8rem;
      font-weight: 700;
      letter-spacing: 0.3px;
      cursor: pointer;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.45);
      backdrop-filter: blur(8px);
      transition: transform 0.18s ease, border-color 0.18s ease, color 0.18s ease;
    }

    .bgm-toggle:hover {
      transform: translateY(-2px);
      border-color: #f59e0b;
      color: #f59e0b;
    }

    .bgm-indicator {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #64748b;
      transition: background 0.2s ease, box-shadow 0.2s ease;
    }

    .bgm-toggle.is-playing .bgm-indicator {
      background: #f59e0b;
      box-shadow: 0 0 10px #f59e0b;
    }
  `;
  document.head.appendChild(style);

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "bgm-toggle";
  btn.setAttribute("aria-label", "Toggle background music");
  btn.innerHTML = `<span class="bgm-indicator"></span><span class="bgm-label">Music: Off</span>`;
  document.body.appendChild(btn);

  const labelEl = btn.querySelector(".bgm-label");

  function syncButtonUI(isPlaying) {
    btn.classList.toggle("is-playing", isPlaying);
    labelEl.textContent = isPlaying ? "Music: On" : "Music: Off";
  }

  async function startMusic() {
    try {
      await audio.play();
      syncButtonUI(true);
      return true;
    } catch (_) {
      // Browser autoplay policy requires a user gesture first
      syncButtonUI(false);
      return false;
    }
  }

  function pauseMusic() {
    audio.pause();
    syncButtonUI(false);
  }

  // Try starting automatically if enabled; otherwise wait for first tap/click
  if (musicEnabled) {
    startMusic();
  } else {
    syncButtonUI(false);
  }

  function handleFirstInteraction() {
    if (musicEnabled && audio.paused) {
      startMusic();
    }
    window.removeEventListener("pointerdown", handleFirstInteraction);
    window.removeEventListener("keydown", handleFirstInteraction);
  }

  window.addEventListener("pointerdown", handleFirstInteraction, { passive: true });
  window.addEventListener("keydown", handleFirstInteraction, { passive: true });

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!audio.paused) {
      musicEnabled = false;
      localStorage.setItem(STORAGE_KEY_ENABLED, "false");
      pauseMusic();
    } else {
      musicEnabled = true;
      localStorage.setItem(STORAGE_KEY_ENABLED, "true");
      startMusic();
    }
  });

  // Save current playback timestamp before leaving/reloading the page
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
        
