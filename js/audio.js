// Custom audio player for listening drills. Keeps the native element hidden for
// iOS compatibility while showing our own round controls.
import { icon, toast } from "./ui.js";

export function formatClock(seconds) {
  const n = Math.max(0, Math.floor(Number(seconds) || 0));
  const m = Math.floor(n / 60);
  const s = n % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function setupAudioPlayer(root) {
  const box = root.querySelector("[data-audio]");
  if (!box) return () => {};
  const audio = box.querySelector("audio");
  const playBtn = box.querySelector("[data-play]");
  const track = box.querySelector("[data-track]");
  const fill = box.querySelector("[data-fill]");
  const current = box.querySelector("[data-current]");
  const duration = box.querySelector("[data-duration]");
  const speedBtn = box.querySelector("[data-speed]");
  if (!audio) return () => {};
  const speeds = [1, 1.25, 0.8];
  let speedIndex = 0;

  const setIcon = (playing) => {
    if (playBtn) playBtn.innerHTML = icon(playing ? "pause" : "play");
    if (playBtn) playBtn.setAttribute("aria-label", playing ? "暂停" : "播放");
  };
  const paint = () => {
    const d = Number.isFinite(audio.duration) ? audio.duration : 0;
    const t = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
    if (fill) fill.style.width = d ? `${Math.min(100, (t / d) * 100)}%` : "0%";
    if (current) current.textContent = formatClock(t);
    if (duration) duration.textContent = d ? formatClock(d) : "--:--";
  };
  const onLoaded = () => paint();
  const onTime = () => paint();
  const onEnd = () => setIcon(false);
  const onError = () => {
    if (box && !box.querySelector(".audio-missing")) {
      const note = document.createElement("div");
      note.className = "audio-missing";
      note.style.marginTop = "8px";
      note.textContent = "音频加载失败。请检查 assets/audio 文件，或重试。";
      box.appendChild(note);
    }
    setIcon(false);
  };
  audio.addEventListener("loadedmetadata", onLoaded);
  audio.addEventListener("timeupdate", onTime);
  audio.addEventListener("ended", onEnd);
  audio.addEventListener("error", onError);
  playBtn?.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        await audio.play();
        setIcon(true);
      } catch {
        setIcon(false);
        toast("浏览器暂时不能播放音频，再点一次试试。");
      }
    } else {
      audio.pause();
      setIcon(false);
    }
  });
  track?.addEventListener("click", (event) => {
    const rect = track.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    if (Number.isFinite(audio.duration)) {
      audio.currentTime = ratio * audio.duration;
      paint();
    }
  });
  speedBtn?.addEventListener("click", () => {
    speedIndex = (speedIndex + 1) % speeds.length;
    audio.playbackRate = speeds[speedIndex];
    speedBtn.textContent = `${speeds[speedIndex]}×`;
  });
  paint();
  return () => {
    audio.pause();
    audio.removeEventListener("loadedmetadata", onLoaded);
    audio.removeEventListener("timeupdate", onTime);
    audio.removeEventListener("ended", onEnd);
    audio.removeEventListener("error", onError);
  };
}

export function audioPlayerHTML(src, label = "听力录音") {
  return `
    <div class="audio-player" data-audio>
      <button class="play-btn" type="button" data-play aria-label="播放">${icon("play")}</button>
      <div class="audio-main">
        <div class="audio-track" data-track role="slider" aria-label="播放进度" tabindex="0"><i data-fill></i></div>
        <div class="audio-meta">
          <span><span data-current>00:00</span> / <span data-duration>--:--</span></span>
          <span>${label} <button class="speed-btn" type="button" data-speed>1×</button></span>
        </div>
      </div>
      <audio src="${src}" preload="metadata" hidden></audio>
    </div>`;
}
