// Small progressive enhancements. The page is complete without any of this:
// banners are static images, videos are extras.

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

/** Banner videos: play on hover with a mouse, while on screen on touch. */
function bannerVideos() {
  const videos = document.querySelectorAll<HTMLVideoElement>("video[data-banner-video]");
  if (reducedMotion || videos.length === 0) return;

  // When a video stops, it rewinds straight away and fades out to the cover
  // image underneath, so every play starts from the top. The clips begin on
  // the cover frame, so the rewound video and the cover look the same and
  // neither the fade out nor the next fade in shows a jump.
  const play = (video: HTMLVideoElement) => {
    if (!video.src) video.src = video.dataset.src!;
    video.play().catch(() => {});
  };
  const stop = (video: HTMLVideoElement) => {
    video.pause();
    video.currentTime = 0;
    delete video.dataset.playing;
  };

  for (const video of videos) {
    video.addEventListener("playing", () => {
      video.dataset.playing = "";
    });
  }

  const autoplay = [...videos].filter(
    (v) => v.dataset.bannerVideo === "auto" || !finePointer,
  );
  const onHover = [...videos].filter((v) => !autoplay.includes(v));

  for (const video of onHover) {
    const trigger = video.closest("a, [data-video-trigger]") ?? video;
    trigger.addEventListener("pointerenter", () => play(video));
    trigger.addEventListener("pointerleave", () => stop(video));
    trigger.addEventListener("focusin", () => play(video));
    trigger.addEventListener("focusout", () => stop(video));
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting) play(video);
        else stop(video);
      }
    },
    { threshold: 0.4 },
  );
  for (const video of autoplay) observer.observe(video);
}

/** A slight 3D tilt and a light glare that follow the cursor. */
function tilt() {
  if (reducedMotion || !finePointer) return;
  const MAX = 4; // degrees

  for (const el of document.querySelectorAll<HTMLElement>("[data-tilt]")) {
    const trigger = el.closest("a") ?? el;
    trigger.addEventListener("pointermove", (event) => {
      const e = event as PointerEvent;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      el.dataset.tilting = "";
      el.style.setProperty("--ry", `${(x - 0.5) * 2 * MAX}deg`);
      el.style.setProperty("--rx", `${(0.5 - y) * 2 * MAX}deg`);
      el.style.setProperty("--gx", `${x * 100}%`);
      el.style.setProperty("--gy", `${y * 100}%`);
    });
    trigger.addEventListener("pointerleave", () => {
      delete el.dataset.tilting;
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    });
  }
}

bannerVideos();
tilt();
