import {
  AUTO_PATTERN_PROFILES,
  MASK_PRESETS,
  MASK_TOKENS,
  analyzeStrength,
  generateAutoPattern,
  generateFromMask,
  generateFromUserText,
  generateOnePassword,
  generateTextCombo,
  splitGraphemes,
} from "./engine.js";

const STORAGE_KEYS = {
  history: "keyweave_history_v1",
  theme: "keyweave_theme_v1",
};

const MAX_HISTORY = 150;

const MODE_LABELS = {
  auto: "Auto Pattern",
  onepass: "1Password",
  text: "From User Text",
  mask: "Pattern Mask",
};

const state = {
  mode: "auto",
  autoProfile: "balanced",
  currentAutoMask: "",
  onePassType: "memorable",
  textSubmode: "combo",
  currentPassword: "",
  currentPatternLabel: "",
  outputMasked: false,
  revealAllHistory: false,
  revealedIds: new Set(),
  history: [],
  textHistoryTimer: null,
};

const el = (id) => document.getElementById(id);

function loadPersistedState() {
  try {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
    if (savedTheme === "light" || savedTheme === "dark") {
      document.documentElement.setAttribute("data-theme", savedTheme);
    }
  } catch {
    // Ignore storage errors
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEYS.history);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        state.history = parsed;
      }
    }
  } catch {
    state.history = [];
  }
}

function saveHistory() {
  try {
    localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(state.history));
  } catch {
    // Ignore quota errors
  }
}

let toastTimer = null;
function showToast(message) {
  const toast = el("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
}

async function copyToClipboard(text, label = "Password copied to clipboard") {
  if (!text) return;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        showToast(label);
        return;
      } catch {
        // Fall through to execCommand fallback on file://
      }
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    showToast(ok ? label : "Copy failed — select and press Ctrl+C");
  } catch {
    showToast("Copy failed — select and press Ctrl+C");
  }
}

function renderColoredPassword(container, password, masked) {
  container.textContent = "";
  container.classList.toggle("is-masked", masked);

  if (!password) {
    container.textContent = "—";
    return;
  }

  if (masked) {
    container.textContent = "•".repeat(Math.min(password.length, 36));
    return;
  }

  const frag = document.createDocumentFragment();
  for (const g of splitGraphemes(password)) {
    const span = document.createElement("span");
    if (/^[A-Z]$/.test(g)) span.className = "ch-upper";
    else if (/^[a-z]$/.test(g)) span.className = "ch-lower";
    else if (/^[0-9]$/.test(g)) span.className = "ch-digit";
    else if (/^\p{L}/u.test(g)) span.className = "ch-unicode";
    else span.className = "ch-symbol";
    span.textContent = g;
    frag.appendChild(span);
  }
  container.appendChild(frag);
}

function updateStrengthUI(password) {
  const info = analyzeStrength(password);
  const fill = el("strengthFill");
  fill.style.width = `${info.score}%`;
  fill.className = `strength-fill tier-${info.tier}`;

  el("strengthLabel").textContent = info.label;
  el("entropyMetric").textContent = `${info.entropyBits} bits`;
  el("crackTimeMetric").textContent = `Crack: ${info.crackTime}`;
  el("lengthMetric").textContent = `${info.counts.length} chars`;
  const uniPart = info.counts.unicode > 0 ? ` · ${info.counts.unicode} Unicode` : "";
  el("breakdownMetric").textContent =
    `${info.counts.upper} Upper · ${info.counts.lower} Lower · ${info.counts.digits} Digit · ${info.counts.symbols} Sym${uniPart}`;
}

async function generateOne(options = { recordHistory: true }) {
  const { recordHistory = true } = options;
  let password = "";
  let patternLabel = "";
  let meta = {};

  try {
    const quickComboText = el("quickComboTextInput").value.trim();

    if (state.mode !== "text" && quickComboText) {
      const comboStyle = el("quickComboStyleSelect").value;
      let patternAddon = "";
      let effectiveStyle = comboStyle;

      if (state.mode === "auto") {
        const rotate = el("autoRotateToggle").checked;
        const excludeAmbiguous = el("autoExcludeAmbiguous").checked;
        if (rotate || !state.currentAutoMask) {
          const autoRes = generateAutoPattern({ profile: state.autoProfile, excludeAmbiguous });
          state.currentAutoMask = autoRes.mask;
        }
        el("autoMaskPreview").textContent = state.currentAutoMask;
        patternAddon = state.currentAutoMask;
      } else if (state.mode === "mask") {
        patternAddon = el("maskInput").value.trim();
      } else if (state.mode === "onepass" && state.onePassType === "memorable" && comboStyle === "auto-mix") {
        effectiveStyle = "passphrase-combo";
      }

      const comboRes = generateTextCombo(quickComboText, {
        comboStyle: effectiveStyle,
        patternAddon,
        excludeAmbiguous: el("autoExcludeAmbiguous").checked || el("maskExcludeAmbiguous").checked,
      });

      password = comboRes.password;
      patternLabel = `${quickComboText} + ${patternAddon || comboRes.comboType}`;
      meta = { quickComboText, comboStyle: effectiveStyle, mask: patternAddon || undefined };

      state.currentPassword = password;
      state.currentPatternLabel = patternLabel;
      el("activeModeBadge").textContent = `Combo · ${MODE_LABELS[state.mode]}`;
      el("activePatternDisplay").textContent = patternLabel;
      renderColoredPassword(el("passwordOutput"), password, state.outputMasked);
      updateStrengthUI(password);

      if (recordHistory && el("saveHistoryToggle").checked && password) {
        addHistoryEntry({ password, mode: "text", pattern: patternLabel, meta });
      }
      return password;
    }

    if (state.mode === "auto") {
      const rotate = el("autoRotateToggle").checked;
      const excludeAmbiguous = el("autoExcludeAmbiguous").checked;

      if (rotate || !state.currentAutoMask) {
        const res = generateAutoPattern({ profile: state.autoProfile, excludeAmbiguous });
        state.currentAutoMask = res.mask;
        password = res.password;
      } else {
        password = generateFromMask(state.currentAutoMask, { excludeAmbiguous });
      }

      el("autoMaskPreview").textContent = state.currentAutoMask;
      patternLabel = state.currentAutoMask;
      meta = { autoProfile: state.autoProfile, mask: state.currentAutoMask };
    } else if (state.mode === "onepass") {
      const res = generateOnePassword({
        type: state.onePassType,
        wordCount: Number(el("opWordCountRange").value),
        separator: el("opSeparatorSelect").value,
        capitalize: el("opCapitalizeSelect").value,
        wordPool: el("opWordPoolSelect").value,
        length: Number(el("opRandomLengthRange").value),
        numbers: el("opNumbersToggle").checked,
        symbols: el("opSymbolsToggle").checked,
        easyToRead: el("opEasyReadToggle").checked,
        pinLength: Number(el("opPinLengthRange").value),
      });
      password = res.password;
      patternLabel = res.patternLabel;
      meta = { onePassType: state.onePassType };
    } else if (state.mode === "text") {
      const userText = el("userTextInput").value;
      const context = el("userContextInput").value;

      if (!userText.trim()) {
        state.currentPassword = "";
        state.currentPatternLabel = "Enter text to generate";
        el("activeModeBadge").textContent = MODE_LABELS[state.mode];
        el("activePatternDisplay").textContent = state.currentPatternLabel;
        renderColoredPassword(el("passwordOutput"), "", state.outputMasked);
        updateStrengthUI("");
        return null;
      }

      const res = await generateFromUserText({
        text: userText,
        mode: state.textSubmode,
        context,
        comboStyle: el("comboStyleSelect").value,
        extractMode: el("textExtractSelect").value,
        leetLevel: state.textSubmode === "combo" ? el("comboLeetSelect").value : el("textLeetSelect").value,
        caseMode: el("textCaseSelect").value,
        appendPattern: el("textAppendMaskInput").value,
        deriveTarget: el("deriveTargetSelect").value,
        deriveLength: Number(el("deriveLengthRange").value),
        deriveMask: el("deriveMaskInput").value,
      });

      password = res.password;
      patternLabel = context.trim() ? `${context.trim()} · ${res.patternLabel}` : res.patternLabel;
      meta = { context: context.trim(), textSubmode: state.textSubmode };
    } else if (state.mode === "mask") {
      const mask = el("maskInput").value.trim() || "Ulll-dddd-SSll";
      const excludeAmbiguous = el("maskExcludeAmbiguous").checked;
      password = generateFromMask(mask, { excludeAmbiguous });
      patternLabel = mask;
      meta = { mask };
    }

    state.currentPassword = password;
    state.currentPatternLabel = patternLabel;

    el("activeModeBadge").textContent = MODE_LABELS[state.mode];
    el("activePatternDisplay").textContent = patternLabel;
    renderColoredPassword(el("passwordOutput"), password, state.outputMasked);
    updateStrengthUI(password);

    if (recordHistory && el("saveHistoryToggle").checked && password) {
      addHistoryEntry({ password, mode: state.mode, pattern: patternLabel, meta });
    }

    return password;
  } catch (err) {
    showToast(err.message || "Could not generate password");
    return null;
  }
}

function addHistoryEntry({ password, mode, pattern, meta }) {
  if (state.history.length > 0 && state.history[0].password === password && state.history[0].mode === mode) {
    return;
  }

  const strength = analyzeStrength(password);
  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    password,
    mode,
    pattern,
    meta,
    entropyBits: strength.entropyBits,
    strengthLabel: strength.label,
    pinned: false,
    createdAt: Date.now(),
  };

  state.history.unshift(entry);

  if (state.history.length > MAX_HISTORY) {
    const pinned = state.history.filter((h) => h.pinned);
    const unpinned = state.history.filter((h) => !h.pinned).slice(0, Math.max(0, MAX_HISTORY - pinned.length));
    state.history = [...pinned, ...unpinned].sort((a, b) => b.createdAt - a.createdAt);
  }

  saveHistory();
  renderHistory();
}

function formatTimestamp(ts) {
  const d = new Date(ts);
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

function renderHistory() {
  const list = el("historyList");
  const empty = el("historyEmptyState");
  const query = el("historySearchInput").value.trim().toLowerCase();
  const modeFilter = el("historyModeFilter").value;

  el("historyCountBadge").textContent = String(state.history.length);

  const filtered = state.history.filter((item) => {
    if (modeFilter === "pinned" && !item.pinned) return false;
    if (modeFilter !== "all" && modeFilter !== "pinned" && item.mode !== modeFilter) return false;
    if (query) {
      const hay = `${item.mode} ${item.pattern} ${item.strengthLabel}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  filtered.sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    return b.createdAt - a.createdAt;
  });

  list.textContent = "";
  if (filtered.length === 0) {
    empty.classList.remove("hidden");
    return;
  }
  empty.classList.add("hidden");

  const frag = document.createDocumentFragment();
  for (const item of filtered) {
    const li = document.createElement("li");
    li.className = `history-item${item.pinned ? " is-pinned" : ""}`;

    const top = document.createElement("div");
    top.className = "history-top";

    const pwSpan = document.createElement("span");
    const isVisible = state.revealAllHistory || state.revealedIds.has(item.id);
    pwSpan.className = `history-pw${isVisible ? "" : " masked"}`;
    pwSpan.textContent = isVisible ? item.password : "•".repeat(Math.min(item.password.length, 20));
    top.appendChild(pwSpan);

    const actions = document.createElement("div");
    actions.className = "history-actions";

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "mini-btn";
    copyBtn.textContent = "Copy";
    copyBtn.addEventListener("click", () => copyToClipboard(item.password));

    const eyeBtn = document.createElement("button");
    eyeBtn.type = "button";
    eyeBtn.className = "mini-btn";
    eyeBtn.textContent = isVisible ? "Hide" : "Show";
    eyeBtn.addEventListener("click", () => {
      if (state.revealedIds.has(item.id)) state.revealedIds.delete(item.id);
      else state.revealedIds.add(item.id);
      renderHistory();
    });

    const pinBtn = document.createElement("button");
    pinBtn.type = "button";
    pinBtn.className = `mini-btn${item.pinned ? " pinned" : ""}`;
    pinBtn.textContent = item.pinned ? "★" : "☆";
    pinBtn.title = item.pinned ? "Unpin" : "Pin";
    pinBtn.addEventListener("click", () => {
      item.pinned = !item.pinned;
      saveHistory();
      renderHistory();
    });

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "mini-btn";
    delBtn.textContent = "×";
    delBtn.title = "Delete entry";
    delBtn.addEventListener("click", () => {
      state.history = state.history.filter((h) => h.id !== item.id);
      state.revealedIds.delete(item.id);
      saveHistory();
      renderHistory();
    });

    actions.append(copyBtn, eyeBtn, pinBtn, delBtn);
    top.appendChild(actions);

    const metaRow = document.createElement("div");
    metaRow.className = "history-meta";

    const tags = document.createElement("div");
    tags.className = "history-tags";

    const modeTag = document.createElement("span");
    modeTag.className = "tag-pill";
    modeTag.textContent = MODE_LABELS[item.mode] || item.mode;

    const patternTag = document.createElement("span");
    patternTag.className = "tag-pill";
    patternTag.title = item.pattern;
    patternTag.textContent = item.pattern;

    const strengthTag = document.createElement("span");
    strengthTag.className = "tag-pill";
    strengthTag.textContent = `${item.entropyBits}b · ${item.strengthLabel}`;

    tags.append(modeTag, patternTag, strengthTag);

    if ((item.mode === "mask" || item.mode === "auto") && item.meta?.mask) {
      const reuseBtn = document.createElement("button");
      reuseBtn.type = "button";
      reuseBtn.className = "mini-btn";
      reuseBtn.textContent = "Use Mask";
      reuseBtn.addEventListener("click", () => {
        el("maskInput").value = item.meta.mask;
        switchMode("mask");
      });
      tags.appendChild(reuseBtn);
    }

    const timeSpan = document.createElement("span");
    timeSpan.textContent = formatTimestamp(item.createdAt);

    metaRow.append(tags, timeSpan);
    li.append(top, metaRow);
    frag.appendChild(li);
  }

  list.appendChild(frag);
}

function switchMode(mode) {
  state.mode = mode;
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    const active = btn.dataset.mode === mode;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  document.querySelectorAll(".mode-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `panel-${mode}`);
  });
  generateOne({ recordHistory: mode !== "text" });
}

function buildStaticUI() {
  const profileGrid = el("autoProfileGrid");
  for (const prof of AUTO_PATTERN_PROFILES) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `profile-card${prof.id === state.autoProfile ? " active" : ""}`;
    btn.dataset.profile = prof.id;

    const strong = document.createElement("strong");
    strong.textContent = prof.name;
    const span = document.createElement("span");
    span.textContent = prof.desc;

    btn.append(strong, span);
    btn.addEventListener("click", () => {
      state.autoProfile = prof.id;
      state.currentAutoMask = "";
      profileGrid.querySelectorAll(".profile-card").forEach((c) => {
        c.classList.toggle("active", c.dataset.profile === prof.id);
      });
      generateOne({ recordHistory: true });
    });
    profileGrid.appendChild(btn);
  }

  const tokenPalette = el("tokenPalette");
  for (const tok of MASK_TOKENS) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "token-btn";
    btn.title = `${tok.label}: ${tok.desc}`;

    const code = document.createElement("code");
    code.textContent = tok.token;
    const label = document.createElement("span");
    label.textContent = tok.label;

    btn.append(code, label);
    btn.addEventListener("click", () => {
      const input = el("maskInput");
      const start = input.selectionStart ?? input.value.length;
      const end = input.selectionEnd ?? input.value.length;
      const insertVal = tok.token === "{txt}" ? "{text}" : tok.token;
      input.value = input.value.slice(0, start) + insertVal + input.value.slice(end);
      input.focus();
      input.setSelectionRange(start + insertVal.length, start + insertVal.length);
      if (el("autoRegenToggle").checked) generateOne({ recordHistory: false });
    });
    tokenPalette.appendChild(btn);
  }

  const presetGrid = el("maskPresetGrid");
  for (const preset of MASK_PRESETS) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "preset-card";

    const strong = document.createElement("strong");
    strong.textContent = preset.name;
    const code = document.createElement("code");
    code.textContent = preset.mask;

    btn.append(strong, code);
    btn.addEventListener("click", () => {
      el("maskInput").value = preset.mask;
      presetGrid.querySelectorAll(".preset-card").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      generateOne({ recordHistory: true });
    });
    presetGrid.appendChild(btn);
  }
}

async function generateBatch() {
  const drawer = el("batchDrawer");
  const list = el("batchList");
  list.textContent = "";
  drawer.classList.remove("hidden");

  const items = [];
  for (let i = 0; i < 5; i++) {
    const pw = await generateOne({ recordHistory: i === 0 });
    if (pw) items.push(pw);
  }

  for (const pw of items) {
    const li = document.createElement("li");
    li.className = "batch-item";
    const code = document.createElement("code");
    code.textContent = pw;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mini-btn";
    btn.textContent = "Copy";
    btn.addEventListener("click", () => copyToClipboard(pw));
    li.append(code, btn);
    list.appendChild(li);
  }

  drawer.dataset.items = items.join("\n");
}

function scheduleTextAutoGenerate(targetMode = state.mode) {
  generateOne({ recordHistory: false });
  clearTimeout(state.textHistoryTimer);
  state.textHistoryTimer = setTimeout(() => {
    if (state.currentPassword && el("saveHistoryToggle").checked) {
      addHistoryEntry({
        password: state.currentPassword,
        mode: targetMode === "text" || el("quickComboTextInput").value.trim() ? "text" : state.mode,
        pattern: state.currentPatternLabel,
        meta: { context: el("userContextInput").value.trim(), textSubmode: state.textSubmode },
      });
    }
  }, 1100);
}

function bindEvents() {
  el("themeToggle").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(STORAGE_KEYS.theme, next);
    } catch {
      // Ignore
    }
  });

  el("generateBtn").addEventListener("click", () => generateOne({ recordHistory: true }));
  el("copyMainBtn").addEventListener("click", () => {
    if (state.currentPassword) {
      if (el("saveHistoryToggle").checked) {
        addHistoryEntry({
          password: state.currentPassword,
          mode: el("quickComboTextInput").value.trim() ? "text" : state.mode,
          pattern: state.currentPatternLabel,
          meta: state.mode === "auto" ? { mask: state.currentAutoMask } : {},
        });
      }
      copyToClipboard(state.currentPassword);
    }
  });
  el("passwordOutput").addEventListener("click", () => {
    if (state.currentPassword) copyToClipboard(state.currentPassword);
  });

  el("toggleMaskOutput").addEventListener("click", () => {
    state.outputMasked = !state.outputMasked;
    el("toggleMaskOutput").textContent = state.outputMasked ? "Show" : "Hide";
    renderColoredPassword(el("passwordOutput"), state.currentPassword, state.outputMasked);
  });

  el("batchBtn").addEventListener("click", generateBatch);
  el("closeBatchBtn").addEventListener("click", () => el("batchDrawer").classList.add("hidden"));
  el("copyAllBatchBtn").addEventListener("click", () => {
    const text = el("batchDrawer").dataset.items || "";
    if (text) copyToClipboard(text, "Copied all 5 variations");
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchMode(btn.dataset.mode));
  });

  // Auto Pattern controls
  el("customizeAutoMaskBtn").addEventListener("click", () => {
    if (state.currentAutoMask) {
      el("maskInput").value = state.currentAutoMask;
      switchMode("mask");
    }
  });
  ["autoRotateToggle", "autoExcludeAmbiguous"].forEach((id) => {
    el(id).addEventListener("change", () => {
      if (el("autoRegenToggle").checked) generateOne({ recordHistory: false });
    });
  });

  // 1Password Style controls
  document.querySelectorAll(".onepass-type-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.onePassType = btn.dataset.optype;
      document.querySelectorAll(".onepass-type-btn").forEach((b) => b.classList.toggle("active", b === btn));
      el("op-memorable").classList.toggle("hidden", state.onePassType !== "memorable");
      el("op-random").classList.toggle("hidden", state.onePassType !== "random");
      el("op-pin").classList.toggle("hidden", state.onePassType !== "pin");
      generateOne({ recordHistory: true });
    });
  });

  el("opWordCountRange").addEventListener("input", (e) => {
    el("opWordCountVal").textContent = `${e.target.value} words`;
    if (el("autoRegenToggle").checked) generateOne({ recordHistory: false });
  });
  ["opSeparatorSelect", "opCapitalizeSelect", "opWordPoolSelect"].forEach((id) => {
    el(id).addEventListener("change", () => {
      if (el("autoRegenToggle").checked) generateOne({ recordHistory: false });
    });
  });

  el("opRandomLengthRange").addEventListener("input", (e) => {
    el("opRandomLengthVal").textContent = e.target.value;
    if (el("autoRegenToggle").checked) generateOne({ recordHistory: false });
  });
  ["opNumbersToggle", "opSymbolsToggle", "opEasyReadToggle"].forEach((id) => {
    el(id).addEventListener("change", () => {
      if (el("autoRegenToggle").checked) generateOne({ recordHistory: false });
    });
  });

  el("opPinLengthRange").addEventListener("input", (e) => {
    el("opPinLengthVal").textContent = `${e.target.value} digits`;
    if (el("autoRegenToggle").checked) generateOne({ recordHistory: false });
  });
  document.querySelectorAll("[data-pinlen]").forEach((btn) => {
    btn.addEventListener("click", () => {
      el("opPinLengthRange").value = btn.dataset.pinlen;
      el("opPinLengthVal").textContent = `${btn.dataset.pinlen} digits`;
      if (el("autoRegenToggle").checked) generateOne({ recordHistory: true });
    });
  });

  // Quick User Text Combo Bar
  el("quickComboTextInput").addEventListener("input", () => {
    const val = el("quickComboTextInput").value;
    el("clearQuickComboBtn").classList.toggle("hidden", !val.trim());
    if (val.trim()) el("userTextInput").value = val;
    scheduleTextAutoGenerate("text");
  });
  el("quickComboStyleSelect").addEventListener("change", () => {
    el("comboStyleSelect").value = el("quickComboStyleSelect").value;
    if (el("quickComboTextInput").value.trim()) generateOne({ recordHistory: true });
  });
  el("clearQuickComboBtn").addEventListener("click", () => {
    el("quickComboTextInput").value = "";
    el("clearQuickComboBtn").classList.add("hidden");
    generateOne({ recordHistory: false });
  });

  // From User Text tab controls
  ["userTextInput", "userContextInput"].forEach((id) => {
    el(id).addEventListener("input", () => {
      if (id === "userTextInput") {
        el("quickComboTextInput").value = el("userTextInput").value;
        el("clearQuickComboBtn").classList.toggle("hidden", !el("userTextInput").value.trim());
      }
      scheduleTextAutoGenerate("text");
    });
  });
  [
    "comboStyleSelect",
    "comboLeetSelect",
    "textExtractSelect",
    "textLeetSelect",
    "textCaseSelect",
    "deriveTargetSelect",
  ].forEach((id) => {
    el(id).addEventListener("change", () => {
      if (id === "comboStyleSelect") {
        el("quickComboStyleSelect").value = el("comboStyleSelect").value;
      }
      if (id === "deriveTargetSelect") {
        const target = el("deriveTargetSelect").value;
        el("deriveLengthGroup").classList.toggle("hidden", target !== "random");
        el("deriveMaskGroup").classList.toggle("hidden", target !== "mask");
      }
      scheduleTextAutoGenerate("text");
    });
  });

  el("textAppendMaskInput").addEventListener("input", () => scheduleTextAutoGenerate("text"));
  el("deriveMaskInput").addEventListener("input", () => scheduleTextAutoGenerate("text"));
  el("deriveLengthRange").addEventListener("input", (e) => {
    el("deriveLengthVal").textContent = e.target.value;
    scheduleTextAutoGenerate("text");
  });

  document.querySelectorAll("[data-textmode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.textSubmode = btn.dataset.textmode;
      document.querySelectorAll("[data-textmode]").forEach((b) => b.classList.toggle("active", b === btn));
      el("textComboOptions").classList.toggle("hidden", state.textSubmode !== "combo");
      el("textStylizeOptions").classList.toggle("hidden", state.textSubmode !== "stylize");
      el("textDeriveOptions").classList.toggle("hidden", state.textSubmode !== "derive");
      scheduleTextAutoGenerate("text");
    });
  });

  // Mask controls
  el("maskInput").addEventListener("input", () => {
    if (el("autoRegenToggle").checked) generateOne({ recordHistory: false });
  });
  el("clearMaskBtn").addEventListener("click", () => {
    el("maskInput").value = "";
    el("maskInput").focus();
  });
  el("maskExcludeAmbiguous").addEventListener("change", () => {
    if (el("autoRegenToggle").checked) generateOne({ recordHistory: false });
  });

  // History controls
  el("historySearchInput").addEventListener("input", renderHistory);
  el("historyModeFilter").addEventListener("change", renderHistory);
  el("revealAllHistoryBtn").addEventListener("click", () => {
    state.revealAllHistory = !state.revealAllHistory;
    el("revealAllHistoryBtn").textContent = state.revealAllHistory ? "Mask" : "Reveal";
    renderHistory();
  });

  el("clearHistoryBtn").addEventListener("click", () => {
    const pinnedOnly = state.history.filter((h) => h.pinned);
    if (pinnedOnly.length === state.history.length && state.history.length > 0) {
      showToast("All remaining items are pinned");
      return;
    }
    state.history = pinnedOnly;
    saveHistory();
    renderHistory();
    showToast("Cleared unpinned history");
  });

  el("exportHistoryBtn").addEventListener("click", () => {
    if (state.history.length === 0) {
      showToast("No history to export");
      return;
    }
    const payload = JSON.stringify(state.history, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `keyweave-history-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Exported history JSON");
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      generateOne({ recordHistory: true });
    }
  });
}

function init() {
  loadPersistedState();
  buildStaticUI();
  bindEvents();
  renderHistory();
  generateOne({ recordHistory: true });
}

init();
