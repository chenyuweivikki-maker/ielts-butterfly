// Task screens: articles, listening, reading, writing, speaking, vocabulary,
// paper practice and mock-test score sheets.
import { getTask, getDay, TASKS } from "./plan.js";
import { CONTENT } from "./content/index.js";
import {
  getSubmission, saveSubmission, completeTask, isTaskDone, getState, tasksDoneForDay, syncFocusSkillOrder,
  getWordProgress, recordWordReview
} from "./store.js";
import {
  TYPE_META, BADGES, wordCount, isAnswerCorrect, correctAnswerText, escapeHTML,
  listeningBand, readingBand, overallBand, EXAM_GOAL_OVERALL, formatDateLong, formatShortDate, diffDays, todayISO, addDays
} from "./core.js";
import {
  icon, toast, openSheet, feedbackHTML, playChime
} from "./ui.js";
import { renderChart } from "./charts.js";
import { audioPlayerHTML, setupAudioPlayer } from "./audio.js";
import { setupRecorder } from "./recorder.js";
import { evaluateWriting, evaluateSpeaking, getAIStatus } from "./ai.js";
import { STRATEGIES, strategyForTask, strategyGroupOf } from "./content/strategies.js";
import { buildWordDeck, loadFullBank, WORD_BANK_SIZES } from "./words.js";

const esc = escapeHTML;
let cleanups = [];
let renderNonce = 0;

function addCleanup(fn) {
  if (typeof fn === "function") cleanups.push(fn);
}

export function cleanupTask() {
  for (const fn of cleanups) {
    try { fn(); } catch { /* noop */ }
  }
  cleanups = [];
}

export function leaveTask(root) {
  cleanupTask();
  renderNonce += 1;
  if (root?.dataset) delete root.dataset.taskId;
}

function pad2(n) { return String(n).padStart(2, "0"); }
function clock(seconds) {
  const n = Math.max(0, Math.floor(seconds));
  return `${pad2(Math.floor(n / 60))}:${pad2(n % 60)}`;
}
function debounce(fn, ms = 700) {
  let timer = null;
  return (...args) => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}
function labelForType(type) { return TYPE_META[type]?.label || "学习"; }
function toneForType(type) { return TYPE_META[type]?.tone || "blue"; }
function iconForType(type) { return TYPE_META[type]?.icon || "book"; }

function typePill(task) {
  return `<span class="type-pill">${icon(iconForType(task.type))}${esc(labelForType(task.type))}</span>`;
}

function diagnosticTasks() { return TASKS.filter((item) => item.diagnostic); }
function diagnosticsPending() { return diagnosticTasks().some((item) => !isTaskDone(item.id)); }

function topbar(task, done) {
  const backToPlacement = (task.diagnostic || task.type === "booking") && diagnosticsPending();
  const backHref = backToPlacement ? "#/placement" : "#/home";
  const backLabel = backToPlacement ? "返回定位测" : "返回今日";
  return `
    <div class="task-top">
      <a class="icon-btn" href="${backHref}" aria-label="${backLabel}">${icon("back")}</a>
      <div class="tt-main">
        <div class="tt-kicker">DAY ${task.day} · ${esc(labelForType(task.type))}</div>
        <div class="tt-title">${esc(task.title)}</div>
      </div>
      ${done ? `<span class="chip small">${icon("check")}已完成</span>` : ""}
    </div>`;
}

function doneBanner() {
  return `<div class="info-note" style="display:flex;gap:8px;align-items:flex-start;margin-bottom:12px">${icon("check")}<span>已计入 90 天计划，金币已到账。你随时可以回来复习。</span></div>`;
}

function heading(task, metaRows = "") {
  return `
    <div class="task-heading">
      <div class="article-meta">${typePill(task)}<span class="pill">${icon("clock")}${task.minutes} 分钟</span><span class="pill">${icon("coin")}+${task.coins}</span>${task.optional ? `<span class="pill">可选</span>` : ""}</div>
      <h1>${esc(task.title)}</h1>
      ${metaRows}
    </div>`;
}

function finishButton(task, label = "完成本项") {
  return `
    <div class="task-sticky-action" data-finish-slot>
      <div class="task-actions">
        <button class="btn btn-primary btn-block" type="button" data-finish-task>${icon("check")} ${esc(label)} <span style="font-size:12px;opacity:.86">+${task.coins} 金币</span></button>
      </div>
    </div>`;
}

function hiddenFinishSlot(task) {
  return `
    <div class="task-sticky-action" data-finish-slot hidden>
      <div class="task-actions">
        <button class="btn btn-primary btn-block" type="button" data-finish-task>${icon("check")} 完成本项 <span style="font-size:12px;opacity:.86">+${task.coins} 金币</span></button>
      </div>
    </div>`;
}

function bindFinish(root, task) {
  root.querySelectorAll("[data-finish-task]").forEach((button) => {
    button.addEventListener("click", () => finishTask(root, task.id));
  });
}

function nextIncomplete(task) {
  const day = getDay(task.day);
  return day?.tasks.find((item) => !isTaskDone(item.id) && item.id !== task.id) || null;
}

function finishTask(root, taskId) {
  const task = getTask(taskId);
  const result = completeTask(taskId);
  syncFocusSkillOrder();
  if (!root.isConnected) return;
  if (getState().settings.sound) playChime(result.checkin?.gifts?.length ? "gift" : "success");
  renderTask(root, taskId);
  if (result.checkin) {
    showCelebration(result, task);
  } else {
    showSuccess(task, result);
  }
}

function postStrategyHTML(task, compact = false) {
  const tip = strategyForTask(task);
  if (!tip) return "";
  const group = strategyGroupOf(tip);
  return `
    <div class="post-strategy ${compact ? "compact" : ""}">
      <div class="kicker">AFTER THIS TASK · ${esc(group?.label || "做题技巧")}${tip.fieldNote ? " · 小红书经验" : ""}</div>
      <strong>${esc(tip.title)}</strong>
      <p>${esc(tip.body)}</p>
      <a class="text-link" href="#/strategies">看全部 ${STRATEGIES.length} 条做题攻略 ${icon("right")}</a>
    </div>`;
}

function showSuccess(task, result) {
  const pendingDiagnostics = diagnosticTasks().filter((item) => !isTaskDone(item.id));
  const next = task.diagnostic ? pendingDiagnostics[0] || null : nextIncomplete(task);
  const badgeNames = (result.newBadges || []).map((id) => BADGES.find((b) => b.id === id)).filter(Boolean);
  const lastDiagnostic = Boolean(task.diagnostic && !pendingDiagnostics.length);
  const body = `
    <div class="empty" style="padding:4px 0 8px">
      <img src="./assets/butterfly.svg" alt="" />
      <h3>${lastDiagnostic ? "四项定位测完成啦" : "这一项完成啦"}</h3>
      <p>${esc(task.title)}</p>
      ${lastDiagnostic ? `<p class="sub" style="margin-top:8px">听力、阅读、口语、写作都测完了，去看你的四科估分和起点。</p>` : (task.diagnostic ? `<p class="sub" style="margin-top:8px">定位测还剩 ${pendingDiagnostics.length} 项，完成后才会生成你的实际起点。</p>` : "")}
      <div class="cel-stats" style="margin-top:11px">
        <div class="cel-stat"><strong>+${result.taskReward}</strong><span>金币</span></div>
        <div class="cel-stat"><strong>${result.already ? "已计入" : "完成"}</strong><span>计划进度</span></div>
      </div>
      ${badgeNames.length ? `<p class="tiny" style="margin-top:10px">解锁徽章：${badgeNames.map((b) => esc(b.name)).join("、")}</p>` : ""}
    </div>
    ${postStrategyHTML(task)}`;
  let footer;
  if (task.diagnostic) {
    footer = lastDiagnostic
      ? `<button class="btn btn-primary btn-block" type="button" data-to-placement>查看定位结果 ${icon("arrow")}</button>`
      : `<button class="btn btn-secondary" type="button" data-to-placement>回定位测</button><button class="btn btn-primary" type="button" data-to-next>下一项 ${icon("arrow")}</button>`;
  } else if (diagnosticsPending()) {
    footer = `<button class="btn btn-primary btn-block" type="button" data-to-placement>回定位测 ${icon("arrow")}</button>`;
  } else {
    footer = `${next
      ? `<button class="btn btn-secondary" type="button" data-to-home>回今日</button><button class="btn btn-primary" type="button" data-to-next>下一项 ${icon("arrow")}</button>`
      : `<button class="btn btn-primary btn-block" type="button" data-to-home>回今日</button>`}`;
  }
  openSheet({
    title: task.diagnostic ? (lastDiagnostic ? "定位测完成" : "定位测进度") : "任务完成",
    kicker: task.diagnostic ? "PLACEMENT TEST" : "TASK COMPLETE",
    body,
    footer,
    onMount(sheet, close) {
      sheet.querySelector("[data-to-home]")?.addEventListener("click", () => { close(); location.hash = "#/home"; });
      sheet.querySelector("[data-to-placement]")?.addEventListener("click", () => { close(); location.hash = "#/placement"; });
      sheet.querySelector("[data-to-next]")?.addEventListener("click", () => { close(); location.hash = `#/task/${next.id}`; });
    }
  });
}

function showCelebration(result, task) {
  const checkin = result.checkin;
  const gifts = checkin.gifts || [];
  const giftCoins = gifts.reduce((sum, gift) => sum + gift.coins, 0);
  const coinTotal = (result.taskReward || 0) + checkin.bonus + giftCoins;
  const badgeNames = [...new Set(result.newBadges || [])].map((id) => BADGES.find((b) => b.id === id)).filter(Boolean);
  const day = getDay(task.day);
  const doneCount = tasksDoneForDay(task.day);
  const mainGift = gifts[gifts.length - 1];
  const title = checkin.streak >= 90 ? "90 天，破茧成蝶了" : checkin.streak === 1 ? "第一片花瓣" : "今日打卡成功";
  const subtitle = mainGift?.line || "今天的小蝶，又往前飞了一点。";
  const root = document.getElementById("celebration-root");
  const showPlacement = Boolean(task.diagnostic && !diagnosticsPending());
  root.innerHTML = `
    <div class="celebration" role="dialog" aria-modal="true" aria-label="今日打卡成功">
      <div class="confetti" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
      <div class="celebration-card">
        <img class="celebration-butterfly" src="./assets/butterfly.svg" alt="" />
        <h2>${esc(title)}</h2>
        <p class="cel-line">${esc(subtitle)}</p>
        <div class="cel-stats">
          <div class="cel-stat"><strong>${checkin.streak}</strong><span>连续天数</span></div>
          <div class="cel-stat"><strong>+${coinTotal}</strong><span>本次金币</span></div>
          <div class="cel-stat"><strong>${doneCount.done}/${doneCount.total}</strong><span>今日任务</span></div>
        </div>
        ${gifts.map((gift) => `
          <div class="cel-gift">
            <div class="g-ico">${icon("gift")}</div>
            <div><div class="t">${esc(gift.title)} · +${gift.coins} 金币</div><div class="d">${esc(gift.line)}</div></div>
          </div>`).join("")}
        ${badgeNames.length ? `<p class="tiny" style="margin-top:10px">解锁徽章：${badgeNames.map((b) => esc(b.name)).join("、")}</p>` : ""}
        ${postStrategyHTML(task, true)}
        <div class="cel-actions">
          <button class="btn btn-secondary" type="button" data-celebrate-ai>去 AI 老师</button>
          <button class="btn btn-primary" type="button" data-celebrate-home>${showPlacement ? "看定位结果" : "收下，回今日"}</button>
        </div>
      </div>
    </div>`;
  document.body.classList.add("no-scroll");
  const close = (go) => {
    root.innerHTML = "";
    document.body.classList.remove("no-scroll");
    if (go) location.hash = go;
  };
  root.querySelector("[data-celebrate-home]")?.addEventListener("click", () => close(showPlacement ? "#/placement" : "#/home"));
  root.querySelector("[data-celebrate-ai]")?.addEventListener("click", () => close("#/ai"));
  root.querySelector("[data-celebrate-home]")?.focus();
}

// ---------- article ----------

export function articleSectionsHTML(article) {
  return article.sections.map((section) => `
    <div class="section">
      <h3>${esc(section.h)}</h3>
      <p>${esc(section.p)}</p>
    </div>`).join("");
}

function renderArticle(root, task, article, submission, done) {
  const checkpoint = article.checkpoint;
  const html = `
    <div class="task-body">
      ${heading(task, `<p class="sub">${esc(article.kicker)} · 约 ${article.readMinutes} 分钟</p>`)}
      ${done ? doneBanner() : ""}
      <div class="card"><div class="article-body">${articleSectionsHTML(article)}</div></div>
      <div class="card checkpoint">
        <div class="section-label">${icon("target")} 检查一下</div>
        <p class="sub">${esc(checkpoint.q)}</p>
        <div class="q-options" data-check-options>
          ${checkpoint.options.map((option, index) => `<button class="q-option" type="button" data-check-option="${index}"><span class="mark">${String.fromCharCode(65 + index)}</span><span class="opt-text">${esc(option)}</span></button>`).join("")}
        </div>
        <div class="q-explain" data-check-explain hidden></div>
        ${!done ? hiddenFinishSlot(task) : ""}
      </div>
    </div>`;
  root.innerHTML = topbar(task, done) + html;

  const optionsWrap = root.querySelector("[data-check-options]");
  const explain = root.querySelector("[data-check-explain]");
  const finishSlot = root.querySelector("[data-finish-slot]");
  let answered = false;
  optionsWrap?.querySelectorAll("[data-check-option]").forEach((button) => {
    button.addEventListener("click", () => {
      if (answered) return;
      const index = Number(button.dataset.checkOption);
      if (index === checkpoint.answer) {
        answered = true;
        button.classList.add("correct");
        optionsWrap.querySelectorAll("[data-check-option]").forEach((b) => {
          if (b !== button) b.classList.add("disabled");
        });
        explain.hidden = false;
        explain.innerHTML = `<strong>答对了。</strong>${esc(checkpoint.explain || "")}`;
        if (finishSlot) finishSlot.hidden = false;
      } else {
        button.classList.add("wrong");
        button.disabled = true;
        toast("不对，回文章里再找一下。");
      }
    });
  });
  bindFinish(root, task);
  addCleanup(() => {});
}

// ---------- listening / reading questions ----------

function userAnswerText(question, response) {
  if (response === undefined || response === null || response === "") return "";
  if (question.type === "mcq") {
    const option = (question.options || [])[Number(response)];
    return typeof option === "string" ? option : option?.text || String(response);
  }
  if (question.type === "match" || question.type === "heading" || question.type === "map") {
    const option = (question.options || []).find((o) => (typeof o === "string" ? o : o.label) === String(response));
    if (!option) return String(response);
    return typeof option === "string" ? option : `${option.label} · ${option.text}`;
  }
  return String(response);
}

function inputBlock(question, index) {
  if (question.type === "tfng" || question.type === "yesno") {
    const options = question.type === "yesno" ? ["YES", "NO", "NOT GIVEN"] : ["TRUE", "FALSE", "NOT GIVEN"];
    return `<div class="q-options">
      ${options.map((option) => {
        const value = option === "TRUE" ? "TRUE" : option === "FALSE" ? "FALSE" : option === "YES" ? "YES" : option === "NO" ? "NO" : "NOT GIVEN";
        return `<label class="q-option"><input type="radio" name="q-${index}" value="${value}"><span class="mark">${value === "TRUE" || value === "YES" ? "T" : value === "FALSE" || value === "NO" ? "F" : "N"}</span><span class="opt-text">${option}</span></label>`;
      }).join("")}
    </div>`;
  }
  if (question.type === "mcq") {
    return `<div class="q-options">
      ${(question.options || []).map((option, oi) => {
        const label = typeof option === "string" ? option : option.text;
        return `<label class="q-option"><input type="radio" name="q-${index}" value="${oi}"><span class="mark">${String.fromCharCode(65 + oi)}</span><span class="opt-text">${esc(label)}</span></label>`;
      }).join("")}
    </div>`;
  }
  if (question.type === "gap") {
    return `<input class="q-answer" data-q-index="${index}" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="写下答案" aria-label="第 ${index + 1} 题答案" />`;
  }
  if (question.type === "match" || question.type === "heading" || question.type === "map" || question.type === "short") {
    const options = question.options || [];
    return `<select class="q-answer" data-q-index="${index}" aria-label="第 ${index + 1} 题选项">
      <option value="">请选择</option>
      ${options.map((option) => {
        const label = typeof option === "string" ? option : option.label;
        const text = typeof option === "string" ? option : `${option.label} · ${option.text}`;
        return `<option value="${esc(label)}">${esc(text)}</option>`;
      }).join("")}
    </select>`;
  }
  return "";
}

function questionHead(question, index) {
  const number = index + 1;
  if (question.type === "tfng" || question.type === "yesno") {
    return `<div class="q-head"><span class="q-num">${number}</span><div class="q-main"><div class="q-text">${esc(question.statement)}</div><div class="q-limit">TRUE / FALSE / NOT GIVEN</div></div></div>`;
  }
  if (question.type === "gap") {
    const sentence = String(question.sentence || "").replace(/___/g, "<span class=\"blank-line\">______</span>");
    return `<div class="q-head"><span class="q-num">${number}</span><div class="q-main"><div class="q-text">${sentence}</div>${question.limit ? `<div class="q-limit">${esc(question.limit)}</div>` : ""}</div></div>`;
  }
  const text = question.question || "";
  return `<div class="q-head"><span class="q-num">${number}</span><div class="q-main"><div class="q-text">${esc(text)}</div>${question.limit ? `<div class="q-limit">${esc(question.limit)}</div>` : ""}</div></div>`;
}

function interactiveQuestion(question, index) {
  return `<div class="question-card" data-question-card="${index}">${questionHead(question, index)}${inputBlock(question, index)}</div>`;
}

function reviewQuestion(question, index, response) {
  const correct = isAnswerCorrect(question, response);
  const yours = userAnswerText(question, response) || "未作答";
  return `
    <div class="question-card ${correct ? "correct" : "wrong"}" data-question-card="${index}">
      ${questionHead(question, index)}
      <div class="q-answer-review">
        <div><span>你的答案</span><b>${esc(yours)}</b></div>
        <div><span>正确答案</span><b>${esc(correctAnswerText(question))}</b></div>
      </div>
      <div class="q-explain ${correct ? "" : "wrong"}"><strong>${correct ? "答对了" : "再看一遍"}</strong>${esc(question.explain || "")}</div>
    </div>`;
}

function bindQuestionOptions(root) {
  root.querySelectorAll('.question-card input[type="radio"]').forEach((input) => {
    input.addEventListener("change", () => {
      root.querySelectorAll(`input[name="${input.name}"]`).forEach((peer) => {
        peer.closest(".q-option")?.classList.toggle("selected", peer.checked);
      });
    });
  });
  root.querySelectorAll(".q-option").forEach((label) => {
    const input = label.querySelector('input[type="radio"]');
    if (input) {
      label.addEventListener("click", () => {
        // Give :has-less Safari a guaranteed selected state.
        label.classList.toggle("selected", true);
      });
    }
  });
}

function collectAnswers(root, questions) {
  return questions.map((question, index) => {
    if (["tfng", "yesno", "mcq"].includes(question.type)) {
      const input = root.querySelector(`input[name="q-${index}"]:checked`);
      return input ? input.value : "";
    }
    const field = root.querySelector(`[data-q-index="${index}"]`);
    return field ? field.value : "";
  });
}

function renderListeningOrReading(root, task, content, submission, done, isListening) {
  const hasResult = Boolean(submission && Number.isFinite(Number(submission.score)));
  const answers = Array.isArray(submission?.answers) ? submission.answers : [];
  const questionsHTML = content.questions.map((question, index) => hasResult ? reviewQuestion(question, index, answers[index]) : interactiveQuestion(question, index)).join("");
  const resultHTML = hasResult ? `
    <div class="card tight" data-result-anchor style="margin-bottom:12px">
      <div class="result-bar">
        <div>
          <div class="kicker">本次结果</div>
          <div class="result-score"><strong>${submission.score}</strong><span>/ ${content.questions.length} 题</span></div>
        </div>
        <span class="source-tag local">${Math.round((submission.score / content.questions.length) * 100)}% 正确</span>
      </div>
      <p class="sub" style="margin-top:5px">${isListening ? "正确答案和原文在下面，重点听错题里的同义替换。" : "正确答案和定位句在下面，先看错因，再回原文。"}</p>
    </div>` : "";

  const diagram = content.diagram ? `<div class="map-wrap" style="margin:10px 0">${`<img src="${esc(content.diagram)}" alt="地图" loading="lazy">`}</div>` : "";
  const intro = isListening ? `
    <div class="card">
      <div class="section-label">${icon("headphones")} ${esc(content.focus || "Listening practice")}</div>
      <p class="sub">${esc(content.instructions || "先读题，再听录音。")}</p>
      ${diagram}
      ${content.audioSrc ? audioPlayerHTML(content.audioSrc, "可重播 · 练习模式") : `<div class="audio-missing">音频文件不存在。</div>`}
      <details class="guide-box" style="margin-top:11px">
        <summary>听力策略（点击展开）</summary>
        <p>${esc(content.strategy || "")}</p>
      </details>
      ${hasResult ? `<details class="transcript" open><summary>原文与答案提示</summary><div class="tr-text">${esc(content.transcript || "")}</div></details>` : `<p class="tiny" style="margin-top:9px">交卷后可看原文和答案提示。</p>`}
    </div>` : `
    <div class="card">
      <div class="section-label">${icon("book")} Academic Reading</div>
      <div class="reading-passage" style="margin-top:8px">
        ${content.passage.map((para) => `<p><span class="para-label">${esc(para.label)}</span>${esc(para.text)}</p>`).join("")}
      </div>
      <details class="guide-box" style="margin-top:12px">
        <summary>策略与关键词</summary>
        <p>${esc(content.strategy || "")}</p>
        ${content.glossary?.length ? `<ul>${content.glossary.map((g) => `<li><b>${esc(g.word)}</b> — ${esc(g.meaning)}</li>`).join("")}</ul>` : ""}
      </details>
    </div>`;

  const submitHTML = !hasResult ? `
    <div class="task-sticky-action">
      <div class="task-actions"><button class="btn btn-primary btn-block" type="button" data-submit-answers>${icon("check")} 交卷对答案</button></div>
    </div>` : (!done ? finishButton(task) : "");

  root.innerHTML = `
    ${topbar(task, done)}
    <div class="task-body">
      ${heading(task, `<p class="sub">${isListening ? "听着做题，别逐字翻译。遇到转折词时，答案常在其后。" : "先看题干，再定位。不要用常识替代原文。"}</p>`)}
      ${done ? doneBanner() : ""}
      ${intro}
      ${resultHTML}
      <div class="stack-sm" style="margin-top:12px" data-questions>${questionsHTML}</div>
      ${submitHTML}
    </div>`;

  if (isListening) {
    const cleanup = setupAudioPlayer(root);
    addCleanup(cleanup);
  }
  if (!hasResult) bindQuestionOptions(root);

  root.querySelector("[data-submit-answers]")?.addEventListener("click", () => {
    const collected = collectAnswers(root, content.questions);
    const firstEmpty = collected.findIndex((value) => String(value || "").trim() === "");
    if (firstEmpty !== -1) {
      toast(`还有第 ${firstEmpty + 1} 题没作答。`);
      const target = root.querySelector(`[data-question-card="${firstEmpty}"]`);
      target?.scrollIntoView({ behavior: "smooth", block: "center" });
      target?.querySelector("input, select")?.focus();
      return;
    }
    const score = content.questions.reduce((sum, question, index) => sum + (isAnswerCorrect(question, collected[index]) ? 1 : 0), 0);
    saveSubmission(task.id, {
      type: isListening ? "listening" : "reading",
      ref: task.ref,
      answers: collected,
      score,
      total: content.questions.length,
      diagnostic: Boolean(task.diagnostic),
      mode: task.mode || "practice"
    });
    renderTask(root, task.id);
    requestAnimationFrame(() => {
      const anchor = root.querySelector("[data-result-anchor]");
      anchor?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
  bindFinish(root, task);
}

// ---------- writing ----------

function writingGuideHTML(content) {
  const outline = (content.outline || []).map((part) => `<li><b>${esc(part.label)}</b>：${esc(part.ideas)}</li>`).join("");
  return `
    <details class="guide-box" style="margin-top:12px">
      <summary>审题思路 &amp; 7.5→8.0 表达（点击展开）</summary>
      <p>${esc(content.guide || "")}</p>
      ${outline ? `<ul>${outline}</ul>` : ""}
      ${content.phrases?.length ? `<div class="chip-row" style="margin-top:9px">${content.phrases.map((p) => `<span class="pill">${esc(p)}</span>`).join("")}</div>` : ""}
      ${content.sampleThesis ? `<p style="margin-top:9px"><b>示例立场句：</b>${esc(content.sampleThesis)}</p>` : ""}
      ${content.trap ? `<p style="margin-top:9px"><b>常见扣分点：</b>${esc(content.trap)}</p>` : ""}
    </details>`;
}

function setupCountdown(button, seconds, options = {}) {
  if (!button) return;
  const display = button.querySelector("[data-timer-time]");
  const label = button.querySelector("[data-timer-label]");
  const idleLabel = options.idleLabel || "开始";
  const doneMessage = options.doneMessage || "时间到，开始检查：审题、段落、语法和拼写。";
  let remaining = seconds;
  let running = false;
  let started = false;
  let timer = null;
  const paint = () => {
    if (display) display.textContent = clock(remaining);
    if (label) label.textContent = running ? "暂停" : remaining <= 0 ? "时间到" : started ? "继续" : idleLabel;
    button.classList.toggle("running", running);
  };
  const tick = () => {
    remaining -= 1;
    if (remaining <= 0) {
      remaining = 0;
      running = false;
      clearInterval(timer);
      timer = null;
      paint();
      toast(doneMessage, 3200);
      return;
    }
    paint();
  };
  button.addEventListener("click", () => {
    if (remaining <= 0) return;
    started = true;
    running = !running;
    if (running && !timer) timer = setInterval(tick, 1000);
    if (!running && timer) { clearInterval(timer); timer = null; }
    paint();
  });
  paint();
  addCleanup(() => { if (timer) clearInterval(timer); });
}

function writingTargetMinutes(content, mode) {
  if (content.taskType === 1) return 20;
  return mode === "plan" ? 25 : 40;
}

function renderWriting(root, task, content, submission, done) {
  const mode = task.mode || "full";
  const hasFeedback = Boolean(submission?.feedback);
  const text = hasFeedback ? (submission.text || "") : (submission?.draft ?? submission?.text ?? "");
  const targetWords = mode === "plan" ? (content.taskType === 2 ? 150 : 130) : content.minWords;
  const words = wordCount(text);
  const timerSeconds = writingTargetMinutes(content, mode) * 60;
  const aiStatus = getAIStatus();
  const canUseAI = aiStatus.ready;
  const showGuide = !task.diagnostic || hasFeedback;
  const chooseClass = words >= targetWords ? "ok" : "";
  const prompt = `
    <div class="prompt-box">
      <div class="prompt-label">WRITING TASK ${content.taskType}</div>
      <div class="prompt">${esc(content.prompt)}</div>
      <div class="prompt-meta">
        <span class="pill">${esc(content.questionType || content.theme || "")}</span>
        <span class="pill">至少 ${targetWords} 词</span>
        <span class="pill">建议 ${content.taskType === 1 ? "20" : "40"} 分钟</span>
      </div>
    </div>`;
  const chart = content.chart ? renderChart({ ...content.chart, kind: content.chartKind }) : "";
  const editor = `
    <div class="card">
      <div class="writing-toolbar">
        <button class="timer-chip" type="button" data-timer>${icon("clock")}<span data-timer-time>${clock(timerSeconds)}</span><span data-timer-label>开始</span></button>
        <span class="word-count ${chooseClass}" data-word-count>${words} / ${targetWords} 词</span>
      </div>
      <textarea class="writing-editor" data-writing ${hasFeedback ? "readonly" : ""} placeholder="在这里写你的答案。先想清楚每段要做什么，再动笔。">${esc(text)}</textarea>
      ${hasFeedback ? `<p class="tiny" style="margin-top:8px">这份答案已经批改过。想重写同一道题，可以把上面的思路卡过一遍，换一道题再练；不要直接背这篇。</p>` : `<p class="tiny" style="margin-top:8px">草稿会自动保存在本机。交卷后会按雅思四项标准批改；AI 未连接时使用本地估算，并会明确标注。</p>`}
    </div>`;
  const feedback = hasFeedback ? `
    <div class="card" data-feedback-anchor>
      ${submission.error ? `<div class="warning-note" style="margin-bottom:11px">${icon("info")} AI 这次没有参与：${esc(submission.error)}。下面是本地估算，不是官方评分。</div>` : ""}
      ${feedbackHTML(submission.feedback, { mode: "writing", source: submission.source || "local", model: submission.model || "" })}
      ${submission.source !== "ai" && canUseAI ? `<div class="feedback-actions"><button class="btn btn-secondary btn-sm" type="button" data-reevaluate>${icon("refresh")} 用 AI 重新批改</button></div>` : ""}
    </div>` : "";

  root.innerHTML = `
    ${topbar(task, done)}
    <div class="task-body">
      ${heading(task, `<p class="sub">${mode === "plan" ? "片段练习：写提纲 + 开头段 + 一个主体段即可，重点练结构和立场。" : "按考试节奏完成；写完后只查你能稳定控制的三个问题。"}</p>`)}
      ${done ? doneBanner() : ""}
      <div class="stack">
        ${prompt}
        ${chart}
        ${showGuide ? writingGuideHTML(content) : `<div class="info-note">这是摸底题：先按自己的感觉写完整，交卷后再看思路卡。</div>`}
        ${editor}
        ${feedback}
      </div>
      ${hasFeedback && !done ? finishButton(task, "完成本项，领金币") : ""}
      ${!hasFeedback ? `
        <div class="task-sticky-action">
          <div class="task-actions"><button class="btn btn-primary btn-block" type="button" data-submit-writing>${icon("pen")} 提交批改 <span style="font-size:12px;opacity:.86">${canUseAI ? "AI 精批" : "本地估算"}</span></button></div>
        </div>` : ""}
    </div>`;

  const textarea = root.querySelector("[data-writing]");
  const wordEl = root.querySelector("[data-word-count]");
  const submitBtn = root.querySelector("[data-submit-writing]");
  const timerBtn = root.querySelector("[data-timer]");
  setupCountdown(timerBtn, timerSeconds);
  let busy = false;

  const paintWords = () => {
    if (!textarea || !wordEl) return;
    const count = wordCount(textarea.value);
    wordEl.textContent = `${count} / ${targetWords} 词`;
    wordEl.classList.toggle("ok", count >= targetWords);
  };

  const saveDraft = debounce(() => {
    if (hasFeedback) return;
    saveSubmission(task.id, { type: "writing", ref: task.ref, mode, draft: textarea.value });
  }, 850);

  textarea?.addEventListener("input", () => {
    paintWords();
    if (!hasFeedback) saveDraft();
  });

  const scrollToFeedback = (nonce) => {
    requestAnimationFrame(() => {
      if (nonce !== renderNonce) return;
      root.querySelector("[data-feedback-anchor]")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const submit = async (isReevaluate = false) => {
    if (busy || !textarea) return;
    const current = textarea.value.trim();
    if (!current) {
      toast("先写一点内容，再提交批改。");
      textarea.focus();
      return;
    }
    if (wordCount(current) < 20) {
      toast("至少写到 20 个词，评分才有意义。");
      textarea.focus();
      return;
    }
    const nonce = renderNonce;
    busy = true;
    if (submitBtn) { submitBtn.disabled = true; submitBtn.innerHTML = `<span class="typing"><i></i><i></i><i></i></span> ${canUseAI ? "AI 正在读你的作文…" : "正在批改…"}`; }
    try {
      const result = await evaluateWriting(content, current, mode);
      if (!root.isConnected || nonce !== renderNonce || root.dataset.taskId !== task.id) return;
      saveSubmission(task.id, {
        type: "writing", ref: task.ref, mode, draft: current, text: current,
        feedback: result.feedback, source: result.source, model: result.model || "",
        error: result.error || "", at: new Date().toISOString()
      });
      renderTask(root, task.id);
      scrollToFeedback(renderNonce);
    } catch (error) {
      if (nonce === renderNonce) toast("批改时出了点问题，再试一次。");
    } finally {
      busy = false;
    }
  };

  submitBtn?.addEventListener("click", () => submit(false));
  root.querySelector("[data-reevaluate]")?.addEventListener("click", () => submit(true));
  bindFinish(root, task);
}

// ---------- speaking ----------

function questionListHTML(questions = []) {
  return `<div class="question-list">${questions.map((question, index) => `<div class="question-item"><span class="qn">${index + 1}</span><span>${esc(question)}</span></div>`).join("")}</div>`;
}

function cuesHTML(item) {
  if (item.part === 0) {
    return `<div class="full-speaking-cues">
      <div class="section-label">Part 1 · 访谈</div>
      ${questionListHTML(item.part1Questions)}
      <div class="section-label" style="margin-top:15px">Part 2 · 个人陈述</div>
      <div class="cue-card">
        <div class="cue-title">${esc(item.cueCard)}</div>
        <ul>${(item.bullets || []).map((point) => `<li>${esc(point)}</li>`).join("")}</ul>
      </div>
      <div class="section-label" style="margin-top:15px">Part 3 · 讨论</div>
      ${questionListHTML(item.part3Questions)}
    </div>`;
  }
  if (item.part === 2) {
    return `
      <div class="cue-card">
        <div class="cue-title">${esc(item.cueCard)}</div>
        <ul>${(item.bullets || []).map((point) => `<li>${esc(point)}</li>`).join("")}</ul>
      </div>`;
  }
  return questionListHTML(item.questions);
}

function speakingGuideHTML(item) {
  return `
    <details class="guide-box" style="margin-top:12px">
      <summary>这一题怎么说（点击展开）</summary>
      <p>${esc(item.guide || "")}</p>
      <div class="chip-row" style="margin-top:9px">${(item.phrases || []).map((p) => `<span class="pill">${esc(p)}</span>`).join("")}</div>
      <p style="margin-top:9px">${item.part === 0 ? "按 Part 1 → Part 2 → Part 3 顺序完成；Part 2 自己计时 1 分钟准备、2 分钟回答。全程约 11–14 分钟。" : `准备 ${item.prepSeconds} 秒 · 回答约 ${Math.round(item.speakSeconds)} 秒。`}录音只在本页可回听，AI 只读你的转写。</p>
    </details>`;
}

function renderSpeaking(root, task, item, submission, done) {
  const hasFeedback = Boolean(submission?.feedback);
  const transcript = hasFeedback ? (submission.transcript || "") : (submission?.draftTranscript ?? submission?.transcript ?? "");
  const aiStatus = getAIStatus();
  const canUseAI = aiStatus.ready;
  const feedback = hasFeedback ? `
    <div class="card" data-feedback-anchor>
      ${submission.error ? `<div class="warning-note" style="margin-bottom:11px">${icon("info")} AI 这次没有参与：${esc(submission.error)}。下面是本地估算，不是官方评分。</div>` : ""}
      ${feedbackHTML(submission.feedback, { mode: "speaking", source: submission.source || "local", model: submission.model || "" })}
      ${submission.source !== "ai" && canUseAI ? `<div class="feedback-actions"><button class="btn btn-secondary btn-sm" type="button" data-reevaluate>${icon("refresh")} 用 AI 重新批改</button></div>` : ""}
    </div>` : "";
  const displayTranscript = hasFeedback ? (submission.transcript || "") : transcript;

  root.innerHTML = `
    ${topbar(task, done)}
    <div class="task-body">
      ${heading(task, `<p class="sub">${item.part === 0 ? "全真口语模考 · Part 1–3 · 约 11–14 分钟" : `Part ${item.part} · ${esc(item.title)}${item.part === 2 ? " · 1 分钟准备 / 2 分钟回答" : " · 每题 20–40 秒"}`}</p>`)}
      ${done ? doneBanner() : ""}
      <div class="stack">
        ${cuesHTML(item)}
        ${speakingGuideHTML(item)}
        <div class="card voice-task-card">
          <div class="kicker">DIRECT VOICE</div>
          <h3>直接和小蝶老师练这道题</h3>
          <p class="sub">不用先录音转写；直接开口，老师会用语音先问你，再接着聊。需要先在设置里接通 Qwen 实时语音。</p>
          <a class="btn btn-primary btn-sm" href="#/voice/${esc(task.id)}">${icon("mic")} 开始语音对话</a>
        </div>
        <div class="section-label">可选：录音转写，拿文字反馈</div>
        <div class="recorder" data-recorder>
          ${item.prepSeconds ? `<button class="timer-chip" type="button" data-prep-timer style="margin-bottom:8px">${icon("clock")}<span data-timer-time>${clock(item.prepSeconds)}</span><span data-timer-label>开始准备</span></button>` : ""}
          <div class="rec-state" data-rec-state>点一下，开始说</div>
          <div class="rec-time" data-rec-time>00:00</div>
          <div class="rec-hint" data-rec-hint>目标约 ${Math.round(item.speakSeconds)} 秒 · 录音只在本次打开期间可回听</div>
          <button class="rec-circle" type="button" data-rec-btn aria-label="开始录音">${icon("mic")}</button>
          <audio controls data-rec-audio hidden style="width:100%;margin-top:8px"></audio>
          <div class="speech-note" data-speech-note>录音不会上传；AI 老师只看到下面的转写。自动转写是否可用取决于浏览器。</div>
        </div>
        <div class="transcript-area">
          <label><span>回答转写</span><span class="tiny" data-transcript-count></span></label>
          <textarea data-transcript placeholder="录音后，如果自动转写不可用，可以用键盘上的语音输入，或把回答打在这里。AI 只能批改文字。">${esc(displayTranscript)}</textarea>
        </div>
        <div class="task-actions" style="margin-top:2px">
          <button class="btn btn-primary btn-block" type="button" data-submit-speaking>${hasFeedback ? "修改转写后重批" : "提交转写，获取反馈"} <span style="font-size:12px;opacity:.86">${canUseAI ? "AI 精批" : "本地估算"}</span></button>
        </div>
        ${feedback}
      </div>
      ${hasFeedback && !done ? finishButton(task, "完成本项，领金币") : ""}
    </div>`;

  const textarea = root.querySelector("[data-transcript]");
  const countEl = root.querySelector("[data-transcript-count]");
  const recorderRoot = root.querySelector("[data-recorder]");
  const speechNote = root.querySelector("[data-speech-note]");
  const submitBtn = root.querySelector("[data-submit-speaking]");
  let recorder = null;
  let busy = false;

  const paintCount = () => {
    if (countEl) countEl.textContent = textarea?.value.trim() ? `${wordCount(textarea.value)} 词` : "";
  };
  paintCount();
  textarea?.addEventListener("input", paintCount);
  if (item.prepSeconds) {
    setupCountdown(root.querySelector("[data-prep-timer]"), item.prepSeconds, { idleLabel: "开始准备", doneMessage: "准备时间到，开始说。" });
  }

  if (recorderRoot) {
    recorder = setupRecorder(recorderRoot, {
      textarea,
      speechNote,
      onTranscript: (value) => {
        if (textarea) textarea.value = value;
        paintCount();
      },
      onError: (message) => toast(message, 3600),
      onStop: () => {}
    });
    addCleanup(() => recorder?.cleanup());
  }

  const scrollToFeedback = (nonce) => {
    requestAnimationFrame(() => {
      if (nonce !== renderNonce) return;
      root.querySelector("[data-feedback-anchor]")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const submit = async () => {
    if (busy || !textarea) return;
    if (recorder?.isActive()) recorder.stop();
    const current = textarea.value.trim();
    if (wordCount(current) < 8) {
      toast("先把回答转写出来（至少 8 个词），AI 才能评语言。");
      textarea.focus();
      return;
    }
    const seconds = recorder?.getSeconds() || 0;
    const nonce = renderNonce;
    busy = true;
    if (submitBtn) { submitBtn.disabled = true; submitBtn.innerHTML = `<span class="typing"><i></i><i></i><i></i></span> ${canUseAI ? "AI 正在听你的转写…" : "正在批改…"}`; }
    try {
      const result = await evaluateSpeaking(item, current, seconds);
      if (!root.isConnected || nonce !== renderNonce || root.dataset.taskId !== task.id) return;
      saveSubmission(task.id, {
        type: "speaking", ref: task.ref, transcript: current, draftTranscript: current, seconds,
        feedback: result.feedback, source: result.source, model: result.model || "",
        error: result.error || "", at: new Date().toISOString()
      });
      renderTask(root, task.id);
      scrollToFeedback(renderNonce);
    } catch (error) {
      if (nonce === renderNonce) toast("批改时出了点问题，再试一次。");
    } finally {
      busy = false;
    }
  };

  submitBtn?.addEventListener("click", submit);
  root.querySelector("[data-reevaluate]")?.addEventListener("click", submit);
  bindFinish(root, task);
}


// ---------- daily words ----------

async function renderWords(root, task, submission, done) {
  const state = getState();
  const progress = getWordProgress();
  const date = todayISO();
  let bank = state.setup.wordBank === "core" ? "core" : "full";
  if (bank === "full") {
    root.innerHTML = `${topbar(task, done)}<div class="task-body"><div class="card"><p class="sub">正在加载全量词库，第一次会多等一会儿…</p></div></div>`;
    const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error("word-bank-timeout")), 15000));
    try {
      await Promise.race([loadFullBank(), timeout]);
    } catch {
      if (root.dataset.taskId !== task.id) return;
      root.innerHTML = `${topbar(task, done)}<div class="task-body"><div class="card"><div class="kicker">WORD BANK</div><h1>全量词库没有加载出来</h1><p class="sub">可能是网络慢或离线缓存旧了。其他页面不受影响；可以重试，或到设置里先切回核心 240 词。</p><div class="word-bank-retry"><button class="btn btn-primary" type="button" data-word-retry>重试</button><a class="btn btn-secondary" href="#/settings">去设置切换</a></div></div></div>`;
      root.querySelector("[data-word-retry]")?.addEventListener("click", () => renderTask(root, task.id));
      return;
    }
    if (root.dataset.taskId !== task.id) return;
  }
  const deck = buildWordDeck(progress, task.day, date, state.setup.wordStartDay || 1, bank);
  const queue = [...deck.newCards, ...deck.reviewCards];
  const total = queue.length;
  const newWordCount = deck.newCards.filter((card) => card.kind === "word").length;
  const newPhraseCount = deck.newCards.filter((card) => card.kind === "phrase").length;
  const counts = `${newWordCount} 个新词${newPhraseCount ? ` + ${newPhraseCount} 个写作短语` : ""} + ${deck.reviewCards.length} 个复习`;
  const bankLabel = bank === "full" ? `全量词库 ${WORD_BANK_SIZES.full.toLocaleString()} 词` : `核心词库 ${WORD_BANK_SIZES.core} 词`;
  const displayTask = { ...task, title: bank === "full" ? "雅思单词 · 全量 5,125" : "雅思单词 · 核心 240" };
  let revealed = false;
  let answered = 0;

  const cardFront = (card) => {
    if (card.kind === "word") {
      return `<span class="word-kind">单词</span><div class="word-big">${esc(card.word)}<button class="word-speak" type="button" data-word-speak aria-label="朗读">${icon("volume")}</button></div>${card.phonetic ? `<div class="word-phonetic">/${esc(card.phonetic)}/</div>` : ""}<div class="word-pos">${esc(card.pos || "")}</div>${card.phrase ? `<div class="word-phrase-front">${esc(card.phrase)}</div>` : ""}<div class="word-hint">点一下看意思</div>`;
    }
    return `<span class="word-kind">写作短语</span><div class="word-big word-big-phrase">${esc(card.phrase)}<button class="word-speak" type="button" data-word-speak aria-label="朗读">${icon("volume")}</button></div><div class="word-hint">点一下看用法</div>`;
  };
  const cardBack = (card) => {
    const head = `${esc(card.kind === "word" ? card.word : card.phrase)}<button class="word-speak" type="button" data-word-speak aria-label="朗读">${icon("volume")}</button>`;
    if (card.kind === "word") {
      return `<div class="word-back-title">${head}</div>${card.phonetic ? `<div class="word-phonetic">/${esc(card.phonetic)}/</div>` : ""}<div class="word-back-pos">${esc(card.pos || "")}</div><div class="word-cn">${esc(card.cn || "")}</div>${card.definition ? `<div class="word-definition">${esc(card.definition)}</div>` : ""}${card.phrase ? `<div class="word-phrase-back"><span>${esc(card.phrase)}</span><small>${esc(card.phraseCn || "")}</small></div>` : ""}${card.example ? `<div class="word-example">${esc(card.example)}</div>` : ""}${card.exampleCn ? `<div class="word-example-cn">${esc(card.exampleCn)}</div>` : ""}`;
    }
    return `<div class="word-back-title word-back-phrase">${head}</div><div class="word-cn">${esc(card.cn)}</div><div class="word-example">${esc(card.example)}</div>`;
  };

  root.innerHTML = `
    ${topbar(displayTask, done)}
    <div class="task-body word-body">
      ${heading(displayTask, `<p class="sub">${deck.newCards.length ? `${bankLabel} · ${newWordCount} 个新词${newPhraseCount ? " + 1 个写作短语" : ""}；快速过，不用抄写。` : `${bankLabel} · 滚动复习：只过到期卡，快速过。`}</p>`)}
      ${done ? doneBanner() : ""}
      ${bank === "full" ? `<div class="word-mode-note">${icon("info")}全量模式每天约 57 个新词 + 1 个短语，建议预留 20–30 分钟；可在「设置 → 学习节奏 → 单词范围」切回核心 240。</div>` : ""}
      <div class="word-summary">
        <span>${icon("cards")}${esc(counts)}</span>
        <span data-word-left>剩 ${total} 张</span>
      </div>
      <div class="word-progress"><i data-word-bar style="width:${total ? 0 : 100}%"></i></div>
      <div class="word-end" data-word-end ${total ? "hidden" : ""}>
        <div class="word-end-mark">${icon("check")}</div>
        <h2>今天的单词过完了</h2>
        <p class="sub">${esc(counts)} 都过了一遍。</p>
      </div>
      <div class="word-stage" data-word-stage ${total ? "" : "hidden"}>
        <div class="word-card" data-word-card tabindex="0" role="button" aria-label="点一下看意思">
          <div class="word-face word-front" data-word-front></div>
          <div class="word-face word-back" data-word-back hidden></div>
        </div>
      </div>
      <div class="word-actions" data-word-actions hidden>
        <button class="btn btn-secondary btn-word" type="button" data-word-unknown>不认识</button>
        <button class="btn btn-primary btn-word" type="button" data-word-known>认识</button>
      </div>
      <p class="word-swipe-hint" data-word-swipe-hint hidden>左滑不认识 · 右滑认识</p>
      ${!done ? hiddenFinishSlot(task) : ""}
    </div>`;

  const stage = root.querySelector("[data-word-stage]");
  const card = root.querySelector("[data-word-card]");
  const front = root.querySelector("[data-word-front]");
  const back = root.querySelector("[data-word-back]");
  const actions = root.querySelector("[data-word-actions]");
  const end = root.querySelector("[data-word-end]");
  const left = root.querySelector("[data-word-left]");
  const bar = root.querySelector("[data-word-bar]");
  const finishSlot = root.querySelector("[data-finish-slot]");
  const swipeHint = root.querySelector("[data-word-swipe-hint]");
  const unknownBtn = root.querySelector("[data-word-unknown]");
  const knownBtn = root.querySelector("[data-word-known]");

  const paint = () => {
    const current = queue[0];
    if (!current) {
      if (stage) stage.hidden = true;
      if (actions) actions.hidden = true;
      if (end) end.hidden = false;
      if (swipeHint) swipeHint.hidden = true;
      if (finishSlot) finishSlot.hidden = Boolean(done);
      if (left) left.textContent = "剩 0 张";
      if (bar) bar.style.width = "100%";
      return;
    }
    if (front) { front.innerHTML = cardFront(current); front.hidden = false; }
    if (back) { back.innerHTML = cardBack(current); back.hidden = true; }
    if (actions) actions.hidden = true;
    if (swipeHint) swipeHint.hidden = true;
    if (end) end.hidden = true;
    if (left) left.textContent = `剩 ${queue.length} 张`;
    if (bar) bar.style.width = `${total ? Math.min(100, Math.round((answered / Math.max(1, total)) * 100)) : 100}%`;
    card?.classList.remove("flipped");
    revealed = false;
  };

  const reveal = () => {
    if (!queue.length || revealed) return;
    revealed = true;
    if (front) front.hidden = true;
    if (back) back.hidden = false;
    if (actions) actions.hidden = false;
    if (swipeHint) swipeHint.hidden = false;
    card?.classList.add("flipped");
  };

  const answer = (known) => {
    if (!queue.length || !revealed) return;
    const current = queue.shift();
    recordWordReview(current.id, known, date);
    answered += 1;
    if (!known && !current._retry) queue.push({ ...current, _retry: true });
    paint();
  };

  const speak = () => {
    const current = queue[0];
    if (!current) return;
    const text = current.kind === "word" ? current.word : current.phrase.replace(/\.\.\./g, "");
    if (!("speechSynthesis" in window)) { toast("这个浏览器暂不支持朗读。"); return; }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-GB";
    utterance.rate = 0.94;
    window.speechSynthesis.speak(utterance);
  };
  card?.addEventListener("click", (event) => {
    if (event.target.closest("[data-word-speak]")) {
      event.stopPropagation();
      speak();
      return;
    }
    reveal();
  });
  card?.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      reveal();
    }
  });
  knownBtn?.addEventListener("click", () => answer(true));
  unknownBtn?.addEventListener("click", () => answer(false));

  if (stage) {
    let startX = null;
    let dragged = false;
    stage.addEventListener("pointerdown", (event) => {
      if (!revealed) return;
      startX = event.clientX;
      dragged = false;
      stage.setPointerCapture?.(event.pointerId);
    });
    stage.addEventListener("pointermove", (event) => {
      if (startX == null) return;
      const dx = event.clientX - startX;
      if (Math.abs(dx) > 10) dragged = true;
      card.style.transform = `translateX(${dx}px) rotate(${dx / 42}deg)`;
    });
    stage.addEventListener("pointerup", (event) => {
      if (startX == null) return;
      const dx = event.clientX - startX;
      startX = null;
      card.style.transform = "";
      if (dx > 70) answer(true);
      else if (dx < -70) answer(false);
      else if (dragged) paint();
    });
    stage.addEventListener("pointercancel", () => {
      startX = null;
      if (card) card.style.transform = "";
    });
  }

  paint();
  bindFinish(root, task);
}

// ---------- vocabulary ----------

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function renderVocab(root, task, pack, submission, done) {
  const items = pack.items;
  const targetIndex = (task.day + 3) % items.length;
  const target = items[targetIndex];
  const distractors = shuffle(items.filter((item) => item.phrase !== target.phrase)).slice(0, 3).map((item) => item.cn);
  const quizOptions = shuffle([{ text: target.cn, correct: true }, ...distractors.map((text) => ({ text, correct: false }))]);

  root.innerHTML = `
    ${topbar(task, done)}
    <div class="task-body">
      ${heading(task, `<p class="sub">先看英文，猜意思；点一下卡片翻面。目标不是背词表，是能马上用出来。</p>`)}
      ${done ? doneBanner() : ""}
      <div class="card">
        <div class="vocab-header">
          <div><div class="kicker">${esc(pack.theme)}</div><h3>${esc(pack.title)}</h3></div>
          <div class="vocab-progress" data-vocab-dots>${items.map((_, i) => `<i class="${i === 0 ? "on" : ""}"></i>`).join("")}</div>
        </div>
        <div class="flashcard" data-flashcard tabindex="0" role="button" aria-label="点击翻面">
          <div class="flash-inner">
            <div class="flash-face flash-front">
              <div class="phrase" data-vocab-phrase>${esc(items[0].phrase)}</div>
              <div class="hint">点击翻面 · 先自己造一句</div>
            </div>
            <div class="flash-face flash-back">
              <div class="mini-label">Meaning</div>
              <div class="cn" data-vocab-cn>${esc(items[0].cn)}</div>
              <div class="example" data-vocab-example>${esc(items[0].example)}</div>
              <div class="hint">再用它说一句自己的话</div>
            </div>
          </div>
        </div>
        <div class="vocab-nav">
          <button class="btn btn-secondary btn-sm" type="button" data-vocab-prev>${icon("back")} 上一个</button>
          <button class="btn btn-primary btn-sm" type="button" data-vocab-next>下一个 ${icon("right")}</button>
        </div>
        <div style="text-align:center;margin-top:10px"><button class="text-link" type="button" data-vocab-open-quiz>我记住了，去小测 ${icon("arrow")}</button></div>
      </div>
      <div class="card vocab-quiz" data-vocab-quiz-card hidden>
        <div class="section-label">${icon("target")} 小测</div>
        <p class="sub">“<b>${esc(target.phrase)}</b>” 的意思是？</p>
        <div class="q-options" data-quiz-options>
          ${quizOptions.map((option, index) => `<button class="q-option" type="button" data-quiz-option="${index}"><span class="mark">${String.fromCharCode(65 + index)}</span><span class="opt-text">${esc(option.text)}</span></button>`).join("")}
        </div>
        <div class="q-explain" data-quiz-explain hidden></div>
        ${!done ? hiddenFinishSlot(task) : ""}
      </div>
    </div>`;

  const card = root.querySelector("[data-flashcard]");
  const phraseEl = root.querySelector("[data-vocab-phrase]");
  const cnEl = root.querySelector("[data-vocab-cn]");
  const exampleEl = root.querySelector("[data-vocab-example]");
  const dots = [...root.querySelectorAll("[data-vocab-dots] i")];
  const prevBtn = root.querySelector("[data-vocab-prev]");
  const nextBtn = root.querySelector("[data-vocab-next]");
  const deckCard = root.querySelector("[data-vocab-quiz-card]")?.previousElementSibling;
  const quizCard = root.querySelector("[data-vocab-quiz-card]");
  let index = 0;
  let quizAnswered = false;

  const paint = () => {
    const item = items[index];
    if (phraseEl) phraseEl.textContent = item.phrase;
    if (cnEl) cnEl.textContent = item.cn;
    if (exampleEl) exampleEl.textContent = item.example;
    card?.classList.remove("flipped");
    prevBtn && (prevBtn.disabled = index === 0);
    nextBtn && (nextBtn.disabled = index === items.length - 1);
    dots.forEach((dot, i) => dot.classList.toggle("on", i === index));
  };
  card?.addEventListener("click", () => card.classList.toggle("flipped"));
  card?.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      card.classList.toggle("flipped");
    }
  });
  prevBtn?.addEventListener("click", () => { if (index > 0) { index -= 1; paint(); } });
  nextBtn?.addEventListener("click", () => { if (index < items.length - 1) { index += 1; paint(); } });

  root.querySelector("[data-vocab-open-quiz]")?.addEventListener("click", () => {
    if (deckCard) deckCard.hidden = true;
    if (quizCard) quizCard.hidden = false;
    quizCard?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  const quizButtons = [...root.querySelectorAll("[data-quiz-option]")];
  quizButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (quizAnswered) return;
      quizAnswered = true;
      const indexOption = Number(button.dataset.quizOption);
      const correct = quizOptions[indexOption].correct;
      quizButtons.forEach((b, i) => {
        b.disabled = true;
        if (quizOptions[i].correct) b.classList.add("correct");
        else if (b === button) b.classList.add("wrong");
      });
      const explain = root.querySelector("[data-quiz-explain]");
      if (explain) {
        explain.hidden = false;
        explain.innerHTML = `<strong>${correct ? "选对了。" : "记住这个区别。"}</strong>${esc(target.phrase)} = ${esc(target.cn)}。${esc(target.example)}`;
      }
      if (!done) {
        const slot = root.querySelector("[data-finish-slot]");
        if (slot) slot.hidden = false;
      }
    });
  });
  paint();
  bindFinish(root, task);
}

// ---------- mock tests ----------

function mockFieldHTML(field, value, readOnly) {
  if (field === "writingSelf" || field === "speakingSelf") {
    const isWriting = field === "writingSelf";
    const label = isWriting ? "写作自评" : "口语自评";
    const options = [4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9];
    return `<div class="score-field">
      <label for="mock-${field}">${label}</label>
      <select class="text-input" id="mock-${field}" data-mock-field="${field}" ${readOnly ? "disabled" : ""} style="font-family:var(--font-round);font-size:22px;font-weight:900;padding:0;border:0;background:transparent">
        <option value="">选择</option>
        ${options.map((o) => `<option value="${o}" ${Number(value) === o ? "selected" : ""}>${o.toFixed(1)}</option>`).join("")}
      </select>
      <div class="unit">自评，只作记录</div>
    </div>`;
  }
  const label = field === "listeningRaw" ? "听力正确题数" : "阅读正确题数";
  return `<div class="score-field">
    <label for="mock-${field}">${label}</label>
    <input id="mock-${field}" data-mock-field="${field}" type="number" inputmode="numeric" min="0" max="40" step="1" value="${value ?? ""}" placeholder="0–40" ${readOnly ? "disabled" : ""} />
    <div class="unit">/ 40 题</div>
  </div>`;
}

function renderMock(root, task, content, submission, done) {
  const readOnly = Boolean(submission);
  const fields = (content.scoreFields || []).map((field) => mockFieldHTML(field, submission?.[field], readOnly)).join("");
  const notesValue = submission?.notes || "";
  let result = "";
  if (submission) {
    const pills = [];
    if (submission.listeningRaw !== undefined && submission.listeningRaw !== "") {
      pills.push(`听力 ${listeningBand(submission.listeningRaw).toFixed(1)}`);
    }
    if (submission.readingRaw !== undefined && submission.readingRaw !== "") {
      pills.push(`阅读 ${readingBand(submission.readingRaw).toFixed(1)}`);
    }
    if (submission.writingSelf !== undefined && submission.writingSelf !== "") {
      pills.push(`写作自评 ${Number(submission.writingSelf).toFixed(1)}`);
    }
    if (submission.speakingSelf !== undefined && submission.speakingSelf !== "") {
      pills.push(`口语自评 ${Number(submission.speakingSelf).toFixed(1)}`);
    }
    let overallLine = "";
    if (submission.listeningRaw !== undefined && submission.listeningRaw !== "" && submission.readingRaw !== undefined && submission.readingRaw !== "" && submission.writingSelf !== undefined && submission.writingSelf !== "" && submission.speakingSelf !== undefined && submission.speakingSelf !== "") {
      const l = listeningBand(submission.listeningRaw);
      const r = readingBand(submission.readingRaw);
      const w = Number(submission.writingSelf);
      const s = Number(submission.speakingSelf);
      const total = Math.round((l + r + w + s) * 10) / 10;
      const overall = overallBand((l + r + w + s) / 4);
      overallLine = `<p class="mock-overall">四科合计 <b>${total.toFixed(1)}</b> → 总分约 <b>${overall.toFixed(1)}</b> · 实考目标 ${EXAM_GOAL_OVERALL.toFixed(1)}</p>`;
    }
    const note = content.kind === "w"
      ? "写作自评只作记录，不计入当前估分；想要更准的写作分，请提交一次写作任务给 AI 精批。"
      : content.kind === "full"
        ? "全真考核：听读按剑桥换算；写作/口语为自评，只作本次记录。总分是练习参考，不是官方成绩。"
        : "听力和阅读的模考分数会更新到能力估分，并标在“我的”里。";
    result = `<div class="mock-result" data-result-anchor>
      <div class="kicker">本次换算</div>
      <div class="bands">${pills.map((p) => `<span class="band-pill">${esc(p)}</span>`).join("")}</div>
      ${overallLine}
      <p class="tiny" style="margin-top:8px">${note}</p>
    </div>`;
  }
  root.innerHTML = `
    ${topbar(task, done)}
    <div class="task-body">
      ${heading(task, `<p class="sub">${esc(content.reference)} · ${content.minutes} 分钟</p>`)}
      ${done ? doneBanner() : ""}
      <div class="stack">
        <div class="card mock-card">
          <div class="section-label">${icon("flag")} 真题模考</div>
          <h3>${esc(content.title)}</h3>
          <p class="sub" style="margin-top:6px">${esc(content.instructions)}</p>
          <div class="mock-meta"><span class="pill">${icon("clock")}${content.minutes} 分钟</span><span class="pill">纸面完成</span></div>
        </div>
        <div class="card">
          <div class="section-label">${icon("chart")} 记录成绩</div>
          <div class="score-grid">${fields}</div>
          <div class="form-field" style="margin-top:10px">
            <label for="mock-notes">这次最想记住的 1 件事（可选）</label>
            <textarea id="mock-notes" data-mock-notes placeholder="例如：听力 Part 3 的被转折绕进去了；阅读时间不够。" ${readOnly ? "readonly" : ""}>${esc(notesValue)}</textarea>
          </div>
          ${result}
        </div>
        ${!submission ? `<div class="task-actions"><button class="btn btn-primary btn-block" type="button" data-mock-submit>${icon("check")} 记录成绩</button></div>` : ""}
        ${submission && !done ? finishButton(task, "完成本项，领金币") : ""}
        ${(content.kind === "w" || content.kind === "full") ? `<a class="btn btn-secondary btn-sm" href="#/ai">${icon("ai")} 去 AI 老师复盘</a>` : ""}
      </div>
    </div>`;

  root.querySelector("[data-mock-submit]")?.addEventListener("click", () => {
    const values = {};
    for (const field of content.scoreFields) {
      const el = root.querySelector(`[data-mock-field="${field}"]`);
      const raw = el?.value?.trim();
      if (field === "writingSelf" || field === "speakingSelf") {
        if (!raw) { toast(`先选择${field === "writingSelf" ? "写作" : "口语"}自评分数。`); el?.focus(); return; }
        values[field] = Number(raw);
      } else {
        if (raw === "") { toast("先填写正确题数。"); el?.focus(); return; }
        const n = Number(raw);
        if (!Number.isFinite(n) || n < 0 || n > 40) { toast("正确题数应在 0–40 之间。"); el?.focus(); return; }
        values[field] = n;
      }
    }
    saveSubmission(task.id, {
      type: "mock", ref: task.ref, kind: content.kind, ...values,
      notes: root.querySelector("[data-mock-notes]")?.value?.trim() || ""
    });
    renderTask(root, task.id);
    requestAnimationFrame(() => root.querySelector("[data-result-anchor]")?.scrollIntoView({ behavior: "smooth", block: "center" }));
  });
  bindFinish(root, task);
}

// ---------- paper practice ----------

function renderPaper(root, task, content, submission, done) {
  const steps = (content.steps || []).map((step, index) => `<div class="step-item"><span class="s-num">${index + 1}</span><span>${esc(step)}</span></div>`).join("");
  const link = content.link ? `<a class="paper-link" href="${esc(content.link)}" target="_blank" rel="noopener">${icon("external")} 打开官方免费练习 <span class="tiny">（会在新标签页打开）</span></a>` : "";
  const notesValue = submission?.notes || "";
  root.innerHTML = `
    ${topbar(task, done)}
    <div class="task-body">
      ${heading(task, `<p class="sub">${esc(content.kicker || "纸面练习")} · 不计分，完成即打卡</p>`)}
      ${done ? doneBanner() : ""}
      <div class="stack">
        <div class="card">
          <div class="section-label">${icon("clipboard")} 这一步怎么做</div>
          <p class="sub">${esc(content.title)}</p>
          <div class="step-list">${steps}</div>
          ${link}
        </div>
        <div class="card">
          <div class="form-field" style="margin-top:0">
            <label for="paper-notes">这次最想记住的 1 件事（可选）</label>
            <textarea id="paper-notes" data-paper-notes placeholder="例如：先看空格词性；匹配题不要被原词骗。" ${done ? "readonly" : ""}>${esc(notesValue)}</textarea>
          </div>
          ${done ? "" : `<label class="checkbox-row"><input type="checkbox" data-paper-check> <span>我已完成这一步，并核对了答案/步骤。</span></label>`}
        </div>
        ${done ? "" : `
          <div class="task-sticky-action">
            <div class="task-actions"><button class="btn btn-primary btn-block" type="button" data-paper-finish disabled>${icon("check")} 完成本项 <span style="font-size:12px;opacity:.86">+${task.coins} 金币</span></button></div>
          </div>`}
      </div>
    </div>`;

  const checkbox = root.querySelector("[data-paper-check]");
  const finishBtn = root.querySelector("[data-paper-finish]");
  checkbox?.addEventListener("change", () => {
    if (finishBtn) finishBtn.disabled = !checkbox.checked;
  });
  finishBtn?.addEventListener("click", () => {
    if (!checkbox?.checked) return;
    saveSubmission(task.id, { type: "paper", ref: task.ref, notes: root.querySelector("[data-paper-notes]")?.value?.trim() || "" });
    finishTask(root, task.id);
  });
  bindFinish(root, task);
}

// ---------- exam registration ----------

function renderBooking(root, task, content, submission, done) {
  const state = getState();
  const examDate = state.setup.examDate;
  const deadline = state.setup.registrationDeadline;
  const city = state.setup.examCity || "成都";
  const today = todayISO();
  const days = diffDays(today, deadline);
  const pastDeadline = days < 0;
  const deadlineText = pastDeadline ? "已过报名截止" : days === 0 ? "今天截止" : `还剩 ${days} 天`;
  const steps = (content.steps || []).map((step, index) => `<div class="step-item"><span class="s-num">${index + 1}</span><span>${esc(step)}</span></div>`).join("");
  const fallback = (content.fallbackDates || []).map((date) => `<span class="pill">${esc(formatShortDate(date))}</span>`).join("");
  const centres = (content.bcCentres || []).map((name) => `<span class="pill">${esc(name)}</span>`).join("");
  const savedCentre = submission?.centre || "";
  const savedSession = submission?.session || "";
  const savedRegNo = submission?.regNo || "";
  const savedLine = done && (savedCentre || savedSession || savedRegNo)
    ? `<p class="sub" style="margin-top:8px">已记录：${esc([savedCentre, savedSession, savedRegNo].filter(Boolean).join(" · "))}</p>` : "";
  root.innerHTML = `
    ${topbar(task, done)}
    <div class="task-body">
      ${heading(task, `<p class="sub">IDP 成都武侯 A 类场；报名已开放（${esc(content.registrationOpened)} 起）。报名可选、不急，先按计划学习。${examDate !== "2027-04-03" ? "当前目标日已顺延/改期，下面 4/3 的考位说明不再适用。" : ""}</p>`)}
      ${done ? doneBanner() : ""}
      <div class="stack">
        <div class="card booking-card">
          <div class="kicker">YOUR TEST · IDP · ${esc(city)}</div>
          <h2>${esc(formatDateLong(examDate))}</h2>
          <div class="booking-facts">
            <div><span>考试类型</span><strong>A 类 · 机考</strong></div>
            <div><span>报名截止</span><strong>${esc(formatDateLong(deadline))}</strong></div>
            <div><span>报名费</span><strong>${esc(content.fee)}</strong></div>
            <div><span>报名状态</span><strong>${esc(deadlineText)}</strong></div>
          </div>
          ${savedLine}
          ${examDate !== "2027-04-03" ? `<div class="warning-note" style="margin-top:10px">${icon("info")} 当前目标日已改成 ${esc(formatDateLong(examDate))}。请按新日期到 IDP 系统重新确认考位；下面 4/3 的考位说明只对应原目标日。</div>` : ""}
          <div class="info-note" style="margin-top:10px">${icon("info")} ${esc(content.availabilityNote)}</div>
          ${pastDeadline ? `<div class="warning-note" style="margin-top:10px">${icon("info")} 官方报名已经截止。如果系统还允许报，马上试；否则确认是否还能改到后面的场次。</div>` : ""}
        </div>
        <div class="card">
          <div class="section-label">${icon("clipboard")} 现在按顺序做</div>
          <div class="step-list">${steps}</div>
          <div class="booking-links">
            <a class="btn btn-primary btn-sm" href="${esc(content.idpDatesUrl)}" target="_blank" rel="noopener">${icon("external")} 打开 IDP 成都 A 类考位</a>
            <a class="btn btn-soft btn-sm" href="${esc(content.idpUrl)}" target="_blank" rel="noopener">${icon("external")} IDP 报名官网</a>
          </div>
        </div>
        <div class="card">
          <div class="section-label">${icon("compass")} 成都考点</div>
          <p class="sub"><b>IDP（首选）：</b><a href="${esc(content.idpCentreUrl)}" target="_blank" rel="noopener" style="color:var(--blue-deep);font-weight:800">${esc(content.idpCentreName)}</a><br><span class="tiny">${esc(content.idpAddress)}</span></p>
          <p class="sub" style="margin-top:9px"><b>BC/NEEA（备用）：</b></p>
          <div class="pill-wrap" style="margin-top:5px">${centres}</div>
          <p class="tiny" style="margin-top:9px">BC/NEEA 也使用独立报名入口；如果换到 BC，请到设置里同步改考试日和报名截止日，并以 NEEA 系统实时显示为准。BC 和 IDP 是两套报名入口，挑一个即可。</p>
        </div>
        <div class="card">
          <div class="section-label">${icon("info")} 官方规则与备选</div>
          <p class="sub">${esc(content.deadlineNote)}</p>
          <p class="sub" style="margin-top:8px">${esc(content.scheduleNote)}</p>
          <p class="sub" style="margin-top:9px"><b>如果 4/3 没位：</b>优先看 IDP 的 4/4、4/6、4/7 等日期；BC/NEEA 也可以作为备用。</p>
          <div class="pill-wrap" style="margin-top:8px">${fallback}</div>
          <p class="tiny" style="margin-top:8px">以 IDP 报名系统实时考位为准；选考位后请在 30 分钟内完成支付。官方规则与示例可查看 <a href="${esc(content.idpFaqUrl)}" target="_blank" rel="noopener" style="color:var(--blue-deep);font-weight:800">IDP 常见问题</a>。</p>
        </div>
        <div class="card">
          <div class="section-label">${icon("check")} 报名回执（可选，方便以后查看）</div>
          <div class="form-field" style="margin-top:0">
            <label for="booking-centre">你报的考点</label>
            <input id="booking-centre" type="text" value="${esc(savedCentre)}" placeholder="例如：IDP 成都武侯区考点" ${done ? "readonly" : ""} />
          </div>
          <div class="form-field">
            <label for="booking-session">你报的场次</label>
            <input id="booking-session" type="text" value="${esc(savedSession)}" placeholder="例如：4/3 下午场" ${done ? "readonly" : ""} />
          </div>
          <div class="form-field">
            <label for="booking-regno">报名号（可选）</label>
            <input id="booking-regno" type="text" value="${esc(savedRegNo)}" placeholder="报名确认邮件里的一串编号" ${done ? "readonly" : ""} />
          </div>
          ${done ? "" : `<label class="checkbox-row"><input type="checkbox" data-booking-check> <span>我已拿到报名确认 / 付款成功。</span></label>`}
        </div>
        ${done ? "" : `
          <div class="task-sticky-action">
            <div class="task-actions"><button class="btn btn-primary btn-block" type="button" data-booking-finish disabled>${icon("check")} 完成报名任务 <span style="font-size:12px;opacity:.86">+${task.coins} 金币</span></button></div>
          </div>`}
      </div>
    </div>`;

  const checkbox = root.querySelector("[data-booking-check]");
  const finishBtn = root.querySelector("[data-booking-finish]");
  checkbox?.addEventListener("change", () => {
    if (finishBtn) finishBtn.disabled = !checkbox.checked;
  });
  finishBtn?.addEventListener("click", () => {
    if (!checkbox?.checked) return;
    saveSubmission(task.id, {
      type: "booking", ref: task.ref, examDate: getState().setup.examDate, city: getState().setup.examCity,
      centre: root.querySelector("#booking-centre")?.value?.trim() || "",
      session: root.querySelector("#booking-session")?.value?.trim() || "",
      regNo: root.querySelector("#booking-regno")?.value?.trim() || ""
    });
    finishTask(root, task.id);
  });
  bindFinish(root, task);
}

// ---------- dispatcher ----------

export function renderTask(root, taskId) {
  cleanupTask();
  renderNonce += 1;
  if (root?.dataset) root.dataset.taskId = taskId;
  const task = getTask(taskId);
  if (!task) {
    root.innerHTML = `${topbar({ id: "", day: 1, title: "", type: "article", minutes: 0, coins: 0 }, false)}<div class="task-body"><div class="card"><h1>找不到这个任务</h1><p class="sub">回到今天重新选择吧。</p></div></div>`;
    return;
  }
  const submission = getSubmission(taskId);
  const done = isTaskDone(taskId);
  if (task.type === "words") {
    renderWords(root, task, submission, done);
    return;
  }
  const map = { listening: "listening", reading: "reading", writing: "writing", speaking: "speaking", vocab: "vocab", article: "articles", mock: "mocks", paper: "papers", booking: "booking" };
  const content = CONTENT[map[task.type]]?.[task.ref];
  if (!content) {
    root.innerHTML = `${topbar(task, done)}<div class="task-body"><div class="card"><h1>内容暂时不可用</h1><p class="sub">这个任务的题库没有找到，回到计划里换一个吧。</p></div></div>`;
    return;
  }
  switch (task.type) {
    case "article": renderArticle(root, task, content, submission, done); break;
    case "listening": renderListeningOrReading(root, task, content, submission, done, true); break;
    case "reading": renderListeningOrReading(root, task, content, submission, done, false); break;
    case "writing": renderWriting(root, task, content, submission, done); break;
    case "speaking": renderSpeaking(root, task, content, submission, done); break;
    case "vocab": renderVocab(root, task, content, submission, done); break;
    case "mock": renderMock(root, task, content, submission, done); break;
    case "paper": renderPaper(root, task, content, submission, done); break;
    case "booking": renderBooking(root, task, content, submission, done); break;
    default: root.innerHTML = `${topbar(task, done)}<div class="task-body"><div class="card"><h1>未知任务类型</h1></div></div>`;
  }
}
