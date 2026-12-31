/**
 * Build-time remark plugin that replaces HTML placeholder comments
 *   <!-- work-tradeoff-diagram:collar|lamp|pointcloud|bike -->
 *   <!-- work-tradeoff-diagram:collar:zh|lamp:zh|pointcloud:zh|bike:zh -->
 * inside work Markdown articles with Fig. 03 inline SVG engineering diagrams.
 * Progressive-enhancement controls work cleanly with JS while staying 100% legible without JS.
 */

const EN_SANS = "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const EN_MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
const ZH_SANS = "'Inter', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Noto Sans SC', sans-serif";
const ZH_MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, 'PingFang SC', 'Microsoft YaHei', monospace";

function escAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildCollarDiagram(isZh) {
  const S = isZh ? ZH_SANS : EN_SANS;
  const M = isZh ? ZH_MONO : EN_MONO;
  const prefix = isZh ? 'wtd-cz' : 'wtd-c';

  const copy = isZh
    ? {
        toolbarTitle: '切换对比两种告警链路（概念架构示意）',
        btnRaw: '原始阈值直推（4 次误报）',
        btnWin: '窗口归纳 + 主人确认（1 次持续事件）',
        rawKicker: '对比路径 · 原始阈值直推（高误报疲劳）',
        rawTitle: '4 次瞬时推送：3 次日常动作误报 + 1 次持续异常',
        rawBody: '挠痒、玩耍与项圈滑移都会瞬间越过固定阈值并触发手机弹窗，主人很快因告警疲劳而直接关闭通知。',
        rawMeta: '边界声明：概念架构示意 · 非实采项圈传感数据',
        winKicker: '采用路径 · 时间窗边缘归纳 + 主人确认（低疲劳提醒）',
        winTitle: '1 次持续事件：滤除 3 次瞬时尖峰后交由主人复核',
        winBody: '固件按固定 JSON 时间窗归纳趋势与持续时长，丢弃短暂抖动窗口 W1/W2，仅对持续异常窗口 W3 发起主人确认，同时沉淀标注依据。',
        winMeta: '边界声明：概念架构示意 · 非实采项圈传感数据',
        header: '图 03 · 误报疲劳权衡 · 原始阈值直推 VS. 时间窗边缘确认',
        badge: '概念架构',
        optA: '方案 A — 原始阈值尖峰直推（4 次告警 · 高误报）',
        optB: '采用路径 — 时间窗边缘归纳 + 主人确认（1 次持续事件）',
        footer: '概念架构示意 · 非实采项圈传感数据',
        caption: '<strong>图 03</strong> — 原始阈值尖峰直推与时间窗边缘归纳加主人确认对比。概念架构示意 · 非实采项圈传感数据。',
      }
    : {
        toolbarTitle: 'Toggle alert pipelines (conceptual architecture)',
        btnRaw: 'Raw Threshold (4 pings)',
        btnWin: 'Windowed + Owner Check (1 sustained event)',
        rawKicker: 'ALTERNATIVE · RAW THRESHOLD SPIKES (HIGH ALERT FATIGUE)',
        rawTitle: '4 immediate pings: 3 everyday false positives + 1 sustained event',
        rawBody: 'Scratching, brief play, and collar slip each cross a fixed threshold and push alerts immediately—training the owner to mute notifications.',
        rawMeta: 'Boundary: Conceptual architecture diagram — not recorded collar telemetry',
        winKicker: 'CHOSEN PATH · WINDOWED EDGE SUMMARIZATION + OWNER CHECK',
        winTitle: '1 sustained event: transient spikes suppressed before owner review',
        winBody: 'Fixed JSON time windows score duration and trend at the edge, discarding transient windows W1/W2 and escalating only sustained window W3 for owner confirmation.',
        winMeta: 'Boundary: Conceptual architecture diagram — not recorded collar telemetry',
        header: 'FIG. 03 · ALERT-FATIGUE TRADE-OFF · RAW THRESHOLDS VS. WINDOWED CONFIRMATION',
        badge: 'CONCEPTUAL',
        optA: 'OPTION A — RAW THRESHOLD SPIKES (4 PINGS · HIGH FALSE ALARMS)',
        optB: 'CHOSEN PATH — WINDOWED EDGE SUMMARIZATION + OWNER CHECK (1 SUSTAINED EVENT)',
        footer: 'Conceptual architecture diagram — not recorded collar telemetry',
        caption: '<strong>Fig. 03</strong> — Raw threshold spikes vs. windowed edge summarization and owner confirmation. Conceptual architecture diagram — not recorded collar telemetry.',
      };

  return `
<figure class="article-figure">
  <div
    class="diagram-frame diagram-frame--wide"
    data-collar-interactive
    data-mode="windowed"
    data-raw-kicker="${escAttr(copy.rawKicker)}"
    data-raw-title="${escAttr(copy.rawTitle)}"
    data-raw-body="${escAttr(copy.rawBody)}"
    data-raw-meta="${escAttr(copy.rawMeta)}"
    data-win-kicker="${escAttr(copy.winKicker)}"
    data-win-title="${escAttr(copy.winTitle)}"
    data-win-body="${escAttr(copy.winBody)}"
    data-win-meta="${escAttr(copy.winMeta)}"
  >
    <div class="diagram-toolbar">
      <span class="diagram-toolbar__title">${copy.toolbarTitle}</span>
      <div class="diagram-toggle-group" role="group" aria-label="${escAttr(copy.toolbarTitle)}">
        <button type="button" class="seg-btn" data-collar-btn="raw" aria-pressed="false">${copy.btnRaw}</button>
        <button type="button" class="seg-btn is-active" data-collar-btn="windowed" aria-pressed="true">${copy.btnWin}</button>
      </div>
    </div>

    <svg data-blueprint class="diagram-svg--desktop" viewBox="0 0 880 358" width="880" height="358" role="img" aria-label="${escAttr(copy.header)}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="${prefix}-d-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#525D59" />
        </marker>
        <marker id="${prefix}-d-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#214DCC" />
        </marker>
      </defs>

      <rect x="0.5" y="0.5" width="879" height="357" rx="4" fill="#F7F7F2" stroke="#CFD5D1" />
      <line x1="22" y1="40" x2="858" y2="40" stroke="#CFD5D1" />
      <text x="22" y="26" font-family="${M}" font-size="11" fill="#525D59" letter-spacing="0.04em">${copy.header}</text>
      <text x="858" y="26" text-anchor="end" font-family="${M}" font-size="10" fill="#525D59">${copy.badge}</text>

      <!-- TRACK A: Raw Threshold Spikes -->
      <g data-collar-track="raw" class="svg-track-dim">
        <text x="22" y="66" font-family="${M}" font-size="10.2" font-weight="600" fill="#525D59">${copy.optA}</text>
        <rect x="22" y="78" width="444" height="98" rx="4" fill="#EFEFE8" stroke="#AEB7B2" stroke-width="1.2" />
        <text x="34" y="95" font-family="${M}" font-size="9" fill="#525D59">${isZh ? '概念运动示意 · 固定单一阈值' : 'CONCEPTUAL MOTION SKETCH · FIXED THRESHOLD'}</text>
        <line x1="34" y1="115" x2="452" y2="115" stroke="#525D59" stroke-width="1.15" stroke-dasharray="4 3" />
        <text x="450" y="110" text-anchor="end" font-family="${M}" font-size="8.5" fill="#525D59">${isZh ? '阈值线' : 'threshold'}</text>
        <line x1="34" y1="154" x2="452" y2="154" stroke="#CFD5D1" stroke-width="1" />
        <path d="M 36 150 L 72 149 L 82 104 L 91 151 L 146 148 L 158 101 L 167 151 L 238 147 L 249 108 L 258 150 L 328 146 L 340 99 L 351 103 L 364 102 L 376 150 L 446 149" fill="none" stroke="#17221F" stroke-width="1.5" stroke-linejoin="round" />
        <circle cx="82" cy="104" r="3.8" fill="#B91C1C" />
        <circle cx="158" cy="101" r="3.8" fill="#B91C1C" />
        <circle cx="249" cy="108" r="3.8" fill="#B91C1C" />
        <circle cx="352" cy="101" r="3.8" fill="#B91C1C" />
        <text x="82" y="168" text-anchor="middle" font-family="${M}" font-size="8.5" fill="#525D59">${isZh ? '挠痒' : 'scratch'}</text>
        <text x="158" y="168" text-anchor="middle" font-family="${M}" font-size="8.5" fill="#525D59">${isZh ? '玩耍' : 'play'}</text>
        <text x="249" y="168" text-anchor="middle" font-family="${M}" font-size="8.5" fill="#525D59">${isZh ? '项圈滑移' : 'collar slip'}</text>
        <text x="352" y="168" text-anchor="middle" font-family="${M}" font-size="8.5" fill="#17221F">${isZh ? '持续异常' : 'sustained'}</text>

        <line x1="466" y1="124" x2="500" y2="124" stroke="#525D59" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#${prefix}-d-muted)" />

        <rect x="508" y="88" width="144" height="72" rx="4" fill="#EFEFE8" stroke="#AEB7B2" stroke-width="1.2" stroke-dasharray="4 3" />
        <text x="520" y="108" font-family="${M}" font-size="9.5" fill="#525D59">${isZh ? '直接推送' : 'DIRECT PUSH'}</text>
        <text x="520" y="129" font-family="${S}" font-size="13" font-weight="600" fill="#17221F">${isZh ? '立即触发 4 次' : '4 Immediate Pings'}</text>
        <text x="520" y="147" font-family="${S}" font-size="11" fill="#525D59">${isZh ? '3 次噪声、1 次真实' : '3 noise, 1 sustained'}</text>

        <line x1="652" y1="124" x2="684" y2="124" stroke="#525D59" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#${prefix}-d-muted)" />

        <rect x="692" y="88" width="166" height="72" rx="4" fill="#EFEFE8" stroke="#525D59" stroke-width="1.3" />
        <text x="704" y="108" font-family="${M}" font-size="9.5" fill="#525D59">${isZh ? '结果' : 'OUTCOME'}</text>
        <text x="704" y="129" font-family="${S}" font-size="13.5" font-weight="600" fill="#17221F">${isZh ? '高频误报干扰' : 'High False Alarms'}</text>
        <text x="704" y="147" font-family="${S}" font-size="11" fill="#525D59">${isZh ? '主人很快关闭通知' : 'Owner mutes alerts'}</text>
      </g>

      <line x1="22" y1="190" x2="858" y2="190" stroke="#CFD5D1" stroke-dasharray="3 3" />

      <!-- TRACK B: Windowed + Owner Check -->
      <g data-collar-track="windowed" class="svg-track-active">
        <text x="22" y="216" font-family="${M}" font-size="10.2" font-weight="600" fill="#214DCC">${copy.optB}</text>

        <rect x="22" y="228" width="268" height="92" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.4" />
        <text x="34" y="245" font-family="${M}" font-size="9" fill="#525D59">${isZh ? 'JSON 时间窗切片 [W1 | W2 | W3]' : 'JSON TIME WINDOWS [W1 | W2 | W3]'}</text>
        <rect x="34" y="254" width="76" height="54" rx="2" fill="#F7F7F2" stroke="#CFD5D1" stroke-dasharray="3 2" />
        <rect x="118" y="254" width="76" height="54" rx="2" fill="#F7F7F2" stroke="#CFD5D1" stroke-dasharray="3 2" />
        <rect x="202" y="254" width="76" height="54" rx="2" fill="#E8EEFA" stroke="#214DCC" stroke-width="1.35" />
        <path d="M 40 294 L 58 294 L 64 266 L 71 294 L 104 294" fill="none" stroke="#525D59" stroke-width="1.3" />
        <path d="M 124 294 L 144 294 L 151 268 L 158 294 L 188 294" fill="none" stroke="#525D59" stroke-width="1.3" />
        <path d="M 208 294 L 220 292 L 228 266 L 238 268 L 249 265 L 258 269 L 270 292" fill="none" stroke="#214DCC" stroke-width="1.7" />
        <text x="72" y="304" text-anchor="middle" font-family="${M}" font-size="8.2" fill="#525D59">${isZh ? '忽略' : 'ignore'}</text>
        <text x="156" y="304" text-anchor="middle" font-family="${M}" font-size="8.2" fill="#525D59">${isZh ? '忽略' : 'ignore'}</text>
        <text x="240" y="304" text-anchor="middle" font-family="${M}" font-size="8.2" fill="#214DCC" font-weight="600">${isZh ? '标记 W3' : 'flag W3'}</text>

        <line x1="290" y1="274" x2="318" y2="274" stroke="#214DCC" stroke-width="1.7" marker-end="url(#${prefix}-d-blue)" />

        <rect x="326" y="234" width="164" height="80" rx="4" fill="#E8EEFA" stroke="#214DCC" stroke-width="1.65" />
        <text x="338" y="253" font-family="${M}" font-size="9.2" fill="#214DCC" font-weight="600">${isZh ? '边缘归纳器' : 'EDGE SUMMARIZER'}</text>
        <text x="338" y="274" font-family="${S}" font-size="13" font-weight="600" fill="#17221F">${isZh ? '趋势与持续时长' : 'Trend &amp; Duration'}</text>
        <text x="338" y="292" font-family="${S}" font-size="11" fill="#525D59">${isZh ? '滤除瞬时尖峰噪声' : 'Drops transient spikes'}</text>

        <line x1="490" y1="274" x2="518" y2="274" stroke="#214DCC" stroke-width="1.7" marker-end="url(#${prefix}-d-blue)" />

        <rect x="526" y="234" width="152" height="80" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.45" />
        <text x="538" y="253" font-family="${M}" font-size="9.2" fill="#525D59">${isZh ? '人在回路' : 'HUMAN-IN-LOOP'}</text>
        <text x="538" y="274" font-family="${S}" font-size="13" font-weight="600" fill="#17221F">${isZh ? '主人复核确认' : 'Owner Check'}</text>
        <text x="538" y="292" font-family="${S}" font-size="11" fill="#525D59">${isZh ? '核实真实行为事件' : 'Confirms real event'}</text>

        <line x1="678" y1="274" x2="704" y2="274" stroke="#214DCC" stroke-width="1.7" marker-end="url(#${prefix}-d-blue)" />

        <rect x="712" y="234" width="146" height="80" rx="4" fill="#E8EEFA" stroke="#214DCC" stroke-width="1.65" />
        <circle cx="845" cy="249" r="3.5" fill="#214DCC" />
        <text x="724" y="253" font-family="${M}" font-size="9.2" fill="#214DCC" font-weight="600">${isZh ? '结果' : 'OUTCOME'}</text>
        <text x="724" y="274" font-family="${S}" font-size="13" font-weight="600" fill="#17221F">${isZh ? '1 次有效提醒' : '1 Sustained'}</text>
        <text x="724" y="292" font-family="${S}" font-size="13" font-weight="600" fill="#17221F">${isZh ? '低误报疲劳' : 'Low-Fatigue Alert'}</text>
      </g>

      <text x="22" y="343" font-family="${M}" font-size="10" font-weight="600" fill="#17221F">${copy.footer}</text>
    </svg>

    <svg class="diagram-svg--mobile" viewBox="0 0 400 486" width="400" height="486" role="img" aria-label="${escAttr(copy.header)}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="${prefix}-m-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#214DCC" />
        </marker>
      </defs>
      <rect x="0.5" y="0.5" width="399" height="485" rx="4" fill="#F7F7F2" stroke="#CFD5D1" />
      <line x1="16" y1="36" x2="384" y2="36" stroke="#CFD5D1" />
      <text x="16" y="23" font-family="${M}" font-size="10" fill="#525D59">${isZh ? '图 03 · 原始尖峰 VS. 时间窗过滤' : 'FIG. 03 · RAW SPIKES VS. WINDOWED FILTER'}</text>

      <g data-collar-track="raw" class="svg-track-dim">
        <text x="16" y="58" font-family="${M}" font-size="9.5" font-weight="600" fill="#525D59">${isZh ? '方案 A — 原始阈值直推（4 次）' : 'OPTION A — RAW THRESHOLD (4 PINGS)'}</text>
        <rect x="16" y="68" width="368" height="72" rx="4" fill="#EFEFE8" stroke="#AEB7B2" stroke-width="1.2" />
        <line x1="28" y1="96" x2="372" y2="96" stroke="#525D59" stroke-dasharray="4 3" />
        <path d="M 28 124 L 68 123 L 78 84 L 87 124 L 146 123 L 158 82 L 168 124 L 236 123 L 246 86 L 256 124 L 308 122 L 318 82 L 336 84 L 346 124 L 372 123" fill="none" stroke="#17221F" stroke-width="1.4" />
        <circle cx="78" cy="84" r="3.2" fill="#B91C1C" /><circle cx="158" cy="82" r="3.2" fill="#B91C1C" /><circle cx="246" cy="86" r="3.2" fill="#B91C1C" /><circle cx="326" cy="83" r="3.2" fill="#B91C1C" />
        <text x="28" y="135" font-family="${M}" font-size="8.5" fill="#525D59">${isZh ? '每个瞬时尖峰都会触发 → 高误报疲劳' : 'every spike fires → high false alarms'}</text>
      </g>

      <line x1="16" y1="160" x2="384" y2="160" stroke="#CFD5D1" stroke-dasharray="3 3" />

      <g data-collar-track="windowed" class="svg-track-active">
        <text x="16" y="182" font-family="${M}" font-size="9.5" font-weight="600" fill="#214DCC">${isZh ? '采用路径 — 窗口归纳 + 主人确认（1 次）' : 'CHOSEN — WINDOWED + OWNER CHECK (1 EVENT)'}</text>

        <rect x="16" y="194" width="368" height="62" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.35" />
        <text x="28" y="213" font-family="${M}" font-size="9.2" fill="#525D59">${isZh ? '01 · JSON 时间窗数据流' : '01 · WINDOWED JSON STREAM'}</text>
        <text x="28" y="233" font-family="${S}" font-size="13" font-weight="600" fill="#17221F">${isZh ? '将连续运动按固定时间窗分组' : 'Group motion into fixed time windows'}</text>
        <text x="28" y="249" font-family="${S}" font-size="11" fill="#525D59">${isZh ? '把瞬时抖动与持续行为变化分离开来' : 'Transient spikes separated from sustained shifts'}</text>

        <line x1="200" y1="256" x2="200" y2="276" stroke="#214DCC" stroke-width="1.6" marker-end="url(#${prefix}-m-blue)" />

        <rect x="16" y="282" width="368" height="62" rx="4" fill="#E8EEFA" stroke="#214DCC" stroke-width="1.6" />
        <text x="28" y="301" font-family="${M}" font-size="9.2" fill="#214DCC" font-weight="600">${isZh ? '02 · 边缘趋势归纳' : '02 · EDGE SUMMARIZATION'}</text>
        <text x="28" y="321" font-family="${S}" font-size="13" font-weight="600" fill="#17221F">${isZh ? '评估持续趋势并抑制噪声窗口' : 'Score trend &amp; suppress noise windows'}</text>
        <text x="28" y="337" font-family="${S}" font-size="11" fill="#525D59">${isZh ? '仅将持续异常推送至下一层' : 'Only sustained anomalies advance'}</text>

        <line x1="200" y1="344" x2="200" y2="364" stroke="#214DCC" stroke-width="1.6" marker-end="url(#${prefix}-m-blue)" />

        <rect x="16" y="370" width="368" height="64" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.4" />
        <text x="28" y="389" font-family="${M}" font-size="9.2" fill="#214DCC" font-weight="600">${isZh ? '03 · 主人复核确认' : '03 · OWNER CONFIRMATION'}</text>
        <text x="28" y="409" font-family="${S}" font-size="13" font-weight="600" fill="#17221F">${isZh ? '低疲劳、可行动的异常提醒' : 'Low-fatigue, actionable alerts'}</text>
        <text x="28" y="425" font-family="${S}" font-size="11" fill="#525D59">${isZh ? '主人反馈同步沉淀为后续标注依据' : 'Owner confirms events to guide future labels'}</text>
      </g>

      <text x="16" y="468" font-family="${M}" font-size="8.8" font-weight="600" fill="#17221F">${copy.footer}</text>
    </svg>

    <div class="diagram-detail-card" aria-live="polite" data-collar-detail>
      <span class="diagram-detail-card__kicker" data-collar-detail-kicker>${copy.winKicker}</span>
      <h3 class="diagram-detail-card__title" data-collar-detail-title>${copy.winTitle}</h3>
      <p class="diagram-detail-card__body" data-collar-detail-body>${copy.winBody}</p>
      <p class="diagram-detail-card__meta" data-collar-detail-meta>${copy.winMeta}</p>
    </div>
  </div>
  <figcaption class="diagram-caption">${copy.caption}</figcaption>
</figure>
`;
}

function buildLampDiagram(isZh) {
  const S = isZh ? ZH_SANS : EN_SANS;
  const M = isZh ? ZH_MONO : EN_MONO;
  const prefix = isZh ? 'wtd-lz' : 'wtd-l';

  // Safe geometry across full 0°..75° sweep:
  // Desktop pivot (168, 250), armLen = 164, comLen = 116, arcR = 64
  //   At 30°: tip (310.0, 168.0), CoM (268.5, 192.0), arcEnd (223.4, 218.0)
  //   At 75°: tip (210.4, 91.6) — safely inside white box (y=56..316), zero collision with top readout!
  // Mobile pivot (96, 224), armLen = 136, comLen = 96, arcR = 52
  //   At 30°: tip (213.8, 156.0), CoM (179.1, 176.0), arcEnd (141.0, 198.0)
  //   At 75°: tip (131.2, 92.6) — safely below top readout (y=68)!
  const copy = isZh
    ? {
        header: '图 03 · 单关节无刷直驱力学模型 · 交互倾角滑块 θ',
        badge: '1-DOF 静态模型',
        sliderLabel: '调整悬臂倾角 θ（0° 至 75°）',
        ratioLabel: '补偿力矩占比',
        modelNote: '理想单关节静态几何模型 · 持续负载与线圈温升仍待台架实测',
        datum: '0° 水平基准',
        mount: '台架刚性基座',
        pivot: '转轴 PIVOT',
        bldc: '无齿轮 BLDC',
        ff1: '重力前馈',
        ff2: '补偿力矩',
        com: '质心 CoM (m)',
        hand: '手推介入',
        card1k: '01 · 静态重力悬停',
        card1a: '编码器读数实时输出平衡电流，',
        card1b: '令灯臂在无齿轮背隙下平稳悬浮。',
        card1c: '代价：定子持续通电与发热约束',
        card2k: '02 · 随时手推接管',
        card2t: '即时反向驱动手感',
        card2a: '无齿轮自锁，也无需切换手动模式；',
        card2b: '手推到位后松手即原地稳定停住。',
        card2c: '待实测：持续负载上限与断电限位',
        caption: '<strong>图 03</strong> — 单关节无刷直驱重力矩交互模型（拖动滑块查看 θ 与 τ_comp = cos(θ)·τ_max 的实时变化）。理想单关节静态几何模型，实际负载与温升上限仍待台架实测。',
      }
    : {
        header: 'FIG. 03 · SINGLE-JOINT DIRECT-DRIVE MECHANICS · INTERACTIVE θ SLIDER',
        badge: '1-DOF STATICS',
        sliderLabel: 'Adjust arm elevation angle θ (0° to 75°)',
        ratioLabel: 'Torque share',
        modelNote: 'Ideal 1-DOF static geometry model — sustained payload & thermal rise pending bench test',
        datum: '0° datum',
        mount: 'RIGID BENCH MOUNT',
        pivot: 'PIVOT',
        bldc: 'gearless BLDC',
        ff1: 'gravity',
        ff2: 'feedforward',
        com: 'CoM (m)',
        hand: 'HAND PUSH',
        card1k: '01 · STATIC GRAVITY HOLD',
        card1a: 'Encoder angle feeds balancing current',
        card1b: 'so the arm floats without gear backlash.',
        card1c: 'Cost: continuous stator current &amp; heat',
        card2k: '02 · MANUAL OVERRIDE',
        card2t: 'Immediate Back-Drive',
        card2a: 'No gearbox lock or manual-mode toggle;',
        card2b: 'hand force repositions rotor and settles.',
        card2c: 'Pending: payload ceiling &amp; power-off stop',
        caption: '<strong>Fig. 03</strong> — Single-joint brushless direct-drive gravity torque model (drag θ to inspect τ_comp = cos(θ)·τ_max). Ideal 1-DOF static geometry model; sustained load and thermal limits pending bench test.',
      };

  return `
<figure class="article-figure">
  <div class="diagram-frame diagram-frame--wide" data-lamp-interactive data-ratio-label="${escAttr(copy.ratioLabel)}">
    <svg data-blueprint class="diagram-svg--desktop" viewBox="0 0 880 356" width="880" height="356" role="img" aria-label="${escAttr(copy.header)}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="${prefix}-d-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#214DCC" />
        </marker>
        <marker id="${prefix}-d-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#525D59" />
        </marker>
      </defs>

      <rect x="0.5" y="0.5" width="879" height="355" rx="4" fill="#F7F7F2" stroke="#CFD5D1" />
      <line x1="22" y1="40" x2="858" y2="40" stroke="#CFD5D1" />
      <text x="22" y="26" font-family="${M}" font-size="11" fill="#525D59" letter-spacing="0.04em">${copy.header}</text>
      <text x="858" y="26" text-anchor="end" font-family="${M}" font-size="10" fill="#525D59">${copy.badge}</text>

      <rect x="22" y="56" width="538" height="260" rx="4" fill="#FFFFFF" stroke="#CFD5D1" />
      <line x1="168" y1="250" x2="462" y2="250" stroke="#CFD5D1" stroke-width="1.15" stroke-dasharray="4 3" />
      <line x1="168" y1="98" x2="168" y2="250" stroke="#EFEFE8" stroke-width="1" />
      <text x="468" y="254" font-family="${M}" font-size="9.5" fill="#525D59">${copy.datum}</text>

      <!-- Live readout inside diagram top-left -->
      <text data-lamp-svg-readout x="36" y="76" font-family="${M}" font-size="11" font-weight="600" fill="#214DCC">θ = 30° · τ_comp = 0.87·τ_max</text>
      <rect x="36" y="84" width="186" height="5" rx="2.5" fill="#E6EAE4" />
      <rect data-lamp-svg-bar x="36" y="84" width="161.1" height="5" rx="2.5" fill="#214DCC" />

      <line x1="168" y1="250" x2="168" y2="292" stroke="#17221F" stroke-width="3" />
      <line x1="126" y1="292" x2="210" y2="292" stroke="#17221F" stroke-width="1.8" />
      <g stroke="#AEB7B2" stroke-width="1.1">
        <line x1="134" y1="292" x2="126" y2="302" />
        <line x1="148" y1="292" x2="140" y2="302" />
        <line x1="162" y1="292" x2="154" y2="302" />
        <line x1="176" y1="292" x2="168" y2="302" />
        <line x1="190" y1="292" x2="182" y2="302" />
        <line x1="204" y1="292" x2="196" y2="302" />
      </g>
      <text x="168" y="311" text-anchor="middle" font-family="${M}" font-size="9" fill="#525D59">${copy.mount}</text>

      <!-- Dynamic arm link -->
      <line data-lamp-arm="desktop" x1="168" y1="250" x2="310.0" y2="168.0" stroke="#17221F" stroke-width="4" stroke-linecap="round" />

      <!-- Dynamic angle arc theta -->
      <path data-lamp-arc="desktop" d="M 232 250 A 64 64 0 0 0 223.4 218.0" fill="none" stroke="#214DCC" stroke-width="1.5" />
      <text data-lamp-theta-label="desktop" x="242" y="236" font-family="${M}" font-size="11" font-weight="600" fill="#214DCC">θ=30°</text>

      <!-- Pivot motor -->
      <circle cx="168" cy="250" r="20" fill="#FAFAF6" stroke="#17221F" stroke-width="2" />
      <circle cx="168" cy="250" r="12" fill="none" stroke="#CFD5D1" stroke-width="1.2" stroke-dasharray="3 2" />
      <circle cx="168" cy="250" r="4.8" fill="#214DCC" />
      <text x="36" y="266" font-family="${M}" font-size="9.5" fill="#17221F" font-weight="600">${copy.pivot}</text>
      <text x="36" y="279" font-family="${M}" font-size="8.8" fill="#525D59">${copy.bldc}</text>

      <path d="M 134 244 A 34 34 0 0 1 174 216" fill="none" stroke="#214DCC" stroke-width="2" marker-end="url(#${prefix}-d-blue)" />
      <text x="36" y="182" font-family="${M}" font-size="11" font-weight="600" fill="#214DCC">τ_comp</text>
      <text x="36" y="196" font-family="${M}" font-size="8.8" fill="#525D59">${copy.ff1}</text>
      <text x="36" y="208" font-family="${M}" font-size="8.8" fill="#525D59">${copy.ff2}</text>

      <path d="M 200 258 A 34 34 0 0 1 180 282" fill="none" stroke="#525D59" stroke-width="1.5" stroke-dasharray="3 2" marker-end="url(#${prefix}-d-muted)" />
      <text x="216" y="280" font-family="${M}" font-size="10.2" font-weight="600" fill="#525D59">τ_g = m·g·L·cos(θ)</text>

      <!-- Dynamic CoM & gravity vector mg -->
      <circle data-lamp-com="desktop" cx="268.5" cy="192.0" r="6.2" fill="#17221F" />
      <circle data-lamp-com-dot="desktop" cx="268.5" cy="192.0" r="2.1" fill="#FFFFFF" />
      <text data-lamp-com-label="desktop" x="280" y="196" font-family="${M}" font-size="9.5" fill="#17221F" font-weight="600">${copy.com}</text>
      <line data-lamp-mg="desktop" x1="268.5" y1="200.0" x2="268.5" y2="246.0" stroke="#525D59" stroke-width="1.8" stroke-dasharray="4 2.5" marker-end="url(#${prefix}-d-muted)" />
      <text data-lamp-mg-label="desktop" x="278" y="232" font-family="${M}" font-size="10.8" font-weight="600" fill="#525D59">mg</text>

      <!-- Dynamic arm tip marker -->
      <circle data-lamp-tip="desktop" cx="310.0" cy="168.0" r="4.8" fill="#214DCC" />
      <text data-lamp-tip-label="desktop" x="322" y="171" font-family="${M}" font-size="9.2" font-weight="600" fill="#214DCC">${copy.hand}</text>

      <!-- Right explanation cards -->
      <rect x="576" y="56" width="282" height="122" rx="4" fill="#E8EEFA" stroke="#214DCC" stroke-width="1.5" />
      <text x="592" y="78" font-family="${M}" font-size="10" font-weight="600" fill="#214DCC">${copy.card1k}</text>
      <text data-lamp-eq="desktop" x="592" y="102" font-family="${S}" font-size="14" font-weight="600" fill="#17221F">τ_comp = 0.87·τ_max</text>
      <text x="592" y="124" font-family="${S}" font-size="11.8" fill="#17221F">${copy.card1a}</text>
      <text x="592" y="142" font-family="${S}" font-size="11.8" fill="#525D59">${copy.card1b}</text>
      <text x="592" y="164" font-family="${M}" font-size="9.2" fill="#214DCC">${copy.card1c}</text>

      <rect x="576" y="194" width="282" height="122" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.4" />
      <text x="592" y="216" font-family="${M}" font-size="10" font-weight="600" fill="#525D59">${copy.card2k}</text>
      <text x="592" y="240" font-family="${S}" font-size="14" font-weight="600" fill="#17221F">${copy.card2t}</text>
      <text x="592" y="262" font-family="${S}" font-size="11.8" fill="#17221F">${copy.card2a}</text>
      <text x="592" y="280" font-family="${S}" font-size="11.8" fill="#525D59">${copy.card2b}</text>
      <text x="592" y="302" font-family="${M}" font-size="9.2" fill="#525D59">${copy.card2c}</text>

      <text x="22" y="340" font-family="${M}" font-size="10" font-weight="600" fill="#17221F">${copy.modelNote}</text>
    </svg>

    <svg class="diagram-svg--mobile" viewBox="0 0 400 314" width="400" height="314" role="img" aria-label="${escAttr(copy.header)}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="${prefix}-m-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#214DCC" />
        </marker>
        <marker id="${prefix}-m-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#525D59" />
        </marker>
      </defs>
      <rect x="0.5" y="0.5" width="399" height="313" rx="4" fill="#F7F7F2" stroke="#CFD5D1" />
      <line x1="16" y1="36" x2="384" y2="36" stroke="#CFD5D1" />
      <text x="16" y="23" font-family="${M}" font-size="10" fill="#525D59">${isZh ? '图 03 · 1-DOF 重力矩交互模型' : 'FIG. 03 · 1-DOF GRAVITY TORQUE MODEL'}</text>

      <rect x="16" y="48" width="368" height="232" rx="4" fill="#FFFFFF" stroke="#CFD5D1" />
      <text data-lamp-svg-readout-m x="28" y="68" font-family="${M}" font-size="10" font-weight="600" fill="#214DCC">θ = 30° · τ_comp = 0.87·τ_max</text>
      <line x1="96" y1="224" x2="344" y2="224" stroke="#CFD5D1" stroke-dasharray="4 3" />
      <line x1="96" y1="224" x2="96" y2="260" stroke="#17221F" stroke-width="2.5" />
      <line x1="64" y1="260" x2="128" y2="260" stroke="#17221F" stroke-width="1.6" />

      <line data-lamp-arm="mobile" x1="96" y1="224" x2="213.8" y2="156.0" stroke="#17221F" stroke-width="3.2" stroke-linecap="round" />
      <path data-lamp-arc="mobile" d="M 148 224 A 52 52 0 0 0 141.0 198.0" fill="none" stroke="#214DCC" stroke-width="1.35" />
      <text data-lamp-theta-label="mobile" x="155" y="213" font-family="${M}" font-size="10" font-weight="600" fill="#214DCC">θ=30°</text>

      <circle cx="96" cy="224" r="15" fill="#FAFAF6" stroke="#17221F" stroke-width="1.8" />
      <circle cx="96" cy="224" r="4.2" fill="#214DCC" />
      <path d="M 70 218 A 26 26 0 0 1 101 198" fill="none" stroke="#214DCC" stroke-width="1.7" marker-end="url(#${prefix}-m-blue)" />
      <text x="26" y="194" font-family="${M}" font-size="9.2" font-weight="600" fill="#214DCC">τ_comp</text>

      <circle data-lamp-com="mobile" cx="179.1" cy="176.0" r="5" fill="#17221F" />
      <line data-lamp-mg="mobile" x1="179.1" y1="182.0" x2="179.1" y2="220.0" stroke="#525D59" stroke-width="1.6" stroke-dasharray="3 2" marker-end="url(#${prefix}-m-muted)" />
      <text data-lamp-mg-label="mobile" x="187" y="206" font-family="${M}" font-size="9.5" font-weight="600" fill="#525D59">mg</text>
      <circle data-lamp-tip="mobile" cx="213.8" cy="156.0" r="4" fill="#214DCC" />

      <text x="16" y="298" font-family="${M}" font-size="8.6" font-weight="600" fill="#17221F">${copy.modelNote}</text>
    </svg>

    <div class="lamp-controls">
      <div class="lamp-readout-row">
        <span data-lamp-readout>
          θ = <strong class="lamp-readout-strong" data-lamp-deg>30°</strong> ·
          τ_comp = <strong class="lamp-readout-strong" data-lamp-tau>0.87·τ_max</strong>
        </span>
        <span class="mono" data-lamp-pct>${copy.ratioLabel}: 87%</span>
      </div>
      <div class="lamp-bar-track" aria-hidden="true">
        <div class="lamp-bar-fill" data-lamp-bar style="width: 86.6%;"></div>
      </div>
      <div class="lamp-slider-row">
        <span>0°</span>
        <input
          type="range"
          class="lamp-slider"
          min="0"
          max="75"
          value="30"
          step="1"
          data-lamp-slider
          aria-label="${escAttr(copy.sliderLabel)}"
        />
        <span>75°</span>
      </div>
      <p class="sandbox-footnote" style="margin-top: 0;">${copy.modelNote}</p>
    </div>
  </div>
  <figcaption class="diagram-caption">${copy.caption}</figcaption>
</figure>
`;
}

function buildPointCloudDiagram(isZh) {
  const S = isZh ? ZH_SANS : EN_SANS;
  const M = isZh ? ZH_MONO : EN_MONO;
  const prefix = isZh ? 'wtd-pz' : 'wtd-p';

  const stages = isZh
    ? [
        {
          id: 'raw',
          btn: '01 · 原始扫描',
          kicker: '阶段 01 · 原始点云输入 · RAW SCAN',
          title: '原始罐体扫描：含掠射角边缘离群点与稀疏噪点',
          body: '工业扫描仪在容器壁掠射角处会产生大量飞点与拖尾噪声；若直接投入全局曲面拟合，边缘畸变会被放大并直接污染体积结果。',
          meta: '输入：原始三维点云 · 输出：按高度 z 分层的待滤波截面点集 · 代价：不能直接做全局泊松/凸包拟合',
        },
        {
          id: 'slice',
          btn: '02 · 切片滤波',
          kicker: '阶段 02 · 核心精修 · SLICE CONTOUR FILTERING',
          title: '二维截面切片轮廓滤波：逐层剔除边界异常点',
          body: '将三维点云沿高度轴切分为等距二维截面 zᵢ，在每一层平面内利用 OpenCV/几何约束剥离外围飞点并收敛出干净闭合轮廓，兼顾可解释性与可控性。',
          meta: '输入：原始分层点集 · 输出：干净二维闭合轮廓序列 · 代价：需要针对扫描密度与罐体曲率选择合理切片步长 Δz',
        },
        {
          id: 'mesh',
          btn: '03 · 封闭网格',
          kicker: '阶段 03 · 曲面重建 · WATERTIGHT SURFACE MESH',
          title: '封闭水密三维表面网格：无毛刺、无破洞',
          body: '基于逐层清洗后的轮廓放样构建封闭三维外壳，避免未滤噪点云常见的自交三角面与尖刺突起，让下游可视化与工程校验都基于一致几何体。',
          meta: '输入：清洗后的二维轮廓序列 · 输出：封闭水密三维壳体网格 · 代价：强依赖相邻切片轮廓拓扑连续性',
        },
        {
          id: 'volume',
          btn: '04 · 体积积分',
          kicker: '阶段 04 · 工程输出 · LAYER VOLUME INTEGRATION',
          title: '逐层面积积分 V = ∑ Aᵢ · Δz',
          body: '沿高度轴对每层清洗后的闭合截面面积 Aᵢ 乘以层厚 Δz 求和，给出稳定、可审计的容器封闭体积估算，且误差来源可直接回溯至具体切片层。',
          meta: '输入：封闭轮廓面积与层厚 Δz · 输出：估算体积 V · 边界：工业现场原始扫描与客户精度日志保密未公开',
        },
      ]
    : [
        {
          id: 'raw',
          btn: '01 · Raw Scan',
          kicker: 'STAGE 01 · INPUT · RAW SCAN',
          title: 'Raw industrial tank scan with grazing-angle edge noise',
          body: 'Industrial scanners introduce stray boundary points at grazing wall angles; feeding unfiltered clouds straight into global surface fitting amplifies edge distortion.',
          meta: 'In: raw 3D point cloud · Out: height-indexed raw layers · Trade-off: global meshing without pre-filtering skews volume',
        },
        {
          id: 'slice',
          btn: '02 · Slice Filter',
          kicker: 'STAGE 02 · CORE REFINEMENT · SLICE CONTOUR FILTERING',
          title: '2D cross-sectional contour filtering rejects edge outliers per slice',
          body: 'Slices the 3D cloud along height zᵢ and applies 2D contour refinement in OpenCV/C++ to discard stray boundary noise before lofting, keeping failure modes auditable layer by layer.',
          meta: 'In: raw height slices · Out: clean closed 2D contours · Trade-off: slice spacing Δz must balance curvature fidelity vs. sparsity',
        },
        {
          id: 'mesh',
          btn: '03 · Watertight Mesh',
          kicker: 'STAGE 03 · SURFACE BUILD · WATERTIGHT SURFACE MESH',
          title: 'Closed watertight surface shell without jagged spikes',
          body: 'Lofts the refined cross-sections into a closed shell free of self-intersections and boundary spikes, keeping geometric inspection and volume calculation consistent.',
          meta: 'In: filtered 2D contours · Out: watertight 3D mesh · Trade-off: assumes smooth topological continuity between adjacent slices',
        },
        {
          id: 'volume',
          btn: '04 · Layer Volume',
          kicker: 'STAGE 04 · OUTPUT · LAYER VOLUME INTEGRATION',
          title: 'Layered volume integration V = ∑ Aᵢ · Δz',
          body: 'Integrates cleaned cross-sectional area Aᵢ across layer thickness Δz so anomalies can be traced directly back to specific height slices rather than hidden inside a black-box mesh.',
          meta: 'In: slice areas Aᵢ & Δz · Out: enclosed volume V · Boundary: raw industrial scans & client benchmarks remain confidential',
        },
      ];

  const def = stages[1];
  const toolbarTitle = isZh
    ? '点击四步流水线任意阶段查看处理要点与工程代价'
    : 'Click any pipeline stage to inspect inputs, outputs & trade-offs';

  return `
<figure class="article-figure">
  <div class="diagram-frame diagram-frame--wide" data-stage-diagram="pointcloud">
    <div class="diagram-toolbar">
      <span class="diagram-toolbar__title">${toolbarTitle}</span>
      <div class="diagram-toggle-group" role="tablist" aria-label="${escAttr(toolbarTitle)}">
        ${stages
          .map(
            (st) => `<button type="button" class="seg-btn${st.id === def.id ? ' is-active' : ''}" role="tab" aria-selected="${st.id === def.id ? 'true' : 'false'}" data-stage-btn="${st.id}" data-kicker="${escAttr(st.kicker)}" data-title="${escAttr(st.title)}" data-body="${escAttr(st.body)}" data-meta="${escAttr(st.meta)}">${st.btn}</button>`
          )
          .join('')}
      </div>
    </div>

    <svg data-blueprint class="diagram-svg--desktop" viewBox="0 0 880 318" width="880" height="318" role="img" aria-label="${isZh ? '四步截面点云几何滤波与体积积分管线' : 'Four-Step Cross-Sectional Geometry and Volume Pipeline'}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="${prefix}-d-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#214DCC" />
        </marker>
      </defs>

      <rect x="0.5" y="0.5" width="879" height="317" rx="4" fill="#F7F7F2" stroke="#CFD5D1" />
      <line x1="22" y1="40" x2="858" y2="40" stroke="#CFD5D1" />
      <text x="22" y="26" font-family="${M}" font-size="11" fill="#525D59" letter-spacing="0.04em">${isZh ? '图 03 · 四步截面点云几何滤波与体积积分管线' : 'FIG. 03 · FOUR-STEP CROSS-SECTIONAL GEOMETRY &amp; VOLUME PIPELINE'}</text>
      <text x="858" y="26" text-anchor="end" font-family="${M}" font-size="10" fill="#525D59">PYTHON / C++ / OPENCV</text>

      <!-- 01 Raw Scan -->
      <g class="svg-interactive-node" data-stage-node="raw">
        <rect data-stage-box x="22" y="58" width="186" height="222" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.35" />
        <text data-stage-kicker x="34" y="78" font-family="${M}" font-size="9.5" fill="#525D59">${isZh ? '01 · 输入' : '01 · INPUT'}</text>
        <text x="34" y="98" font-family="${S}" font-size="13.5" font-weight="600" fill="#17221F">${isZh ? '原始扫描点云' : 'Raw Scan'}</text>
        <text x="34" y="114" font-family="${M}" font-size="9.2" fill="#525D59">${isZh ? '（含边界噪点）' : '(boundary noise)'}</text>
        <rect x="34" y="126" width="162" height="108" rx="3" fill="#F7F7F2" stroke="#CFD5D1" />
        <g fill="#17221F">
          <circle cx="88" cy="150" r="2.2" /><circle cx="112" cy="146" r="2.2" /><circle cx="136" cy="152" r="2.2" />
          <circle cx="78" cy="174" r="2.2" /><circle cx="146" cy="174" r="2.2" />
          <circle cx="82" cy="198" r="2.2" /><circle cx="142" cy="198" r="2.2" />
          <circle cx="98" cy="212" r="2.2" /><circle cx="126" cy="211" r="2.2" />
        </g>
        <g fill="#EFEFE8" stroke="#525D59" stroke-width="1.1">
          <circle cx="52" cy="142" r="2.6" /><circle cx="174" cy="144" r="2.6" />
          <circle cx="56" cy="208" r="2.6" /><circle cx="172" cy="214" r="2.6" />
          <circle cx="164" cy="166" r="2.4" />
        </g>
        <text x="115" y="254" text-anchor="middle" font-family="${S}" font-size="11" fill="#525D59">${isZh ? '掠射角边缘外点' : 'Grazing-angle edge'}</text>
        <text x="115" y="268" text-anchor="middle" font-family="${S}" font-size="11" fill="#525D59">${isZh ? '会直接扭曲拟合' : 'outliers skew fit'}</text>
      </g>

      <line x1="208" y1="176" x2="230" y2="176" stroke="#214DCC" stroke-width="1.7" marker-end="url(#${prefix}-d-blue)" />

      <!-- 02 Slice Filter -->
      <g class="svg-interactive-node" data-stage-node="slice">
        <rect data-stage-box x="238" y="58" width="186" height="222" rx="4" fill="#E8EEFA" stroke="#214DCC" stroke-width="1.85" />
        <text data-stage-kicker x="250" y="78" font-family="${M}" font-size="9.5" fill="#214DCC" font-weight="600">${isZh ? '02 · 核心滤波' : '02 · CORE FILTER'}</text>
        <text x="250" y="98" font-family="${S}" font-size="13.5" font-weight="600" fill="#17221F">${isZh ? '截面切片' : 'Slice-Based'}</text>
        <text x="250" y="114" font-family="${S}" font-size="13.5" font-weight="600" fill="#17221F">${isZh ? '轮廓精修滤波' : 'Contour Filtering'}</text>
        <rect x="250" y="126" width="162" height="108" rx="3" fill="#FFFFFF" stroke="#214DCC" stroke-width="1" />
        <ellipse cx="331" cy="180" rx="38" ry="30" fill="#E8EEFA" stroke="#214DCC" stroke-width="1.8" />
        <g stroke="#AEB7B2" stroke-width="1.2">
          <line x1="266" y1="142" x2="274" y2="150" /><line x1="274" y1="142" x2="266" y2="150" />
          <line x1="386" y1="145" x2="394" y2="153" /><line x1="394" y1="145" x2="386" y2="153" />
          <line x1="382" y1="210" x2="390" y2="218" /><line x1="390" y1="210" x2="382" y2="218" />
        </g>
        <text x="331" y="184" text-anchor="middle" font-family="${M}" font-size="9.5" font-weight="600" fill="#214DCC">${isZh ? '二维切片 zᵢ' : '2D SLICE zᵢ'}</text>
        <text x="331" y="254" text-anchor="middle" font-family="${S}" font-size="11" fill="#17221F">${isZh ? '按单层截面剔除' : 'Reject edge outliers'}</text>
        <text x="331" y="268" text-anchor="middle" font-family="${S}" font-size="11" fill="#17221F">${isZh ? '边缘异常离群点' : 'per cross-section'}</text>
      </g>

      <line x1="424" y1="176" x2="446" y2="176" stroke="#214DCC" stroke-width="1.7" marker-end="url(#${prefix}-d-blue)" />

      <!-- 03 Watertight Mesh -->
      <g class="svg-interactive-node" data-stage-node="mesh">
        <rect data-stage-box x="454" y="58" width="186" height="222" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.35" />
        <text data-stage-kicker x="466" y="78" font-family="${M}" font-size="9.5" fill="#525D59">${isZh ? '03 · 曲面重建' : '03 · SURFACE'}</text>
        <text x="466" y="98" font-family="${S}" font-size="13.5" font-weight="600" fill="#17221F">${isZh ? '封闭水密' : 'Watertight'}</text>
        <text x="466" y="114" font-family="${S}" font-size="13.5" font-weight="600" fill="#17221F">${isZh ? '三维表面网格' : 'Surface Mesh'}</text>
        <rect x="466" y="126" width="162" height="108" rx="3" fill="#F7F7F2" stroke="#CFD5D1" />
        <g fill="none" stroke="#17221F">
          <ellipse cx="547" cy="149" rx="36" ry="11" fill="#EFEFE8" stroke-width="1.4" />
          <ellipse cx="547" cy="179" rx="36" ry="11" stroke="#AEB7B2" stroke-width="1" stroke-dasharray="3 2" />
          <ellipse cx="547" cy="209" rx="36" ry="11" stroke-width="1.4" />
          <line x1="511" y1="149" x2="511" y2="209" stroke-width="1.4" />
          <line x1="583" y1="149" x2="583" y2="209" stroke-width="1.4" />
          <line x1="526" y1="158" x2="547" y2="219" stroke="#AEB7B2" stroke-width="0.9" />
          <line x1="568" y1="158" x2="547" y2="219" stroke="#AEB7B2" stroke-width="0.9" />
        </g>
        <text x="547" y="254" text-anchor="middle" font-family="${S}" font-size="11" fill="#525D59">${isZh ? '平滑封闭外壳' : 'Clean closed shell'}</text>
        <text x="547" y="268" text-anchor="middle" font-family="${S}" font-size="11" fill="#525D59">${isZh ? '消除锯齿毛刺' : 'without boundary spikes'}</text>
      </g>

      <line x1="640" y1="176" x2="662" y2="176" stroke="#214DCC" stroke-width="1.7" marker-end="url(#${prefix}-d-blue)" />

      <!-- 04 Layer Volume -->
      <g class="svg-interactive-node" data-stage-node="volume">
        <rect data-stage-box x="670" y="58" width="188" height="222" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.35" />
        <text data-stage-kicker x="682" y="78" font-family="${M}" font-size="9.5" fill="#525D59">${isZh ? '04 · 体积输出' : '04 · OUTPUT'}</text>
        <text x="682" y="98" font-family="${S}" font-size="13.5" font-weight="600" fill="#17221F">${isZh ? '分层体积' : 'Layer Volume'}</text>
        <text x="682" y="114" font-family="${S}" font-size="13.5" font-weight="600" fill="#17221F">${isZh ? '累加积分' : 'Integration'}</text>
        <rect x="682" y="126" width="164" height="108" rx="3" fill="#F7F7F2" stroke="#CFD5D1" />
        <g fill="none">
          <rect x="706" y="146" width="76" height="14" rx="2" fill="#E8EEFA" stroke="#214DCC" stroke-width="1.3" />
          <rect x="706" y="164" width="76" height="14" rx="2" fill="#FFFFFF" stroke="#17221F" stroke-width="1.2" />
          <rect x="706" y="182" width="76" height="14" rx="2" fill="#FFFFFF" stroke="#17221F" stroke-width="1.2" />
          <rect x="706" y="200" width="76" height="14" rx="2" fill="#EFEFE8" stroke="#525D59" stroke-width="1.1" />
        </g>
        <text x="744" y="156" text-anchor="middle" font-family="${M}" font-size="8.5" fill="#214DCC" font-weight="600">Aᵢ</text>
        <line x1="788" y1="164" x2="800" y2="164" stroke="#214DCC" stroke-width="1" />
        <line x1="788" y1="178" x2="800" y2="178" stroke="#214DCC" stroke-width="1" />
        <line x1="795" y1="164" x2="795" y2="178" stroke="#214DCC" stroke-width="1.3" />
        <text x="804" y="175" font-family="${M}" font-size="10.5" font-weight="600" fill="#214DCC">Δz</text>

        <text x="764" y="254" text-anchor="middle" font-family="${M}" font-size="11.5" font-weight="600" fill="#214DCC">V = ∑ Aᵢ · Δz</text>
        <text x="764" y="269" text-anchor="middle" font-family="${S}" font-size="10.8" fill="#525D59">${isZh ? '封闭容器体积估算' : 'Integrated enclosed volume'}</text>
      </g>

      <text x="22" y="302" font-family="${M}" font-size="9.8" fill="#525D59">${isZh ? '博智林机器人实习期间算法管线概念图 · 原始工业现场扫描与客户精度日志保密未公开' : 'Conceptual pipeline from Bright Dream Robotics internship · raw facility scans and client logs remain confidential'}</text>
    </svg>

    <svg class="diagram-svg--mobile" viewBox="0 0 400 446" width="400" height="446" role="img" aria-label="${isZh ? '四步点云几何管线' : 'Four-Step Point-Cloud Geometry Pipeline'}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="${prefix}-m-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#214DCC" />
        </marker>
      </defs>
      <rect x="0.5" y="0.5" width="399" height="445" rx="4" fill="#F7F7F2" stroke="#CFD5D1" />
      <line x1="16" y1="36" x2="384" y2="36" stroke="#CFD5D1" />
      <text x="16" y="23" font-family="${M}" font-size="10" fill="#525D59">${isZh ? '图 03 · 四步点云几何管线' : 'FIG. 03 · 4-STEP GEOMETRY PIPELINE'}</text>

      <g class="svg-interactive-node" data-stage-node="raw">
        <rect data-stage-box x="16" y="50" width="368" height="68" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.3" />
        <text data-stage-kicker x="28" y="69" font-family="${M}" font-size="9.2" fill="#525D59">${isZh ? '01 · 输入' : '01 · INPUT'}</text>
        <text x="28" y="89" font-family="${S}" font-size="13.5" font-weight="600" fill="#17221F">${isZh ? '原始扫描点云（含边界噪点）' : 'Raw Scan (boundary noise)'}</text>
        <text x="28" y="106" font-family="${S}" font-size="11" fill="#525D59">${isZh ? '掠射角稀疏边缘与杂散外点' : 'Sparse grazing-angle edges &amp; stray outliers'}</text>
      </g>

      <line x1="200" y1="118" x2="200" y2="138" stroke="#214DCC" stroke-width="1.6" marker-end="url(#${prefix}-m-blue)" />

      <g class="svg-interactive-node" data-stage-node="slice">
        <rect data-stage-box x="16" y="144" width="368" height="68" rx="4" fill="#E8EEFA" stroke="#214DCC" stroke-width="1.75" />
        <text data-stage-kicker x="28" y="163" font-family="${M}" font-size="9.2" fill="#214DCC" font-weight="600">${isZh ? '02 · 核心精修' : '02 · CORE REFINEMENT'}</text>
        <text x="28" y="183" font-family="${S}" font-size="13.5" font-weight="600" fill="#17221F">${isZh ? '截面切片轮廓滤波' : 'Slice-Based Contour Filtering'}</text>
        <text x="28" y="200" font-family="${S}" font-size="11" fill="#525D59">${isZh ? '在二维截面逐层剔除边界离群点' : 'Rejects edge outliers per 2D cross-section'}</text>
      </g>

      <line x1="200" y1="212" x2="200" y2="232" stroke="#214DCC" stroke-width="1.6" marker-end="url(#${prefix}-m-blue)" />

      <g class="svg-interactive-node" data-stage-node="mesh">
        <rect data-stage-box x="16" y="238" width="368" height="68" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.3" />
        <text data-stage-kicker x="28" y="257" font-family="${M}" font-size="9.2" fill="#525D59">${isZh ? '03 · 曲面重建' : '03 · SURFACE BUILD'}</text>
        <text x="28" y="277" font-family="${S}" font-size="13.5" font-weight="600" fill="#17221F">${isZh ? '封闭水密三维表面网格' : 'Watertight Surface Mesh'}</text>
        <text x="28" y="294" font-family="${S}" font-size="11" fill="#525D59">${isZh ? '无尖刺的封闭壳体几何' : 'Lofted closed shell without jagged spikes'}</text>
      </g>

      <line x1="200" y1="306" x2="200" y2="326" stroke="#214DCC" stroke-width="1.6" marker-end="url(#${prefix}-m-blue)" />

      <g class="svg-interactive-node" data-stage-node="volume">
        <rect data-stage-box x="16" y="332" width="368" height="72" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.3" />
        <text data-stage-kicker x="28" y="351" font-family="${M}" font-size="9.2" fill="#525D59">${isZh ? '04 · 体积输出' : '04 · VOLUME OUTPUT'}</text>
        <text x="28" y="372" font-family="${S}" font-size="13.5" font-weight="600" fill="#17221F">${isZh ? '分层体积积分 (∑ Aᵢ · Δz)' : 'Layer Volume Integration (∑ Aᵢ · Δz)'}</text>
        <text x="28" y="390" font-family="${S}" font-size="11" fill="#525D59">${isZh ? '沿高度 Δz 逐层累加清洗后的截面积' : 'Sums filtered slice areas across height Δz'}</text>
      </g>

      <text x="16" y="428" font-family="${M}" font-size="8.8" fill="#525D59">${isZh ? '概念流程 · 工业扫描数据保密' : 'Conceptual pipeline · industrial scans confidential'}</text>
    </svg>

    <div class="diagram-detail-card" role="tabpanel" aria-live="polite" data-stage-detail>
      <span class="diagram-detail-card__kicker" data-stage-detail-kicker>${def.kicker}</span>
      <h3 class="diagram-detail-card__title" data-stage-detail-title>${def.title}</h3>
      <p class="diagram-detail-card__body" data-stage-detail-body>${def.body}</p>
      <p class="diagram-detail-card__meta" data-stage-detail-meta>${def.meta}</p>
    </div>
  </div>
  <figcaption class="diagram-caption">${isZh ? '<strong>图 03</strong> — 四步截面点云几何滤波与体积积分管线。点击任一阶段可查看输入、输出与工程权衡。' : '<strong>Fig. 03</strong> — Four-step geometry pipeline from raw scan to slice-based contour filtering, watertight surface meshing, and layered volume integration (∑ A · Δz). Click any stage for details.'}</figcaption>
</figure>
`;
}

function buildBikeDiagram(isZh) {
  const S = isZh ? ZH_SANS : EN_SANS;
  const M = isZh ? ZH_MONO : EN_MONO;
  const prefix = isZh ? 'wtd-bz' : 'wtd-b';

  const nodes = isZh
    ? [
        {
          id: 'hub',
          btn: 'ESP32-S3 码表中枢',
          kicker: '核心中枢 · BLE 双角色网关 · COMPUTER_CORE',
          title: 'ESP32-S3 码表：对下作中心连传感，对上作外设连 iPhone',
          body: '通过纯 C11 硬件无关核心（computer_core + bike_proto）处理样本聚合、轨迹记录、GPX 导出与 BLE 分片；对下聚合 GPS、功率计与车灯状态，对上供手机骑行后批量拉取。',
          meta: '已验证：C11 宿主单元测试 · 待验证：三色 BWR 墨水屏 LUT/局部刷新与双角色射频并发',
        },
        {
          id: 'power',
          btn: '0x1818 功率计',
          kicker: '外设节点 · 标准 BLE CPS (0x1818) · POWER_CORE',
          title: '单边起步应变片功率计：坚持标准协议不锁生态',
          body: '采用标准 BLE Cycling Power Service (0x1818 / 0x2A63)，可被自研码表、Garmin 或 Apple Watch 直接读取；power_core 已在宿主单测中完成标定、温度补偿与 Auto-zero 验证。',
          meta: '已验证：C11 power_core 单测与 Swift 解析一致 · 待验证：应变片长期防水封装与路测标定',
        },
        {
          id: 'lights',
          btn: '前后车灯 + Varia',
          kicker: '外设节点 · 自定义 0xFFA0 + Varia 兼容 · LIGHT_CORE',
          title: '前灯自动调光与后灯 IMU 刹车感应，脱离码表也可独立运行',
          body: '前灯依据环境光自动调光与过热保护（headlight_core）；后灯基于本地 IMU 自主触发刹车高亮，并可选广播 Varia 兼容服务以接入第三方码表。',
          meta: '已验证：headlight_core / taillight_core 宿主单测 · 待验证：实板恒流驱动与散热实测',
        },
        {
          id: 'ios',
          btn: 'iOS HealthKit 同步',
          kicker: '移动端应用 · SWIFTUI MVP · LOSSLESS HEALTHKIT',
          title: '优先跑通 Apple Health 无损 HKWorkout 写入通路',
          body: '在硬件点亮前先实现 SwiftUI 三页应用与 FoldingBikeCore，直接写入完整训练、功率、踏频、速度、主动能量与 GPS 路线，绕开商用生态的多跳桥接丢数据问题。',
          meta: '已验证：纯 Swift 核心测试与模拟骑行流 · 待验证：iPhone 真机 HealthKit 与实体功率计联调',
        },
      ]
    : [
        {
          id: 'hub',
          btn: 'ESP32-S3 Hub',
          kicker: 'CORE GATEWAY · DUAL-ROLE BLE · COMPUTER_CORE',
          title: 'ESP32-S3 Bike Computer: BLE Central downward, Peripheral upward',
          body: 'Hardware-independent C11 cores (computer_core + bike_proto) handle sample aggregation, flash track codecs, GPX export, and BLE fragmentation across lights, power meter, and phone sync.',
          meta: 'Verified: C11 host unit tests · Pending: tri-color BWR e-ink LUT/partial refresh & dual-role radio concurrency',
        },
        {
          id: 'power',
          btn: '0x1818 Power Meter',
          kicker: 'PERIPHERAL · STANDARD BLE CPS (0x1818) · POWER_CORE',
          title: 'Single-sided strain-gauge power meter using open 0x1818 GATT',
          body: 'Publishes standard Cycling Power Service (0x1818 / 0x2A63) so third-party head units and watches work out of the box; power_core covers calibration, temperature compensation, and auto-zero.',
          meta: 'Verified: C11 power_core tests & byte-parity with Swift · Pending: long-term waterproofing & road calibration',
        },
        {
          id: 'lights',
          btn: 'Smart Lights + Varia',
          kicker: 'PERIPHERALS · 0xFFA0 + VARIA COMPAT · LIGHT_CORE',
          title: 'Autonomous ambient auto-dim headlight & IMU brake taillight',
          body: 'Headlight runs local ambient dimming and thermal throttling (headlight_core); taillight triggers local IMU brake patterns and optionally advertises Varia-compatible control.',
          meta: 'Verified: headlight_core & taillight_core host tests · Pending: constant-current driver thermal bench tests',
        },
        {
          id: 'ios',
          btn: 'iOS HealthKit Sync',
          kicker: 'COMPANION APP · SWIFTUI MVP · LOSSLESS HEALTHKIT',
          title: 'iOS MVP built first to prove lossless Apple Health HKWorkout writes',
          body: 'Writes full cyclingPower, cyclingCadence, cyclingSpeed, activeEnergyBurned, and HKWorkoutRoute directly via HealthKit—eliminating lossy multi-hop third-party bridges.',
          meta: 'Verified: Swift core/adapter tests & simulated ride · Pending: iPhone real-device HealthKit & BLE acceptance',
        },
      ];

  const def = nodes[0];
  const toolbarTitle = isZh
    ? '点击拓扑节点查看 BLE 角色、GATT 服务与当前验证边界'
    : 'Select any topology node to inspect BLE role, GATT service & verification limits';

  return `
<figure class="article-figure">
  <div class="diagram-frame diagram-frame--wide" data-stage-diagram="bike">
    <div class="diagram-toolbar">
      <span class="diagram-toolbar__title">${toolbarTitle}</span>
      <div class="diagram-toggle-group" role="tablist" aria-label="${escAttr(toolbarTitle)}">
        ${nodes
          .map(
            (n) => `<button type="button" class="seg-btn${n.id === def.id ? ' is-active' : ''}" role="tab" aria-selected="${n.id === def.id ? 'true' : 'false'}" data-stage-btn="${n.id}" data-kicker="${escAttr(n.kicker)}" data-title="${escAttr(n.title)}" data-body="${escAttr(n.body)}" data-meta="${escAttr(n.meta)}">${n.btn}</button>`
          )
          .join('')}
      </div>
    </div>

    <svg data-blueprint class="diagram-svg--desktop" viewBox="0 0 880 342" width="880" height="342" role="img" aria-label="${isZh ? '折叠车电子装备双角色 BLE 拓扑架构图' : 'Folding-Bike Dual-Role BLE Topology Diagram'}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="${prefix}-d-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#214DCC" />
        </marker>
        <marker id="${prefix}-d-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#17221F" />
        </marker>
      </defs>

      <rect x="0.5" y="0.5" width="879" height="341" rx="4" fill="#F7F7F2" stroke="#CFD5D1" />
      <line x1="22" y1="40" x2="858" y2="40" stroke="#CFD5D1" />
      <text x="22" y="26" font-family="${M}" font-size="11" fill="#525D59" letter-spacing="0.04em">${isZh ? '图 03 · 折叠车双角色 BLE 拓扑与 C11 硬件无关核心' : 'FIG. 03 · DUAL-ROLE BLE TOPOLOGY &amp; HARDWARE-INDEPENDENT C11 CORES'}</text>
      <text x="858" y="26" text-anchor="end" font-family="${M}" font-size="10" fill="#525D59">ESP32-S3 / nRF52840 / iOS 17+</text>

      <!-- Top: iOS App -->
      <g class="svg-interactive-node" data-stage-node="ios">
        <rect data-stage-box x="274" y="54" width="332" height="64" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.4" />
        <text data-stage-kicker x="290" y="74" font-family="${M}" font-size="9.5" fill="#525D59">${isZh ? '移动端 · BLE CENTRAL · SWIFTUI' : 'COMPANION APP · BLE CENTRAL · SWIFTUI'}</text>
        <text x="290" y="95" font-family="${S}" font-size="14" font-weight="600" fill="#17221F">${isZh ? 'iOS 同步应用 → 完整 Apple HealthKit' : 'iOS Sync App → Lossless Apple HealthKit'}</text>
        <text x="290" y="110" font-family="${M}" font-size="9" fill="#525D59">HKWorkout · Power / Cadence / Speed / Route</text>
      </g>

      <line x1="440" y1="118" x2="440" y2="144" stroke="#214DCC" stroke-width="1.75" marker-start="url(#${prefix}-d-blue)" marker-end="url(#${prefix}-d-blue)" />
      <text x="452" y="135" font-family="${M}" font-size="9" fill="#214DCC" font-weight="600">0xFFE0 GPX / Sync</text>

      <!-- Middle: Dual-Role Hub -->
      <g class="svg-interactive-node" data-stage-node="hub">
        <rect data-stage-box x="220" y="148" width="440" height="72" rx="4" fill="#E8EEFA" stroke="#214DCC" stroke-width="1.85" />
        <text data-stage-kicker x="236" y="168" font-family="${M}" font-size="9.5" fill="#214DCC" font-weight="600">${isZh ? 'BLE 双角色中枢 · 向上外设 / 向下中心' : 'DUAL-ROLE BLE HUB · PERIPHERAL UP / CENTRAL DOWN'}</text>
        <text x="236" y="190" font-family="${S}" font-size="14.5" font-weight="600" fill="#17221F">${isZh ? 'ESP32-S3 码表（三色墨水屏 + GPS + Flash）' : 'ESP32-S3 Bike Computer (BWR E-Ink + GPS + Flash)'}</text>
        <text x="236" y="208" font-family="${M}" font-size="9.2" fill="#525D59">computer_core + bike_proto (pure C11 · zero malloc)</text>
      </g>

      <!-- Downward links -->
      <path d="M 310 220 L 310 236 L 154 236 L 154 252" fill="none" stroke="#17221F" stroke-width="1.5" marker-end="url(#${prefix}-d-ink)" />
      <line x1="440" y1="220" x2="440" y2="252" stroke="#214DCC" stroke-width="1.75" marker-end="url(#${prefix}-d-blue)" />
      <path d="M 570 220 L 570 236 L 726 236 L 726 252" fill="none" stroke="#17221F" stroke-width="1.5" marker-end="url(#${prefix}-d-ink)" />

      <!-- Bottom Left: Smart Lights -->
      <g class="svg-interactive-node" data-stage-node="lights">
        <rect data-stage-box x="22" y="256" width="264" height="60" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.35" />
        <text data-stage-kicker x="36" y="275" font-family="${M}" font-size="9.2" fill="#525D59">${isZh ? '外设 · 0xFFA0 + VARIA 兼容' : 'PERIPHERAL · 0xFFA0 + VARIA COMPAT'}</text>
        <text x="36" y="295" font-family="${S}" font-size="13.2" font-weight="600" fill="#17221F">${isZh ? '智能前灯 / 刹车感应后灯' : 'Auto-Dim Headlight / Brake Taillight'}</text>
        <text x="36" y="309" font-family="${M}" font-size="8.8" fill="#525D59">headlight_core · taillight_core</text>
      </g>

      <!-- Bottom Center: Power Meter -->
      <g class="svg-interactive-node" data-stage-node="power">
        <rect data-stage-box x="308" y="256" width="264" height="60" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.35" />
        <text data-stage-kicker x="322" y="275" font-family="${M}" font-size="9.2" fill="#525D59">${isZh ? '外设 · 标准 BLE CPS 0x1818' : 'PERIPHERAL · STANDARD CPS 0x1818'}</text>
        <text x="322" y="295" font-family="${S}" font-size="13.2" font-weight="600" fill="#17221F">${isZh ? '单边应变片功率计' : 'Single-Sided Strain-Gauge Power Meter'}</text>
        <text x="322" y="309" font-family="${M}" font-size="8.8" fill="#525D59">power_core · 0x2A63 · temp comp + auto-zero</text>
      </g>

      <!-- Bottom Right: Open Ecosystem Compatibility -->
      <rect x="594" y="256" width="264" height="60" rx="4" fill="#EFEFE8" stroke="#525D59" stroke-width="1.2" stroke-dasharray="4 3" />
      <text x="608" y="275" font-family="${M}" font-size="9.2" fill="#525D59">${isZh ? '开放生态互操作' : 'OPEN ECOSYSTEM INTEROP'}</text>
      <text x="608" y="295" font-family="${S}" font-size="13" font-weight="600" fill="#17221F">${isZh ? '兼容第三方码表 / 手表' : 'Garmin / Watch Compatible'}</text>
      <text x="608" y="309" font-family="${M}" font-size="8.8" fill="#525D59">Standard 0x1818 + optional Varia service</text>

      <text x="22" y="334" font-family="${M}" font-size="9.5" fill="#525D59">${isZh ? '已验证纯 C11 宿主单测核心与 iOS MVP 源码 · 实板点亮、三色墨水屏驱动与户外路测待验证' : 'Host-tested C11 cores &amp; iOS MVP verified · physical board bring-up, BWR e-ink LUT &amp; road calibration pending'}</text>
    </svg>

    <svg class="diagram-svg--mobile" viewBox="0 0 400 398" width="400" height="398" role="img" aria-label="${isZh ? '折叠车双角色 BLE 拓扑' : 'Folding-Bike BLE Topology'}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="${prefix}-m-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#214DCC" />
        </marker>
      </defs>
      <rect x="0.5" y="0.5" width="399" height="397" rx="4" fill="#F7F7F2" stroke="#CFD5D1" />
      <line x1="16" y1="36" x2="384" y2="36" stroke="#CFD5D1" />
      <text x="16" y="23" font-family="${M}" font-size="10" fill="#525D59">${isZh ? '图 03 · 双角色 BLE 拓扑架构' : 'FIG. 03 · DUAL-ROLE BLE TOPOLOGY'}</text>

      <g class="svg-interactive-node" data-stage-node="ios">
        <rect data-stage-box x="16" y="48" width="368" height="62" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.35" />
        <text data-stage-kicker x="28" y="67" font-family="${M}" font-size="9.2" fill="#525D59">iOS SWIFTUI MVP</text>
        <text x="28" y="87" font-family="${S}" font-size="13.2" font-weight="600" fill="#17221F">${isZh ? 'Apple HealthKit 无损写入' : 'Lossless Apple HealthKit Sync'}</text>
        <text x="28" y="102" font-family="${M}" font-size="8.8" fill="#525D59">HKWorkout · Power / Cadence / Route</text>
      </g>

      <line x1="200" y1="110" x2="200" y2="128" stroke="#214DCC" stroke-width="1.6" marker-end="url(#${prefix}-m-blue)" />

      <g class="svg-interactive-node" data-stage-node="hub">
        <rect data-stage-box x="16" y="132" width="368" height="68" rx="4" fill="#E8EEFA" stroke="#214DCC" stroke-width="1.75" />
        <text data-stage-kicker x="28" y="151" font-family="${M}" font-size="9.2" fill="#214DCC" font-weight="600">${isZh ? 'BLE 双角色中枢' : 'DUAL-ROLE BLE HUB'}</text>
        <text x="28" y="171" font-family="${S}" font-size="13.5" font-weight="600" fill="#17221F">${isZh ? 'ESP32-S3 码表（C11 单测核心）' : 'ESP32-S3 Bike Computer (C11 Core)'}</text>
        <text x="28" y="189" font-family="${M}" font-size="8.8" fill="#525D59">computer_core + bike_proto · GPX / Flash</text>
      </g>

      <line x1="200" y1="200" x2="200" y2="218" stroke="#214DCC" stroke-width="1.6" marker-end="url(#${prefix}-m-blue)" />

      <g class="svg-interactive-node" data-stage-node="power">
        <rect data-stage-box x="16" y="222" width="368" height="62" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.35" />
        <text data-stage-kicker x="28" y="241" font-family="${M}" font-size="9.2" fill="#525D59">BLE CPS 0x1818</text>
        <text x="28" y="261" font-family="${S}" font-size="13.2" font-weight="600" fill="#17221F">${isZh ? '单边应变片功率计（power_core）' : 'Strain-Gauge Power Meter (power_core)'}</text>
        <text x="28" y="276" font-family="${M}" font-size="8.8" fill="#525D59">0x2A63 · Calibration + Auto-zero</text>
      </g>

      <g class="svg-interactive-node" data-stage-node="lights">
        <rect data-stage-box x="16" y="296" width="368" height="62" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.35" />
        <text data-stage-kicker x="28" y="315" font-family="${M}" font-size="9.2" fill="#525D59">0xFFA0 + VARIA COMPAT</text>
        <text x="28" y="335" font-family="${S}" font-size="13.2" font-weight="600" fill="#17221F">${isZh ? '智能前灯 / IMU 刹车后灯' : 'Auto-Dim Headlight / Brake Taillight'}</text>
        <text x="28" y="350" font-family="${M}" font-size="8.8" fill="#525D59">headlight_core · taillight_core</text>
      </g>

      <text x="16" y="383" font-family="${M}" font-size="8.5" fill="#525D59">${isZh ? 'C11 宿主单测与 iOS MVP 已完成 · 实板联调待验证' : 'C11 host tests &amp; iOS MVP verified · board bring-up pending'}</text>
    </svg>

    <div class="diagram-detail-card" role="tabpanel" aria-live="polite" data-stage-detail>
      <span class="diagram-detail-card__kicker" data-stage-detail-kicker>${def.kicker}</span>
      <h3 class="diagram-detail-card__title" data-stage-detail-title>${def.title}</h3>
      <p class="diagram-detail-card__body" data-stage-detail-body>${def.body}</p>
      <p class="diagram-detail-card__meta" data-stage-detail-meta>${def.meta}</p>
    </div>
  </div>
  <figcaption class="diagram-caption">${isZh ? '<strong>图 03</strong> — 折叠车电子装备双角色 BLE 拓扑架构与 C11 硬件无关核心。点击任一节点查看协议职责与验证边界。' : '<strong>Fig. 03</strong> — Folding-bike dual-role BLE topology and hardware-independent C11 cores. Click any node to inspect GATT services and verification limits.'}</figcaption>
</figure>
`;
}

const DIAGRAMS = {
  collar: buildCollarDiagram(false),
  'collar:zh': buildCollarDiagram(true),
  lamp: buildLampDiagram(false),
  'lamp:zh': buildLampDiagram(true),
  pointcloud: buildPointCloudDiagram(false),
  'pointcloud:zh': buildPointCloudDiagram(true),
  bike: buildBikeDiagram(false),
  'bike:zh': buildBikeDiagram(true),
};

const PLACEHOLDER_RX = /^<!--\s*work-tradeoff-diagram:(collar|lamp|pointcloud|bike)(?::(zh))?\s*-->$/;

export function remarkWorkDiagrams() {
  return (tree) => {
    if (!tree || !Array.isArray(tree.children)) return;
    for (const node of tree.children) {
      if (node.type === 'html' && typeof node.value === 'string') {
        const match = node.value.trim().match(PLACEHOLDER_RX);
        if (match) {
          const key = match[2] ? `${match[1]}:${match[2]}` : match[1];
          if (DIAGRAMS[key]) {
            node.value = DIAGRAMS[key];
          }
        }
      }
    }
  };
}
