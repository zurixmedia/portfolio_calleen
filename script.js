import { projects } from "./data/projects.js";
import { siteContent } from "./data/content.js";

document.documentElement.dataset.projectCount = projects.length;
document.documentElement.dataset.creatorName = siteContent.creatorName;

const cards = [...document.querySelectorAll(".media-card")].filter((card) =>
  card.querySelector("video"),
);
const touchQuery = window.matchMedia("(hover: none), (pointer: coarse)");
let activePreview = null;
let modal = null;

// Hidden video element used for native fullscreen playback (Selected Work section)
let fsVideo = null;

function getVideo(card) {
  return card.querySelector("video");
}

function loadVideo(video) {
  if (!video.getAttribute("src") && video.dataset.source) {
    video.src = video.dataset.source;
  }
  return video;
}

function playWhenReady(video, onFailure) {
  let attempts = 0;
  let failed = false;

  const play = () => {
    if (failed || video.paused === false) return;
    if (video.readyState < 2) {
      if (attempts++ < 5) window.setTimeout(play, 120);
      return;
    }
    video.play().catch((error) => {
      failed = true;
      onFailure(error);
    });
  };

  video.addEventListener("loadeddata", play, { once: true });
  video.addEventListener("canplay", play, { once: true });
  if (video.readyState < 2) video.load();
  play();
}

function stopPreview() {
  if (!activePreview) return;

  const video = getVideo(activePreview);
  const isTouchInteraction =
    touchQuery.matches || activePreview.dataset.pointerType === "touch";
  video.pause();
  video.currentTime = 0;
  if (isTouchInteraction) video.controls = false;
  activePreview.classList.remove("is-previewing");
  activePreview = null;
}

function startPreview(card) {
  if (activePreview && activePreview !== card) stopPreview();

  const video = loadVideo(getVideo(card));
  const isTouchInteraction =
    touchQuery.matches || card.dataset.pointerType === "touch";
  video.muted = true;
  video.playsInline = true;
  if (isTouchInteraction) video.controls = true;
  activePreview = card;
  card.classList.add("is-previewing");
  playWhenReady(video, () => {
    card.classList.remove("is-previewing");
    if (activePreview === card) activePreview = null;
  });
}

function closeModal() {
  if (!modal) return;

  const video = modal.querySelector("video");
  video.pause();
  video.removeAttribute("src");
  video.load();
  modal.remove();
  modal = null;
  document.body.classList.remove("modal-open");
}

function openModal(card) {
  stopPreview();
  closeModal();

  const source = loadVideo(getVideo(card)).src;
  const title = card.querySelector("h3")?.textContent || "Portfolio video";
  modal = document.createElement("div");
  modal.className = "video-modal";
  modal.innerHTML = `
		<div class="video-modal__backdrop" data-modal-close></div>
		<div class="video-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="video-modal-title">
			<button class="video-modal__close" type="button" aria-label="Close video">&times;</button>
			<h2 id="video-modal-title">${title}</h2>
			<video controls playsinline muted preload="metadata"></video>
		</div>
	`;
  const modalVideo = modal.querySelector("video");
  modalVideo.src = source;
  document.body.append(modal);
  document.body.classList.add("modal-open");
  modal.querySelector(".video-modal__close").focus();
  playWhenReady(modalVideo, () => {});

  modal.addEventListener("click", (event) => {
    if (
      event.target === modal ||
      event.target.matches("[data-modal-close], .video-modal__close")
    ) {
      closeModal();
    }
  });
}

// Native fullscreen playback for Selected Work cards
function playFullscreen(card) {
  stopPreview();

  const cardVideo = getVideo(card);
  const source = cardVideo.dataset.source || cardVideo.getAttribute("src");

  // Create a dedicated fullscreen video element once
  if (!fsVideo) {
    fsVideo = document.createElement("video");
    fsVideo.controls = true;
    fsVideo.setAttribute("playsinline", "");
    Object.assign(fsVideo.style, {
      position: "fixed",
      inset: "0",
      width: "100vw",
      height: "100vh",
      background: "#000",
      zIndex: "9999",
      display: "none",
      objectFit: "contain",
    });
    document.body.appendChild(fsVideo);

    // When fullscreen exits, pause and hide
    const onFsChange = () => {
      const fsEl =
        document.fullscreenElement ||
        document.webkitFullscreenElement ||
        document.mozFullScreenElement;
      if (!fsEl) {
        fsVideo.pause();
        fsVideo.style.display = "none";
        fsVideo.removeAttribute("src");
        fsVideo.load();
      }
    };
    document.addEventListener("fullscreenchange", onFsChange);
    document.addEventListener("webkitfullscreenchange", onFsChange);
    document.addEventListener("mozfullscreenchange", onFsChange);
  }

  fsVideo.src = source;
  fsVideo.style.display = "block";

  const requestFS =
    fsVideo.requestFullscreen ||
    fsVideo.webkitRequestFullscreen ||
    fsVideo.mozRequestFullScreen;

  const tryPlay = () => {
    fsVideo.play().catch(() => {});
  };

  if (requestFS) {
    requestFS.call(fsVideo).then(() => {
      tryPlay();
    }).catch(() => {
      // Fallback: play without fullscreen if browser blocked it
      tryPlay();
    });
  } else {
    tryPlay();
  }
}

cards.forEach((card) => {
  const video = getVideo(card);
  video.dataset.source = video.dataset.source || video.getAttribute("src");
  video.removeAttribute("src");
  video.load();

  const isSelectedWork = !!card.closest("#work");

  card.addEventListener("pointerdown", (event) => {
    card.dataset.pointerType = event.pointerType;
  });

  // Hover preview — only for non-selected-work cards on desktop
  if (!isSelectedWork) {
    card.addEventListener("pointerenter", () => {
      if (!touchQuery.matches) startPreview(card);
    });
    card.addEventListener("pointerleave", () => {
      if (!touchQuery.matches && activePreview === card) stopPreview();
    });
  }

  card.addEventListener("click", (event) => {
    if (event.target.closest("button")) {
      event.preventDefault();
    }

    if (isSelectedWork) {
      // Selected Work: always go fullscreen immediately on click
      playFullscreen(card);
      return;
    }

    const isTouchInteraction =
      touchQuery.matches || card.dataset.pointerType === "touch";
    if (isTouchInteraction && activePreview !== card) {
      startPreview(card);
      return;
    }
    openModal(card);
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});
