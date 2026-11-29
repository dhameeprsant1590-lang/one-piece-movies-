<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Movie Details — One Piece Collection</title>

  <style>
    :root {
      --bg: #0f172a;
      --card-bg: rgba(30, 41, 59, 0.88);
      --text-main: #f8fafc;
      --text-muted: #cbd5e1;
      --accent: #f59e0b;
      --border: #334155;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background-color: var(--bg);
      color: var(--text-main);
      padding: 2rem 1.25rem 4.5rem;
      line-height: 1.6;
      position: relative;
      min-height: 100vh;
    }

    /* Background Animation Video (Zero Blur) */
    .bg-video-wrap {
      position: fixed;
      inset: 0;
      z-index: -2;
      overflow: hidden;
      pointer-events: none;
      background: var(--bg);
      filter: none;
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
    }

    .bg-video {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
      filter: none;
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
      transform: scale(1.02);
    }

    .bg-video-scrim {
      position: fixed;
      inset: 0;
      z-index: -1;
      pointer-events: none;
      filter: none;
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
      background: linear-gradient(
        180deg,
        rgba(15, 23, 42, 0.72) 0%,
        rgba(15, 23, 42, 0.82) 55%,
        rgba(15, 23, 42, 0.90) 100%
      );
    }

    .container {
      position: relative;
      z-index: 1;
      max-width: 900px;
      margin: 0 auto;
    }

    .top-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      text-decoration: none;
      background: var(--card-bg);
      color: var(--text-main);
      border: 1px solid var(--border);
      padding: 0.55rem 1rem;
      border-radius: 8px;
      font-size: 0.88rem;
      font-weight: 600;
      filter: none;
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
      transition: transform 0.15s ease, border-color 0.15s ease, color 0.15s ease;
    }

    .btn:hover {
      transform: translateY(-2px);
      border-color: var(--accent);
      color: var(--accent);
    }

    .btn.disabled {
      opacity: 0.4;
      pointer-events: none;
    }

    .detail-card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 16px 32px rgba(0, 0, 0, 0.45);
      filter: none;
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
    }

    .hero-banner {
      position: relative;
      height: 290px;
      width: 100%;
      display: flex;
      align-items: flex-end;
      overflow: hidden;
      background: linear-gradient(135deg, #1d4ed8, #0f172a);
    }

    .b-gold { background: linear-gradient(135deg, #b45309, #f59e0b); }
    .b-red { background: linear-gradient(135deg, #991b1b, #ef4444); }
    .b-purple { background: linear-gradient(135deg, #581c87, #9333ea); }
    .b-teal { background: linear-gradient(135deg, #115e59, #14b8a6); }
    .b-ocean { background: linear-gradient(135deg, #1e3a8a, #3b82f6); }
    .b-dark { background: linear-gradient(135deg, #1f2937, #4b5563); }

    .hero-banner img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center 20%;
      z-index: 1;
      filter: none;
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
    }

    .hero-banner::after {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(
        to top,
        rgba(15, 23, 42, 0.95) 8%,
        rgba(15, 23, 42, 0.35) 60%,
        transparent 100%
      );
      z-index: 2;
      pointer-events: none;
    }

    .hero-content {
      position: relative;
      z-index: 3;
      padding: 1.5rem;
      width: 100%;
    }

    .hero-num {
      font-size: 0.8rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      color: var(--accent);
      display: block;
      margin-bottom: 0.25rem;
    }

    .hero-content h1 {
      font-size: 1.8rem;
      color: #ffffff;
      line-height: 1.2;
    }

    .detail-body {
      padding: 1.65rem;
    }

    .meta-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 0.9rem;
      margin-bottom: 1.5rem;
    }

    .meta-box {
      background: rgba(15, 23, 42, 0.9);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 0.8rem 1rem;
    }

    .meta-label {
      font-size: 0.72rem;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: var(--text-muted);
      display: block;
      margin-bottom: 0.2rem;
    }

    .meta-value {
      font-size: 0.95rem;
      font-weight: 700;
      color: var(--accent);
    }

    .section-title {
      font-size: 1.05rem;
      color: var(--text-main);
      margin-bottom: 0.45rem;
    }

    .synopsis {
      color: var(--text-main);
      font-size: 0.98rem;
    }

    .nav-footer {
      display: flex;
      justify-content: space-between;
      margin-top: 1.5rem;
      gap: 1rem;
    }

    .not-found {
      text-align: center;
      padding: 2.5rem 1.5rem;
    }

    .not-found h2 {
      color: var(--accent);
      margin-bottom: 0.75rem;
    }

    @media (max-width: 600px) {
      body {
        padding: 1.25rem 1rem 4.5rem;
      }

      .hero-banner {
        height: 210px;
      }

      .hero-content h1 {
        font-size: 1.35rem;
      }

      .detail-body {
        padding: 1.25rem;
      }

      .detail-card,
      .btn {
        background: rgba(30, 41, 59, 0.94);
      }
    }
  </style>
</head>
<body>

  <!-- Background Animation Video -->
  <div class="bg-video-wrap" aria-hidden="true">
    <video class="bg-video" autoplay loop muted playsinline preload="metadata">
      <source src="videos/bg-anim.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="bg-video-scrim" aria-hidden="true"></div>

  <div class="container">
    <div class="top-bar">
      <a href="index.html" class="btn">&larr; Back to All Movies</a>
    </div>

    <article class="detail-card" id="movieDetail"></article>

    <div class="nav-footer" id="prevNextBar"></div>
  </div>

  <script src="movies.js"></script>
  <script>
    (function () {
      const params = new URLSearchParams(window.location.search);
      const movieId = Number(params.get("id"));
      const list = typeof MOVIES !== "undefined" && Array.isArray(MOVIES) ? MOVIES : [];
      const movieIndex = list.findIndex(function (m) { return m.id === movieId; });
      const detailEl = document.getElementById("movieDetail");
      const navBarEl = document.getElementById("prevNextBar");

      if (!list.length) {
        document.title = "Data Error — One Piece Movies";
        detailEl.innerHTML =
          '<div class="not-found">' +
            "<h2>Could Not Load Movies Data</h2>" +
            '<p style="color: var(--text-muted); margin-bottom: 1.25rem;">Check <code>movies.js</code> in the same folder.</p>' +
            '<a href="index.html" class="btn">Return to Collection</a>' +
          "</div>";
        return;
      }

      if (movieIndex === -1) {
        document.title = "Movie Not Found — One Piece Movies";
        detailEl.innerHTML =
          '<div class="not-found">' +
            "<h2>Movie Not Found</h2>" +
            '<p style="color: var(--text-muted); margin-bottom: 1.25rem;">Select a movie from the main collection.</p>' +
            '<a href="index.html" class="btn">Return to Collection</a>' +
          "</div>";
        return;
      }

      const movie = list[movieIndex];
      document.title = movie.title + " (" + movie.year + ") — One Piece Movies";

      detailEl.innerHTML =
        '<div class="hero-banner ' + movie.bannerClass + '">' +
          '<img src="' + movie.image + '" alt="' + movie.title + '" id="heroPosterImg">' +
          '<div class="hero-content">' +
            '<span class="hero-num">' + movie.num + " &bull; " + movie.year + "</span>" +
            "<h1>" + movie.title + "</h1>" +
          "</div>" +
        "</div>" +
        '<div class="detail-body">' +
          '<div class="meta-grid">' +
            '<div class="meta-box"><span class="meta-label">Release Year</span><span class="meta-value">' + movie.year + "</span></div>" +
            '<div class="meta-box"><span class="meta-label">Era / Saga</span><span class="meta-value">' + movie.saga + "</span></div>" +
            '<div class="meta-box"><span class="meta-label">Banner Title</span><span class="meta-value">' + movie.bannerTitle + "</span></div>" +
          "</div>" +
          '<h2 class="section-title">Overview</h2>' +
          '<p class="synopsis">' + movie.summary + "</p>" +
        "</div>";

      const heroImg = document.getElementById("heroPosterImg");
      if (heroImg) {
        heroImg.addEventListener("error", function () {
          heroImg.style.display = "none";
        });
      }

      const prevMovie = movieIndex > 0 ? list[movieIndex - 1] : null;
      const nextMovie = movieIndex < list.length - 1 ? list[movieIndex + 1] : null;

      navBarEl.innerHTML =
        '<a href="' + (prevMovie ? "movie.html?id=" + prevMovie.id : "#") + '" class="btn ' + (prevMovie ? "" : "disabled") + '">' +
          "&larr; " + (prevMovie ? prevMovie.num + ": " + prevMovie.bannerTitle : "Previous") +
        "</a>" +
        '<a href="' + (nextMovie ? "movie.html?id=" + nextMovie.id : "#") + '" class="btn ' + (nextMovie ? "" : "disabled") + '">' +
          (nextMovie ? nextMovie.num + ": " + nextMovie.bannerTitle : "Next") + " &rarr;" +
        "</a>";
    })();
  </script>
  <script src="ambience.js" defer></script>
</body>
</html>
  
