/**
 * Lightweight progressive-enhancement interactions for Engineering Notes (Wave 2B).
 * Strictly preserves 100% static legibility when JS is disabled and zero motion under prefers-reduced-motion.
 */

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

async function copyText(text: string): Promise<boolean> {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return fallbackCopy(text);
    }
  }
  return fallbackCopy(text);
}

function fallbackCopy(text: string): boolean {
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    ta.style.pointerEvents = 'none';
    document.body.appendChild(ta);
    ta.select();
    const doc = document as Document & { execCommand?: (cmd: string) => boolean };
    const ok = typeof doc.execCommand === 'function' ? doc.execCommand('copy') : false;
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

/* 1. Mobile Navigation Drawer */
function initMobileNav() {
  const toggle = document.getElementById('mobile-menu-toggle');
  const panel = document.getElementById('mobile-nav') as (HTMLElement & { inert: boolean }) | null;
  const label = document.getElementById('mobile-menu-label');
  if (!toggle || !panel || !label) return;

  const openLabel = toggle.getAttribute('data-open-label') || 'Menu';
  const closeLabel = toggle.getAttribute('data-close-label') || 'Close';
  const openAria = toggle.getAttribute('data-open-aria') || 'Open navigation menu';
  const closeAria = toggle.getAttribute('data-close-aria') || 'Close navigation menu';

  const setOpen = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? closeAria : openAria);
    label.textContent = open ? closeLabel : openLabel;
    panel.hidden = !open;
    panel.inert = !open;
  };

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  panel.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
}

/* 2. Global Command Palette (⌘K / Ctrl+K) */
function initCommandPalette() {
  const dialog = document.getElementById('cmdk-dialog') as HTMLDialogElement | null;
  const input = document.getElementById('cmdk-input') as HTMLInputElement | null;
  const emptyEl = document.getElementById('cmdk-empty');
  const statusEl = document.getElementById('cmdk-status');
  if (!dialog || !input) return;

  const items = Array.from(dialog.querySelectorAll<HTMLButtonElement>('[data-cmdk-item]'));
  const defaultStatus = statusEl?.textContent || '';
  const email = dialog.getAttribute('data-email') || '';
  const copiedMsg = dialog.getAttribute('data-copied-msg') || 'Copied ✓';
  let lastTrigger: HTMLElement | null = null;

  const visibleItems = () => items.filter((item) => !item.hidden);

  const setActive = (targetIndex: number) => {
    const visible = visibleItems();
    items.forEach((it) => {
      it.classList.remove('is-active');
      it.setAttribute('aria-selected', 'false');
    });
    if (visible.length === 0) return;
    const clamped = ((targetIndex % visible.length) + visible.length) % visible.length;
    const active = visible[clamped];
    active.classList.add('is-active');
    active.setAttribute('aria-selected', 'true');
    active.scrollIntoView({ block: 'nearest' });
  };

  const filter = (query: string) => {
    const term = query.trim().toLowerCase();
    let shown = 0;
    items.forEach((item) => {
      const kw = item.getAttribute('data-keywords') || '';
      const label = (item.textContent || '').toLowerCase();
      const match = !term || kw.includes(term) || label.includes(term);
      item.hidden = !match;
      if (match) shown += 1;
    });
    if (emptyEl) emptyEl.hidden = shown > 0;
    setActive(0);
  };

  const closePalette = () => {
    if (!dialog.open) return;
    dialog.close();
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  };

  const openPalette = (trigger?: HTMLElement | null) => {
    lastTrigger = trigger || (document.activeElement as HTMLElement | null);
    input.value = '';
    if (statusEl) statusEl.textContent = defaultStatus;
    filter('');
    if (!dialog.open) {
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    }
    requestAnimationFrame(() => input.focus());
  };

  const runItem = (item: HTMLButtonElement) => {
    const action = item.getAttribute('data-action');
    const href = item.getAttribute('data-href') || '';
    const downloadName = item.getAttribute('data-download') || '';

    if (action === 'copy-email' && email) {
      copyText(email).then(() => {
        if (statusEl) statusEl.textContent = copiedMsg;
      });
      return;
    }

    if (action === 'external' && href) {
      closePalette();
      window.open(href, '_blank', 'noopener,noreferrer');
      return;
    }

    if (action === 'download' && href) {
      const a = document.createElement('a');
      a.href = href;
      if (downloadName) a.download = downloadName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      closePalette();
      return;
    }

    if (action === 'link' && href) {
      closePalette();
      window.location.href = href;
    }
  };

  document.querySelectorAll<HTMLElement>('[data-cmdk-open]').forEach((btn) => {
    btn.addEventListener('click', () => openPalette(btn));
  });

  dialog.querySelectorAll<HTMLElement>('[data-cmdk-close]').forEach((btn) => {
    btn.addEventListener('click', closePalette);
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closePalette();
  });

  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    closePalette();
  });

  input.addEventListener('input', () => filter(input.value));

  input.addEventListener('keydown', (event) => {
    const visible = visibleItems();
    const curIdx = visible.findIndex((it) => it.classList.contains('is-active'));
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive(curIdx + 1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive(curIdx - 1);
    } else if (event.key === 'Enter' && visible.length > 0) {
      event.preventDefault();
      runItem(visible[Math.max(0, curIdx)]);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      closePalette();
    }
  });

  items.forEach((item) => {
    item.addEventListener('mouseenter', () => {
      const idx = visibleItems().indexOf(item);
      if (idx >= 0) setActive(idx);
    });
    item.addEventListener('click', () => runItem(item));
  });

  document.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (dialog.open) {
        closePalette();
      } else {
        openPalette(document.activeElement as HTMLElement | null);
      }
    }
  });
}

/* 3. Copy Email Spring Feedback */
function initCopyEmail() {
  document.querySelectorAll<HTMLButtonElement>('[data-copy-email]').forEach((btn) => {
    let timer: number | null = null;
    btn.addEventListener('click', () => {
      const email = btn.getAttribute('data-copy-email') || '';
      const defLabel = btn.getAttribute('data-label-default') || 'Copy Email';
      const copiedLabel = btn.getAttribute('data-label-copied') || 'Copied ✓';
      if (!email) return;

      copyText(email).then(() => {
        btn.textContent = copiedLabel;
        btn.classList.remove('is-copied');
        void btn.offsetWidth;
        btn.classList.add('is-copied');
        if (timer) window.clearTimeout(timer);
        timer = window.setTimeout(() => {
          btn.textContent = defLabel;
          btn.classList.remove('is-copied');
        }, 2000);
      });
    });
  });
}

/* 4. 2px Reading Progress Bar */
function initReadingProgress() {
  const bar = document.getElementById('reading-progress-bar');
  if (!bar) return;

  let rafPending = false;
  const update = () => {
    rafPending = false;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
  };

  const onScroll = () => {
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(update);
    }
  };

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
}

/* 5. Home Interactive VIBOO Handoff Sandbox */
function initVibooSandbox() {
  document.querySelectorAll<HTMLElement>('[data-viboo-sandbox]').forEach((root) => {
    const chip = root.querySelector<HTMLElement>('[data-sandbox-chip]');
    const statusText = root.querySelector<HTMLElement>('[data-sandbox-status]');
    const pctText = root.querySelector<HTMLElement>('[data-sandbox-pct]');
    const bar = root.querySelector<HTMLElement>('[data-sandbox-bar]');
    const btnAuto = root.querySelector<HTMLButtonElement>('[data-sandbox-btn="auto"]');
    const btnOver = root.querySelector<HTMLButtonElement>('[data-sandbox-btn="override"]');

    const lineB = root.querySelector<SVGElement>('[data-sb-line-b]');
    const boxB = root.querySelector<SVGElement>('[data-sb-box-b]');
    const subB = root.querySelector<SVGElement>('[data-sb-sub-b]');
    const textB = root.querySelector<SVGElement>('[data-sb-text-b]');

    const laneC = root.querySelector<SVGElement>('[data-sb-lane-c]');
    const branchTop = root.querySelector<SVGElement>('[data-sb-branch-top]');
    const pillC = root.querySelector<SVGElement>('[data-sb-pill-c]');
    const pillText = root.querySelector<SVGElement>('[data-sb-pill-text]');
    const pathC = root.querySelector<SVGElement>('[data-sb-path-c]');
    const boxC = root.querySelector<SVGElement>('[data-sb-box-c]');
    const subC = root.querySelector<SVGElement>('[data-sb-sub-c]');
    const titleC = root.querySelector<SVGElement>('[data-sb-title-c]');

    let progress = 42;
    let isOverride = false;

    const renderProgress = () => {
      if (bar) bar.style.width = `${progress.toFixed(1)}%`;
      if (pctText) pctText.textContent = `${Math.round(progress)}%`;
    };

    const setMode = (mode: 'auto' | 'override') => {
      isOverride = mode === 'override';
      root.setAttribute('data-mode', mode);

      if (btnAuto) {
        btnAuto.classList.toggle('is-active', !isOverride);
        btnAuto.setAttribute('aria-pressed', String(!isOverride));
      }
      if (btnOver) {
        btnOver.classList.toggle('is-active', isOverride);
        btnOver.setAttribute('aria-pressed', String(isOverride));
      }
      if (chip) {
        chip.textContent = root.getAttribute(isOverride ? 'data-chip-override' : 'data-chip-auto') || '';
        chip.classList.toggle('is-override', isOverride);
      }
      if (statusText) {
        statusText.textContent = root.getAttribute(isOverride ? 'data-status-override' : 'data-status-auto') || '';
      }
      if (bar) {
        bar.classList.toggle('is-override', isOverride);
      }

      // Track B styling
      if (lineB) {
        lineB.setAttribute('stroke', isOverride ? '#AEB7B2' : '#214DCC');
        lineB.setAttribute('marker-end', isOverride ? 'url(#arrow-muted)' : 'url(#arrow-accent)');
      }
      if (boxB) {
        boxB.setAttribute('fill', isOverride ? '#EFEFE8' : '#E8EEFA');
        boxB.setAttribute('stroke', isOverride ? '#AEB7B2' : '#214DCC');
        boxB.setAttribute('stroke-width', isOverride ? '1.3' : '1.75');
        if (isOverride) boxB.setAttribute('stroke-dasharray', '4 3');
        else boxB.removeAttribute('stroke-dasharray');
      }
      if (subB) {
        subB.setAttribute('fill', isOverride ? '#525D59' : '#214DCC');
        subB.textContent = root.getAttribute(isOverride ? 'data-subb-override' : 'data-subb-auto') || '';
      }
      if (textB) {
        textB.textContent = root.getAttribute(isOverride ? 'data-trackb-override' : 'data-trackb-auto') || '';
        textB.setAttribute('fill', isOverride ? '#525D59' : '#17221F');
      }

      // Track C styling
      if (laneC) laneC.setAttribute('fill', isOverride ? '#214DCC' : '#525D59');
      if (branchTop) branchTop.setAttribute('stroke', isOverride ? '#214DCC' : '#8C9692');
      if (pillC) {
        pillC.setAttribute('fill', isOverride ? '#E8EEFA' : '#EFEFE8');
        pillC.setAttribute('stroke', isOverride ? '#214DCC' : '#8C9692');
      }
      if (pillText) pillText.setAttribute('fill', isOverride ? '#214DCC' : '#525D59');
      if (pathC) {
        pathC.setAttribute('stroke', isOverride ? '#214DCC' : '#8C9692');
        pathC.setAttribute('marker-end', isOverride ? 'url(#arrow-accent)' : 'url(#arrow-muted)');
      }
      if (boxC) {
        boxC.setAttribute('fill', isOverride ? '#E8EEFA' : '#FFFFFF');
        boxC.setAttribute('stroke', isOverride ? '#214DCC' : '#AEB7B2');
        boxC.setAttribute('stroke-width', isOverride ? '1.85' : '1.4');
        if (isOverride) boxC.removeAttribute('stroke-dasharray');
        else boxC.setAttribute('stroke-dasharray', '4 3');
      }
      if (subC) {
        subC.setAttribute('fill', isOverride ? '#214DCC' : '#525D59');
        subC.textContent = root.getAttribute(isOverride ? 'data-subc-override' : 'data-subc-auto') || '';
      }
      if (titleC) {
        titleC.setAttribute('fill', isOverride ? '#17221F' : '#525D59');
      }
    };

    btnAuto?.addEventListener('click', () => setMode('auto'));
    btnOver?.addEventListener('click', () => setMode('override'));

    // Smooth continuous Track A progress (proves active track never cuts off)
    if (!reducedMotion) {
      window.setInterval(() => {
        progress = progress >= 96 ? 18 : progress + 1.4;
        renderProgress();
      }, 450);
    }
  });
}

/* 6. Home Work Category Filter */
function initWorkFilter() {
  document.querySelectorAll<HTMLElement>('[data-work-filter-root]').forEach((root) => {
    const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-filter-btn]'));
    const items = Array.from(root.querySelectorAll<HTMLElement>('[data-work-item]'));
    const countEl = root.querySelector<HTMLElement>('[data-filter-count]');
    const template = countEl?.getAttribute('data-template') || '{n} / {total}';

    const applyFilter = (key: string) => {
      let visibleCount = 0;
      items.forEach((item) => {
        const match = key === 'all' || item.getAttribute('data-filter-key') === key;
        item.hidden = !match;
        if (match) visibleCount += 1;
      });
      buttons.forEach((btn) => {
        const active = btn.getAttribute('data-filter-btn') === key;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      if (countEl) {
        countEl.textContent = template
          .replace('{n}', String(visibleCount))
          .replace('{total}', String(items.length));
      }
    };

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyFilter(btn.getAttribute('data-filter-btn') || 'all');
      });
    });
  });
}

/* 7. Component A: Direct-Drive Desk Lamp Gravity Torque Slider */
function initLampSlider() {
  document.querySelectorAll<HTMLElement>('[data-lamp-interactive]').forEach((root) => {
    const slider = root.querySelector<HTMLInputElement>('[data-lamp-slider]');
    if (!slider) return;

    const ratioLabel = root.getAttribute('data-ratio-label') || 'Torque share';
    const degEl = root.querySelector<HTMLElement>('[data-lamp-deg]');
    const tauEl = root.querySelector<HTMLElement>('[data-lamp-tau]');
    const pctEl = root.querySelector<HTMLElement>('[data-lamp-pct]');
    const htmlBar = root.querySelector<HTMLElement>('[data-lamp-bar]');
    const svgReadoutD = root.querySelector<SVGElement>('[data-lamp-svg-readout]');
    const svgReadoutM = root.querySelector<SVGElement>('[data-lamp-svg-readout-m]');
    const svgBarD = root.querySelector<SVGElement>('[data-lamp-svg-bar]');
    const eqD = root.querySelector<SVGElement>('[data-lamp-eq="desktop"]');

    // Desktop SVG handles
    const armD = root.querySelector<SVGElement>('[data-lamp-arm="desktop"]');
    const arcD = root.querySelector<SVGElement>('[data-lamp-arc="desktop"]');
    const thetaLabelD = root.querySelector<SVGElement>('[data-lamp-theta-label="desktop"]');
    const comD = root.querySelector<SVGElement>('[data-lamp-com="desktop"]');
    const comDotD = root.querySelector<SVGElement>('[data-lamp-com-dot="desktop"]');
    const comLabelD = root.querySelector<SVGElement>('[data-lamp-com-label="desktop"]');
    const mgD = root.querySelector<SVGElement>('[data-lamp-mg="desktop"]');
    const mgLabelD = root.querySelector<SVGElement>('[data-lamp-mg-label="desktop"]');
    const tipD = root.querySelector<SVGElement>('[data-lamp-tip="desktop"]');
    const tipLabelD = root.querySelector<SVGElement>('[data-lamp-tip-label="desktop"]');

    // Mobile SVG handles
    const armM = root.querySelector<SVGElement>('[data-lamp-arm="mobile"]');
    const arcM = root.querySelector<SVGElement>('[data-lamp-arc="mobile"]');
    const thetaLabelM = root.querySelector<SVGElement>('[data-lamp-theta-label="mobile"]');
    const comM = root.querySelector<SVGElement>('[data-lamp-com="mobile"]');
    const mgM = root.querySelector<SVGElement>('[data-lamp-mg="mobile"]');
    const mgLabelM = root.querySelector<SVGElement>('[data-lamp-mg-label="mobile"]');
    const tipM = root.querySelector<SVGElement>('[data-lamp-tip="mobile"]');

    const update = (degValue: number) => {
      const deg = Math.max(0, Math.min(75, Math.round(degValue)));
      const rad = (deg * Math.PI) / 180;
      const cosA = Math.cos(rad);
      const sinA = Math.sin(rad);
      const tauStr = `${cosA.toFixed(2)}·τ_max`;
      const pctNum = Math.round(cosA * 100);
      const readoutFull = `θ = ${deg}° · τ_comp = ${tauStr}`;

      if (degEl) degEl.textContent = `${deg}°`;
      if (tauEl) tauEl.textContent = tauStr;
      if (pctEl) pctEl.textContent = `${ratioLabel}: ${pctNum}%`;
      if (htmlBar) htmlBar.style.width = `${(cosA * 100).toFixed(1)}%`;
      if (svgReadoutD) svgReadoutD.textContent = readoutFull;
      if (svgReadoutM) svgReadoutM.textContent = readoutFull;
      if (svgBarD) svgBarD.setAttribute('width', (cosA * 186).toFixed(1));
      if (eqD) eqD.textContent = `τ_comp = ${tauStr}`;

      // Desktop geometry: pivot (168, 250), armLen = 164, comLen = 116, arcR = 64
      // Safely stays inside white frame (y=56..316) even at max 75°!
      const px = 168;
      const py = 250;
      const tipX = px + 164 * cosA;
      const tipY = py - 164 * sinA;
      const comX = px + 116 * cosA;
      const comY = py - 116 * sinA;
      const arcX = px + 64 * cosA;
      const arcY = py - 64 * sinA;
      const midRad = rad / 2;
      const lblX = px + 78 * Math.cos(midRad);
      const lblY = py - 78 * Math.sin(midRad);
      const mgEndY = Math.min(296, comY + 62);

      if (armD) {
        armD.setAttribute('x2', tipX.toFixed(1));
        armD.setAttribute('y2', tipY.toFixed(1));
      }
      if (arcD) {
        arcD.setAttribute(
          'd',
          deg <= 1 ? `M ${px + 64} ${py} L ${px + 64} ${py}` : `M ${px + 64} ${py} A 64 64 0 0 0 ${arcX.toFixed(1)} ${arcY.toFixed(1)}`
        );
      }
      if (thetaLabelD) {
        thetaLabelD.setAttribute('x', lblX.toFixed(1));
        thetaLabelD.setAttribute('y', Math.min(244, lblY).toFixed(1));
        thetaLabelD.textContent = `θ=${deg}°`;
      }
      if (comD) {
        comD.setAttribute('cx', comX.toFixed(1));
        comD.setAttribute('cy', comY.toFixed(1));
      }
      if (comDotD) {
        comDotD.setAttribute('cx', comX.toFixed(1));
        comDotD.setAttribute('cy', comY.toFixed(1));
      }
      if (comLabelD) {
        comLabelD.setAttribute('x', (comX + 12).toFixed(1));
        comLabelD.setAttribute('y', (comY + 4).toFixed(1));
      }
      if (mgD) {
        mgD.setAttribute('x1', comX.toFixed(1));
        mgD.setAttribute('y1', (comY + 8).toFixed(1));
        mgD.setAttribute('x2', comX.toFixed(1));
        mgD.setAttribute('y2', mgEndY.toFixed(1));
      }
      if (mgLabelD) {
        mgLabelD.setAttribute('x', (comX + 10).toFixed(1));
        mgLabelD.setAttribute('y', ((comY + mgEndY) / 2 + 5).toFixed(1));
      }
      if (tipD) {
        tipD.setAttribute('cx', tipX.toFixed(1));
        tipD.setAttribute('cy', tipY.toFixed(1));
      }
      if (tipLabelD) {
        tipLabelD.setAttribute('x', (tipX + 12).toFixed(1));
        tipLabelD.setAttribute('y', (tipY + 4).toFixed(1));
      }

      // Mobile geometry: pivot (96, 224), armLen = 136, comLen = 96, arcR = 52
      const mpx = 96;
      const mpy = 224;
      const mTipX = mpx + 136 * cosA;
      const mTipY = mpy - 136 * sinA;
      const mComX = mpx + 96 * cosA;
      const mComY = mpy - 96 * sinA;
      const mArcX = mpx + 52 * cosA;
      const mArcY = mpy - 52 * sinA;
      const mMgEndY = Math.min(262, mComY + 52);

      if (armM) {
        armM.setAttribute('x2', mTipX.toFixed(1));
        armM.setAttribute('y2', mTipY.toFixed(1));
      }
      if (arcM) {
        arcM.setAttribute(
          'd',
          deg <= 1 ? `M ${mpx + 52} ${mpy} L ${mpx + 52} ${mpy}` : `M ${mpx + 52} ${mpy} A 52 52 0 0 0 ${mArcX.toFixed(1)} ${mArcY.toFixed(1)}`
        );
      }
      if (thetaLabelM) {
        thetaLabelM.setAttribute('x', (mpx + 62 * Math.cos(midRad)).toFixed(1));
        thetaLabelM.setAttribute('y', Math.min(218, mpy - 62 * Math.sin(midRad)).toFixed(1));
        thetaLabelM.textContent = `θ=${deg}°`;
      }
      if (comM) {
        comM.setAttribute('cx', mComX.toFixed(1));
        comM.setAttribute('cy', mComY.toFixed(1));
      }
      if (mgM) {
        mgM.setAttribute('x1', mComX.toFixed(1));
        mgM.setAttribute('y1', (mComY + 6).toFixed(1));
        mgM.setAttribute('x2', mComX.toFixed(1));
        mgM.setAttribute('y2', mMgEndY.toFixed(1));
      }
      if (mgLabelM) {
        mgLabelM.setAttribute('x', (mComX + 8).toFixed(1));
        mgLabelM.setAttribute('y', ((mComY + mMgEndY) / 2 + 4).toFixed(1));
      }
      if (tipM) {
        tipM.setAttribute('cx', mTipX.toFixed(1));
        tipM.setAttribute('cy', mTipY.toFixed(1));
      }
    };

    slider.addEventListener('input', () => update(Number(slider.value)));
    slider.addEventListener('change', () => update(Number(slider.value)));
  });
}

/* 8. Component B: Collar Alert Toggle */
function initCollarToggle() {
  document.querySelectorAll<HTMLElement>('[data-collar-interactive]').forEach((root) => {
    const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-collar-btn]'));
    const rawTracks = Array.from(root.querySelectorAll<SVGElement>('[data-collar-track="raw"]'));
    const winTracks = Array.from(root.querySelectorAll<SVGElement>('[data-collar-track="windowed"]'));
    const kickerEl = root.querySelector<HTMLElement>('[data-collar-detail-kicker]');
    const titleEl = root.querySelector<HTMLElement>('[data-collar-detail-title]');
    const bodyEl = root.querySelector<HTMLElement>('[data-collar-detail-body]');
    const metaEl = root.querySelector<HTMLElement>('[data-collar-detail-meta]');

    const setMode = (mode: 'raw' | 'windowed') => {
      const isRaw = mode === 'raw';
      root.setAttribute('data-mode', mode);

      buttons.forEach((btn) => {
        const active = btn.getAttribute('data-collar-btn') === mode;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      rawTracks.forEach((g) => {
        g.classList.toggle('svg-track-active', isRaw);
        g.classList.toggle('svg-track-dim', !isRaw);
      });
      winTracks.forEach((g) => {
        g.classList.toggle('svg-track-active', !isRaw);
        g.classList.toggle('svg-track-dim', isRaw);
      });

      const prefix = isRaw ? 'data-raw-' : 'data-win-';
      if (kickerEl) kickerEl.textContent = root.getAttribute(`${prefix}kicker`) || '';
      if (titleEl) titleEl.textContent = root.getAttribute(`${prefix}title`) || '';
      if (bodyEl) bodyEl.textContent = root.getAttribute(`${prefix}body`) || '';
      if (metaEl) metaEl.textContent = root.getAttribute(`${prefix}meta`) || '';
    };

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        setMode(btn.getAttribute('data-collar-btn') === 'raw' ? 'raw' : 'windowed');
      });
    });
  });
}

/* 9. Component B: Interactive Stage / Layer Diagrams (Point Cloud, Bike, VIBOO Layers) */
function initStageDiagrams() {
  document.querySelectorAll<HTMLElement>('[data-stage-diagram]').forEach((root) => {
    const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-stage-btn]'));
    const nodes = Array.from(root.querySelectorAll<SVGElement>('[data-stage-node]'));
    const kickerEl = root.querySelector<HTMLElement>('[data-stage-detail-kicker]');
    const titleEl = root.querySelector<HTMLElement>('[data-stage-detail-title]');
    const bodyEl = root.querySelector<HTMLElement>('[data-stage-detail-body]');
    const metaEl = root.querySelector<HTMLElement>('[data-stage-detail-meta]');

    const selectStage = (stageId: string) => {
      const targetBtn = buttons.find((b) => b.getAttribute('data-stage-btn') === stageId);
      if (!targetBtn) return;

      buttons.forEach((btn) => {
        const active = btn === targetBtn;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      nodes.forEach((node) => {
        const active = node.getAttribute('data-stage-node') === stageId;
        const box = node.querySelector<SVGElement>('[data-stage-box]');
        const kicker = node.querySelector<SVGElement>('[data-stage-kicker]');
        if (box) {
          box.setAttribute('fill', active ? '#E8EEFA' : '#FFFFFF');
          box.setAttribute('stroke', active ? '#214DCC' : '#17221F');
          box.setAttribute('stroke-width', active ? '1.85' : '1.35');
        }
        if (kicker) {
          kicker.setAttribute('fill', active ? '#214DCC' : '#525D59');
          kicker.setAttribute('font-weight', active ? '600' : '400');
        }
      });

      if (kickerEl) kickerEl.textContent = targetBtn.getAttribute('data-kicker') || '';
      if (titleEl) titleEl.textContent = targetBtn.getAttribute('data-title') || '';
      if (bodyEl) bodyEl.textContent = targetBtn.getAttribute('data-body') || '';
      if (metaEl) metaEl.textContent = targetBtn.getAttribute('data-meta') || '';
    };

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectStage(btn.getAttribute('data-stage-btn') || '');
      });
    });

    nodes.forEach((node) => {
      node.addEventListener('click', () => {
        selectStage(node.getAttribute('data-stage-node') || '');
      });
    });
  });
}

/* 10. Component D: Blueprint Stroke Reveal (Progressive Enhancement, Zero Opacity-0 Trap) */
function initBlueprintReveal() {
  if (reducedMotion || typeof IntersectionObserver === 'undefined') return;

  const svgs = Array.from(document.querySelectorAll<SVGSVGElement>('svg[data-blueprint]'));
  if (svgs.length === 0) return;

  const animateSvg = (svg: SVGSVGElement) => {
    if (svg.dataset.bpDone === '1') return;
    svg.dataset.bpDone = '1';

    const shapes = Array.from(
      svg.querySelectorAll<SVGGeometryElement>('line, path, rect, ellipse')
    ).filter((el) => {
      if (el.closest('defs') || el.closest('marker')) return false;
      const stroke = el.getAttribute('stroke');
      if (!stroke || stroke === 'none') return false;
      // Skip dashed strokes so their dash pattern stays crisp and intact
      if (el.getAttribute('stroke-dasharray')) return false;
      // Skip outer frame background border rect
      const x = el.getAttribute('x');
      const y = el.getAttribute('y');
      if (el.tagName.toLowerCase() === 'rect' && x === '0.5' && y === '0.5') return false;
      return typeof el.getTotalLength === 'function';
    });

    shapes.slice(0, 18).forEach((el, idx) => {
      try {
        const len = Math.ceil(el.getTotalLength());
        if (!Number.isFinite(len) || len < 16 || len > 1800) return;
        el.style.setProperty('--bp-len', String(len));
        el.style.strokeDasharray = `${len}`;
        el.style.animationDelay = `${Math.min(idx * 35, 360)}ms`;
        el.classList.add('bp-animating');
        el.addEventListener(
          'animationend',
          () => {
            el.classList.remove('bp-animating');
            el.style.removeProperty('stroke-dasharray');
            el.style.removeProperty('animation-delay');
            el.style.removeProperty('--bp-len');
          },
          { once: true }
        );
      } catch {
        // Leave element completely visible on any geometry API failure
      }
    });
  };

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateSvg(entry.target as SVGSVGElement);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  svgs.forEach((svg) => io.observe(svg));
}

initMobileNav();
initCommandPalette();
initCopyEmail();
initReadingProgress();
initVibooSandbox();
initWorkFilter();
initLampSlider();
initCollarToggle();
initStageDiagrams();
initBlueprintReveal();
