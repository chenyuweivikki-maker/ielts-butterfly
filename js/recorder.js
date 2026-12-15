// In-browser speaking recorder. Audio never leaves the device; only the
// transcript is used by AI/local feedback. Speech recognition is optional.
import { icon } from "./ui.js";

export function setupRecorder(root, { textarea, onTranscript, onStop, onError, speechNote }) {
  const btn = root.querySelector("[data-rec-btn]");
  const stateEl = root.querySelector("[data-rec-state]");
  const timeEl = root.querySelector("[data-rec-time]");
  const audioEl = root.querySelector("[data-rec-audio]");
  const hintEl = root.querySelector("[data-rec-hint]");
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  let stream = null;
  let mediaRecorder = null;
  let chunks = [];
  let recognition = null;
  let recognitionActive = false;
  let timer = null;
  let startedAt = 0;
  let elapsed = 0;
  let active = false;
  let starting = false;
  let blobUrl = "";
  let baseText = "";
  let recognizedText = "";
  let readOnlyBefore = false;

  const fmt = (sec) => {
    const n = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`;
  };
  const paint = () => {
    if (timeEl) timeEl.textContent = fmt(active ? (Date.now() - startedAt) / 1000 : elapsed);
    if (btn) {
      btn.classList.toggle("recording", active);
      btn.classList.toggle("stopping", false);
      btn.innerHTML = icon(active ? "stop" : "mic");
      btn.setAttribute("aria-label", active ? "停止录音" : "开始录音");
    }
    if (stateEl) stateEl.textContent = active ? "正在录音…" : elapsed ? "录好了，可以回听" : "点一下，开始说";
  };
  const setSpeechNote = (text, warn = false) => {
    if (!speechNote) return;
    speechNote.textContent = text;
    speechNote.classList.toggle("warn", warn);
  };

  const startSpeechRecognition = () => {
    if (!SpeechRecognition) {
      setSpeechNote("当前浏览器不支持自动转写。录音不受影响；可以先用键盘语音输入或手动把回答打进来。", true);
      return;
    }
    try {
      recognition = new SpeechRecognition();
      recognition.lang = "en-GB";
      recognition.continuous = true;
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognition.onresult = (event) => {
        let chunk = "";
        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          if (event.results[i].isFinal) chunk += event.results[i][0].transcript + " ";
        }
        if (chunk.trim()) {
          recognizedText += chunk;
          const merged = `${baseText}${baseText && recognizedText ? " " : ""}${recognizedText}`.trim();
          if (typeof onTranscript === "function") onTranscript(merged);
        }
      };
      recognition.onerror = (event) => {
        recognitionActive = false;
        if (textarea && textarea.readOnly) textarea.readOnly = readOnlyBefore;
        setSpeechNote(`自动转写中断（${event.error || "未知原因"}）。录音还在继续；可以在下面手动补充/输入转写。`, true);
      };
      recognition.onend = () => {
        recognitionActive = false;
        if (textarea && textarea.readOnly) textarea.readOnly = readOnlyBefore;
        if (active) setSpeechNote("自动转写先停了，录音还在继续；可以停止后手动补充文字。", true);
      };
      readOnlyBefore = textarea ? textarea.readOnly : false;
      if (textarea) textarea.readOnly = true;
      recognition.start();
      recognitionActive = true;
      setSpeechNote("正在边录边转写（Chrome/部分 Safari 可用）。转写可能有错，停止后请检查并修改。");
    } catch {
      recognitionActive = false;
      if (textarea && textarea.readOnly) textarea.readOnly = readOnlyBefore;
      setSpeechNote("自动转写不可用。录音不受影响；可以用键盘语音输入或手动输入转写。", true);
    }
  };

  const stopSpeechRecognition = () => {
    if (recognition) {
      try { recognition.stop(); } catch { /* noop */ }
    }
    recognitionActive = false;
    if (textarea && textarea.readOnly) textarea.readOnly = readOnlyBefore;
  };

  const finishRecording = () => {
    active = false;
    if (timer) { clearInterval(timer); timer = null; }
    elapsed = Math.max(0, (Date.now() - startedAt) / 1000);
    stopSpeechRecognition();
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      stream = null;
    }
    paint();
    if (typeof onStop === "function") onStop(elapsed, blobUrl);
  };

  const start = async () => {
    if (active || starting) return;
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      const message = "当前浏览器/页面不支持录音。你仍然可以直接输入或使用键盘语音输入转写。";
      if (typeof onError === "function") onError(message);
      setSpeechNote(message, true);
      return;
    }
    starting = true;
    if (stateEl) stateEl.textContent = "正在准备麦克风…";
    if (hintEl) hintEl.textContent = "第一次使用时，请允许浏览器访问麦克风。";
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (error) {
      starting = false;
      const message = error?.name === "NotAllowedError"
        ? "麦克风权限被拒绝。请在浏览器设置里允许麦克风，或直接在下面输入转写。"
        : "没有找到可用的麦克风。可以直接输入转写。";
      if (typeof onError === "function") onError(message);
      setSpeechNote(message, true);
      return;
    }
    try {
      const candidates = ["audio/mp4", "audio/webm;codecs=opus", "audio/webm", "ogg;codecs=opus"];
      const mime = candidates.find((type) => MediaRecorder.isTypeSupported?.(type)) || "";
      mediaRecorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
    } catch (error) {
      starting = false;
      if (stream) { stream.getTracks().forEach((track) => track.stop()); stream = null; }
      const message = "这个浏览器不能创建录音。你仍然可以直接打字或使用键盘语音输入转写。";
      if (typeof onError === "function") onError(message);
      setSpeechNote(message, true);
      return;
    }
    chunks = [];
    baseText = textarea ? textarea.value.trim() : "";
    recognizedText = "";
    mediaRecorder.ondataavailable = (event) => {
      if (event.data && event.data.size > 0) chunks.push(event.data);
    };
    mediaRecorder.onstop = () => {
      if (blobUrl) URL.revokeObjectURL(blobUrl);
      const blob = new Blob(chunks, { type: mediaRecorder.mimeType || "audio/webm" });
      blobUrl = URL.createObjectURL(blob);
      if (audioEl) {
        audioEl.src = blobUrl;
        audioEl.hidden = false;
      }
    };
    mediaRecorder.start();
    startedAt = Date.now();
    elapsed = 0;
    active = true;
    starting = false;
    if (audioEl) { audioEl.hidden = true; }
    if (hintEl) hintEl.textContent = "录音只在本页回听，不上传；停止后请检查转写。";
    paint();
    timer = setInterval(paint, 250);
    startSpeechRecognition();
  };

  const stop = () => {
    if (!active) return;
    active = false;
    if (timer) { clearInterval(timer); timer = null; }
    elapsed = Math.max(0, (Date.now() - startedAt) / 1000);
    stopSpeechRecognition();
    try { if (mediaRecorder && mediaRecorder.state !== "inactive") mediaRecorder.stop(); } catch { /* noop */ }
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      stream = null;
    }
    paint();
    if (recognizedText.trim()) setSpeechNote("录音结束。转写已放在下面，请检查并修改。录音可回听。");
    else setSpeechNote("录音结束。自动转写没有产生文字；可以手动补充，或用键盘上的语音输入。录音仍可回听。", true);
    if (typeof onStop === "function") onStop(elapsed, blobUrl);
  };

  const handleClick = () => {
    if (active) stop();
    else start();
  };
  btn?.addEventListener("click", handleClick);
  paint();
  return {
    getSeconds: () => (active ? (Date.now() - startedAt) / 1000 : elapsed),
    isActive: () => active,
    stop: () => { if (active) stop(); },
    cleanup: () => {
      if (timer) clearInterval(timer);
      try { if (mediaRecorder && mediaRecorder.state !== "inactive") mediaRecorder.stop(); } catch { /* noop */ }
      if (stream) stream.getTracks().forEach((track) => track.stop());
      if (recognition) { try { recognition.stop(); } catch { /* noop */ } }
      if (blobUrl) URL.revokeObjectURL(blobUrl);
      btn?.removeEventListener("click", handleClick);
    }
  };
}
