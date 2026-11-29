(function () {
  const AUDIO_SRC = "audio/bgm.mp3";

  // Prevent duplicate initialization
  if (window.__opAmbienceInitialized) {
    return;
  }

  window.__opAmbienceInitialized = true;

  // Reuse audio if available
  const audio = window.__opAmbienceAudio || new Audio(AUDIO_SRC);

  window.__opAmbienceAudio = audio;

  audio.loop = true;
  audio.preload = "auto";
  audio.volume = 0.35;

  // Automatically start music
  function startMusic() {
    if (!audio.paused) return;

    audio.play().catch(function () {
      // Browser autoplay restrictions
      // Retry after the user's first interaction
    });
  }

  // Start on page load
  startMusic();

  // Retry if browser blocks autoplay
  function firstInteraction() {
    startMusic();

    document.removeEventListener("click", firstInteraction);
    document.removeEventListener("touchstart", firstInteraction);
    document.removeEventListener("keydown", firstInteraction);
  }

  document.addEventListener("click", firstInteraction);
  document.addEventListener("touchstart", firstInteraction, { passive: true });
  document.addEventListener("keydown", firstInteraction);

  // Resume when page is restored using browser Back
  window.addEventListener("pageshow", function () {
    startMusic();
  });

  // Stop when the user leaves the site/page
  window.addEventListener("pagehide", function () {
    audio.pause();
  });

})();
