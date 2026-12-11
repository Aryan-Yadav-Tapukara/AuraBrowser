const DOWNLOAD_URL = "https://github.com/Aryan-Yadav-Tapukara/AuraBrowser/releases/download/v1.0.0/AuraBrowser_Setup.exe";

(() => {
  // ---------------------------------------------------------------------------
  // 1. Download Links & Toast
  // ---------------------------------------------------------------------------
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3200);
  }

  document.querySelectorAll(".js-download-btn").forEach((btn) => {
    btn.setAttribute("href", DOWNLOAD_URL);
    btn.setAttribute("target", "_blank");
    btn.setAttribute("rel", "noopener");
    btn.addEventListener("click", () => {
      showToast("Starting AuraBrowser_Setup.exe download\u2026");
    });
  });

  // ---------------------------------------------------------------------------
  // 2. Lively Interactive Ambient Constellation Canvas & Cursor Glow
  // ---------------------------------------------------------------------------
  const canvas = document.getElementById("ambientCanvas");
  const cursorOrb = document.getElementById("cursorOrb");
  const pointer = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.35, active: false };

  window.addEventListener("pointermove", (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
    if (cursorOrb) {
      cursorOrb.style.left = `${e.clientX}px`;
      cursorOrb.style.top = `${e.clientY}px`;
    }
  });

  if (canvas) {
    const ctx = canvas.getContext("2d");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let nodes = [];

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 720 ? 28 : 54;
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.38,
        vy: (Math.random() - 0.5) * 0.38,
        r: 1.2 + Math.random() * 2.0,
        hue: Math.random() > 0.4 ? "99, 102, 241" : "139, 92, 246"
      }));
    }

    function drawAmbient() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!reducedMotion) {
          n.x += n.vx;
          n.y += n.vy;

          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 170 && dist > 1) {
              n.x -= (dx / dist) * 0.35;
              n.y -= (dy / dist) * 0.35;
            }
          }

          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${n.hue}, 0.55)`;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const d = Math.hypot(n.x - m.x, n.y - m.y);
          if (d < 135) {
            const alpha = (1 - d / 135) * 0.16;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(129, 140, 248, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      if (!reducedMotion) requestAnimationFrame(drawAmbient);
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    drawAmbient();
  }

  // ---------------------------------------------------------------------------
  // 3. Mobile Drawer & Scroll Reveal
  // ---------------------------------------------------------------------------
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener("click", () => {
      const open = mobileDrawer.classList.toggle("open");
      mobileMenuBtn.setAttribute("aria-expanded", String(open));
    });
    mobileDrawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // ---------------------------------------------------------------------------
  // 4. Dual Theme Switcher (Chapter 01)
  // ---------------------------------------------------------------------------
  const btnThemeDark = document.getElementById("btnThemeDark");
  const btnThemeLight = document.getElementById("btnThemeLight");
  const imgHomeDark = document.getElementById("imgHomeDark");
  const imgHomeLight = document.getElementById("imgHomeLight");
  const themeStage = document.getElementById("themeStage");
  const themeCaption = document.getElementById("themeCaption");

  function setPreviewTheme(mode) {
    const isDark = mode === "dark";
    btnThemeDark?.classList.toggle("active", isDark);
    btnThemeLight?.classList.toggle("active", !isDark);
    btnThemeDark?.setAttribute("aria-selected", String(isDark));
    btnThemeLight?.setAttribute("aria-selected", String(!isDark));
    imgHomeDark?.classList.toggle("active", isDark);
    imgHomeLight?.classList.toggle("active", !isDark);
    themeStage?.classList.toggle("light-glow", !isDark);
    if (themeCaption) {
      themeCaption.textContent = isDark ? "Dark Mode Preview" : "Light Mode Preview";
    }
  }

  btnThemeDark?.addEventListener("click", () => setPreviewTheme("dark"));
  btnThemeLight?.addEventListener("click", () => setPreviewTheme("light"));

  // ---------------------------------------------------------------------------
  // 5. Visual Stage Switches (Illustration <-> Real Screenshot)
  // ---------------------------------------------------------------------------
  document.querySelectorAll(".vt-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const parent = btn.closest(".view-toggle");
      parent?.querySelectorAll(".vt-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const showEl = document.getElementById(btn.dataset.show);
      const hideEl = document.getElementById(btn.dataset.hide);
      showEl?.classList.add("active");
      hideEl?.classList.remove("active");
    });
  });

  // ---------------------------------------------------------------------------
  // 6. Live Memory Animation (Chapter 02)
  // ---------------------------------------------------------------------------
  const ramBarAura = document.getElementById("ramBarAura");
  const ramBarEdge = document.getElementById("ramBarEdge");
  const auraRamNum = document.getElementById("auraRamNum");
  const edgeRamNum = document.getElementById("edgeRamNum");
  const btnReplayRam = document.getElementById("btnReplayRam");

  function animateRamBars() {
    if (!ramBarAura || !ramBarEdge || !auraRamNum || !edgeRamNum) return;
    ramBarAura.style.width = "0%";
    ramBarEdge.style.width = "0%";
    auraRamNum.textContent = "0.0 MB";
    edgeRamNum.textContent = "0.0 MB";

    requestAnimationFrame(() => {
      ramBarAura.style.width = "13.4%";
      ramBarEdge.style.width = "100%";
    });

    const start = performance.now();
    const duration = 850;
    function step(now) {
      const p = Math.min(1, (now - start) / duration);
      const ease = 1 - Math.pow(1 - p, 3);
      auraRamNum.textContent = `${(107.1 * ease).toFixed(1)} MB`;
      edgeRamNum.textContent = `${(799.7 * ease).toFixed(1)} MB`;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  btnReplayRam?.addEventListener("click", animateRamBars);

  // ---------------------------------------------------------------------------
  // 7. Interactive Sound Studio & Real-Time Audio Visualizer (Chapter 03)
  // ---------------------------------------------------------------------------
  const FREQS = [60, 150, 400, 1000, 2500, 6000, 12000, 16000];
  const FREQ_LABELS = ["60", "150", "400", "1k", "2.5k", "6k", "12k", "16k"];
  const FILTER_TYPES = [
    "lowshelf",
    "peaking",
    "peaking",
    "peaking",
    "peaking",
    "peaking",
    "peaking",
    "highshelf"
  ];
  const PRESETS = [
    [0, 0, 0, 0, 0, 0, 0, 0],
    [8, 6, 2, 0, 0, 1, 2, 2],
    [4, 3, -1, 0, 2, 4, 5, 4],
    [-3, -2, 2, 5, 6, 3, 1, 0],
    [6, 4, -1, 1, 3, 4, 5, 3],
    [-2, -1, 0, 1, 3, 6, 8, 8]
  ];

  let gainPercent = 100;
  let presetIndex = 4; // Movies
  let bands = [...PRESETS[4]];
  let customBands = [...PRESETS[4]];

  const gainSlider = document.getElementById("masterGainSlider");
  const gainReadout = document.getElementById("gainReadout");
  const presetPills = document.querySelectorAll("#presetPills .p-pill");
  const eqBandsGrid = document.getElementById("eqBandsGrid");
  const btnEqReset = document.getElementById("btnEqReset");
  const btnSynthToggle = document.getElementById("btnSynthToggle");
  const vizCanvas = document.getElementById("audioVizCanvas");

  const bandSliders = [];
  const bandLabels = [];

  if (eqBandsGrid) {
    FREQS.forEach((_, idx) => {
      const col = document.createElement("div");
      col.className = "eq-col";

      const dbSpan = document.createElement("span");
      dbSpan.className = "eq-db";

      const vwrap = document.createElement("div");
      vwrap.className = "eq-vwrap";

      const input = document.createElement("input");
      input.type = "range";
      input.min = "-12";
      input.max = "12";
      input.step = "1";
      input.className = "eq-vslider";
      input.value = String(bands[idx]);
      input.setAttribute("aria-label", `${FREQ_LABELS[idx]} Hz equalizer`);

      input.addEventListener("input", () => {
        bands[idx] = Number(input.value);
        customBands = [...bands];
        presetIndex = 6;
        syncEqUi();
        applyAudioNodes();
      });

      const freqSpan = document.createElement("span");
      freqSpan.className = "eq-freq";
      freqSpan.textContent = FREQ_LABELS[idx];

      vwrap.appendChild(input);
      col.appendChild(dbSpan);
      col.appendChild(vwrap);
      col.appendChild(freqSpan);
      eqBandsGrid.appendChild(col);

      bandSliders.push(input);
      bandLabels.push(dbSpan);
    });
  }

  function formatDb(v) {
    return v > 0 ? `+${v}` : `${v}`;
  }

  function syncEqUi() {
    if (gainSlider) gainSlider.value = String(gainPercent);
    if (gainReadout) {
      gainReadout.textContent = `${gainPercent}%`;
      gainReadout.classList.toggle("boosted", gainPercent > 100);
    }
    presetPills.forEach((pill) => {
      pill.classList.toggle("active", Number(pill.dataset.preset) === presetIndex);
    });
    bands.forEach((db, idx) => {
      if (bandSliders[idx]) bandSliders[idx].value = String(db);
      if (bandLabels[idx]) bandLabels[idx].textContent = formatDb(db);
    });
  }

  gainSlider?.addEventListener("input", () => {
    gainPercent = Number(gainSlider.value);
    syncEqUi();
    applyAudioNodes();
  });

  presetPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      presetIndex = Number(pill.dataset.preset);
      bands = presetIndex <= 5 ? [...PRESETS[presetIndex]] : [...customBands];
      syncEqUi();
      applyAudioNodes();
    });
  });

  btnEqReset?.addEventListener("click", () => {
    gainPercent = 100;
    presetIndex = 0;
    bands = [...PRESETS[0]];
    syncEqUi();
    applyAudioNodes();
  });

  let audioCtx = null;
  let eqFilters = [];
  let masterGainNode = null;
  let analyserNode = null;
  let freqData = null;
  let synthPlaying = false;
  let synthTimer = null;

  function ensureAudio() {
    if (audioCtx) return;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    audioCtx = new Ctx();

    eqFilters = FREQS.map((freq, idx) => {
      const f = audioCtx.createBiquadFilter();
      f.type = FILTER_TYPES[idx];
      f.frequency.value = freq;
      f.Q.value = 1.15;
      f.gain.value = bands[idx];
      return f;
    });

    masterGainNode = audioCtx.createGain();
    masterGainNode.gain.value = (gainPercent / 100) * 0.22;

    const compressor = audioCtx.createDynamicsCompressor();
    compressor.threshold.value = -1.5;
    compressor.knee.value = 6;
    compressor.ratio.value = 12;

    analyserNode = audioCtx.createAnalyser();
    analyserNode.fftSize = 64;
    freqData = new Uint8Array(analyserNode.frequencyBinCount);

    for (let i = 0; i < eqFilters.length - 1; i++) {
      eqFilters[i].connect(eqFilters[i + 1]);
    }
    eqFilters[eqFilters.length - 1].connect(masterGainNode);
    masterGainNode.connect(compressor);
    compressor.connect(analyserNode);
    analyserNode.connect(audioCtx.destination);
  }

  function applyAudioNodes() {
    if (!audioCtx) return;
    eqFilters.forEach((f, idx) => {
      f.gain.setTargetAtTime(bands[idx], audioCtx.currentTime, 0.02);
    });
    if (masterGainNode) {
      masterGainNode.gain.setTargetAtTime((gainPercent / 100) * 0.22, audioCtx.currentTime, 0.02);
    }
  }

  function triggerChord(step) {
    if (!audioCtx || !eqFilters.length) return;
    const chords = [
      [110.0, 220.0, 261.63, 329.63, 440.0],
      [87.31, 174.61, 220.0, 261.63, 349.23],
      [130.81, 196.0, 246.94, 329.63, 392.0],
      [98.0, 196.0, 246.94, 293.66, 392.0]
    ];
    const notes = chords[step % chords.length];
    const now = audioCtx.currentTime;
    notes.forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = i === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(i === 0 ? 0.26 : 0.12, now + 0.3);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 2.3);
      osc.connect(g);
      g.connect(eqFilters[0]);
      osc.start(now);
      osc.stop(now + 2.4);
    });
  }

  btnSynthToggle?.addEventListener("click", () => {
    ensureAudio();
    if (!audioCtx) {
      showToast("Audio demo is unavailable in this browser.");
      return;
    }
    if (audioCtx.state === "suspended") audioCtx.resume();

    synthPlaying = !synthPlaying;
    if (synthPlaying) {
      let step = 0;
      triggerChord(step++);
      synthTimer = setInterval(() => triggerChord(step++), 2100);
      btnSynthToggle.innerHTML =
        '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg><span>Stop Audio Demo</span>';
    } else {
      clearInterval(synthTimer);
      synthTimer = null;
      btnSynthToggle.innerHTML =
        '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"/></svg><span>Play Audio Demo</span>';
    }
  });

  // Real-time Visualizer Loop (reacts to AudioContext or EQ curve when idle)
  if (vizCanvas) {
    const vctx = vizCanvas.getContext("2d");
    const barCount = 24;
    function renderViz(time) {
      const w = vizCanvas.width;
      const h = vizCanvas.height;
      vctx.clearRect(0, 0, w, h);

      if (synthPlaying && analyserNode && freqData) {
        analyserNode.getByteFrequencyData(freqData);
      }

      const gap = 5;
      const barW = (w - gap * (barCount - 1)) / barCount;
      const gainScale = Math.max(0.25, Math.min(1.4, gainPercent / 100));

      for (let i = 0; i < barCount; i++) {
        const eqIdx = Math.min(7, Math.floor((i / barCount) * 8));
        const eqBoost = (bands[eqIdx] + 12) / 24;
        let norm;
        if (synthPlaying && freqData) {
          const bin = freqData[Math.min(freqData.length - 1, i)] / 255;
          norm = Math.min(1, (0.14 + bin * 0.9) * (0.65 + eqBoost * 0.45));
        } else {
          const wave = 0.5 + 0.5 * Math.sin(time * 0.0025 + i * 0.45);
          norm = Math.min(1, (0.18 + wave * 0.35 + eqBoost * 0.35) * gainScale * 0.72);
        }

        const bh = Math.max(4, norm * (h - 6));
        const x = i * (barW + gap);
        const y = h - bh;

        const grad = vctx.createLinearGradient(0, y, 0, h);
        grad.addColorStop(0, "#A78BFA");
        grad.addColorStop(1, "#6366F1");
        vctx.fillStyle = grad;

        vctx.beginPath();
        if (typeof vctx.roundRect === "function") {
          vctx.roundRect(x, y, barW, bh, 4);
        } else {
          vctx.rect(x, y, barW, bh);
        }
        vctx.fill();
      }
      requestAnimationFrame(renderViz);
    }
    requestAnimationFrame(renderViz);
  }

  syncEqUi();

  // ---------------------------------------------------------------------------
  // 8. Interactive Ad Shield Simulator (Chapter 04)
  // ---------------------------------------------------------------------------
  const btnAdblockToggle = document.getElementById("btnAdblockToggle");
  const btnAdblockGear = document.getElementById("btnAdblockGear");
  const adblockStatusText = document.getElementById("adblockStatusText");
  const adblockPagePreview = document.getElementById("adblockPagePreview");
  const previewBadge = document.getElementById("previewBadge");
  let shieldOn = true;

  btnAdblockToggle?.addEventListener("click", () => {
    shieldOn = !shieldOn;
    btnAdblockToggle.classList.toggle("on", shieldOn);
    btnAdblockToggle.setAttribute("aria-checked", String(shieldOn));
    adblockPagePreview?.classList.toggle("shielded", shieldOn);
    if (adblockStatusText) {
      adblockStatusText.textContent = shieldOn ? "Active & Protecting" : "Paused";
      adblockStatusText.classList.toggle("paused", !shieldOn);
    }
    if (previewBadge) {
      previewBadge.textContent = shieldOn ? "Distractions Blocked" : "Ads Visible";
    }
  });

  btnAdblockGear?.addEventListener("click", () => {
    showToast("Opens full Ad Blocker settings inside AuraBrowser.");
  });

  // ---------------------------------------------------------------------------
  // 9. Everyday Essentials Interactive Tabs (Chapter 05)
  // ---------------------------------------------------------------------------
  const ESSENTIALS = {
    shortcuts: {
      title: "Editable Start-Page Shortcuts",
      desc: "Pin your favorite websites right on the home screen. Add new cards, edit URLs, or remove defaults anytime.",
      html: `
        <div class="demo-shortcuts">
          <div class="demo-tile"><span class="demo-badge" style="background:#4338CA">YO</span><span>YouTube</span></div>
          <div class="demo-tile"><span class="demo-badge" style="background:#991B1B">GI</span><span>GitHub</span></div>
          <div class="demo-tile"><span class="demo-badge" style="background:#0369A1">GO</span><span>Google</span></div>
          <div class="demo-tile" style="border-style:dashed;color:#818CF8"><span class="demo-badge" style="background:rgba(99,102,241,0.2);color:#818CF8">+</span><span>Add New</span></div>
        </div>`
    },
    downloads: {
      title: "Live Downloads & Quick History",
      desc: "Pause, resume, or open saved files cleanly from the toolbar — and jump back to recent pages in one click.",
      html: `
        <div class="demo-list">
          <div class="demo-row"><span>AuraBrowser_Setup.exe</span><div class="demo-progress"><span style="width:82%"></span></div></div>
          <div class="demo-row"><span>project-assets.zip</span><span style="color:#10B981">Completed</span></div>
          <div class="demo-row"><span>youtube.com — Music Mix</span><span style="color:#818CF8">Just now</span></div>
        </div>`
    },
    fullscreen: {
      title: "True Edge-to-Edge Cinema Fullscreen",
      desc: "Clicking fullscreen on any video smoothly hides the top bar so your entire monitor becomes a distraction-free theater.",
      html: `
        <div class="demo-theater">
          <span style="font-size:1.4rem">⛶</span>
          <span>100% Edge-to-Edge Video Playback</span>
          <span style="font-size:0.78rem;color:#A1A1B5">Top bar hides automatically • Esc to exit</span>
        </div>`
    },
    sleeper: {
      title: "Smart Tab Sleeper & Single Instance",
      desc: "Idle background tabs gently pause to save RAM while audio tabs keep playing — and opening links from outside reuses your active window.",
      html: `
        <div class="demo-list">
          <div class="demo-row"><span>Active Tab — Music Stream</span><span style="color:#10B981">Awake &amp; Playing</span></div>
          <div class="demo-row"><span>Background Docs Tab</span><span style="color:#818CF8">Sleeping • 0% CPU</span></div>
          <div class="demo-row"><span>Research Tab</span><span style="color:#818CF8">Sleeping • Trimmed</span></div>
        </div>`
    }
  };

  const essTitle = document.getElementById("essTitle");
  const essDesc = document.getElementById("essDesc");
  const essDemo = document.getElementById("essDemo");
  const essTabs = document.querySelectorAll(".ess-tab");

  function setEssentialTab(key) {
    const data = ESSENTIALS[key];
    if (!data) return;
    essTabs.forEach((t) => t.classList.toggle("active", t.dataset.tab === key));
    if (essTitle) essTitle.textContent = data.title;
    if (essDesc) essDesc.textContent = data.desc;
    if (essDemo) essDemo.innerHTML = data.html;
  }

  essTabs.forEach((tab) => {
    tab.addEventListener("click", () => setEssentialTab(tab.dataset.tab));
  });
  setEssentialTab("shortcuts");

  // ---------------------------------------------------------------------------
  // 10. Glassmorphic Lightbox Modal
  // ---------------------------------------------------------------------------
  const lightbox = document.getElementById("lightbox");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");

  function openLightbox(src, alt, caption) {
    if (!lightbox || !lightboxImg || !lightboxCaption) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    lightboxCaption.textContent = caption || alt || "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".js-zoomable").forEach((img) => {
    img.addEventListener("click", () => {
      openLightbox(img.src, img.alt, img.dataset.caption);
    });
  });

  lightboxBackdrop?.addEventListener("click", closeLightbox);
  lightboxClose?.addEventListener("click", closeLightbox);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox?.classList.contains("open")) {
      closeLightbox();
    }
  });
})();
