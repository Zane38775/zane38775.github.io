/**
 * Build-time remark plugin that replaces HTML placeholder comments
 *   <!-- work-tradeoff-diagram:collar|lamp|pointcloud -->
 *   <!-- work-tradeoff-diagram:collar:zh|lamp:zh|pointcloud:zh -->
 * inside work Markdown articles with Fig. 03 inline SVG engineering diagrams.
 * Zero client-side JS, 100% static HTML output.
 */

const ZH_SANS = "'Inter', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Noto Sans SC', sans-serif";
const ZH_MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, 'PingFang SC', 'Microsoft YaHei', monospace";

const DIAGRAMS = {
  collar: `
<figure class="article-figure">
  <div class="diagram-frame diagram-frame--wide">
    <svg class="diagram-svg--desktop" viewBox="0 0 880 358" width="880" height="358" role="img" aria-labelledby="wtd-collar-t wtd-collar-d" xmlns="http://www.w3.org/2000/svg">
      <title id="wtd-collar-t">Raw Threshold Spikes vs. Windowed Edge Summarization and Owner Confirmation</title>
      <desc id="wtd-collar-d">Two-track engineering comparison. Top track: raw threshold spikes produce high false alarms from everyday motion. Bottom track: windowed edge summarization plus owner confirmation produces low-fatigue alerts. Conceptual architecture diagram, not recorded collar telemetry.</desc>
      <defs>
        <marker id="wtd-c-d-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#58615E" />
        </marker>
        <marker id="wtd-c-d-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#214DCC" />
        </marker>
      </defs>

      <rect x="0.5" y="0.5" width="879" height="357" rx="4" fill="#F7F7F2" stroke="#CFD5D1" />
      <line x1="22" y1="40" x2="858" y2="40" stroke="#CFD5D1" />
      <text x="22" y="26" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="11" fill="#58615E" letter-spacing="0.05em">FIG. 03 · ALERT-FATIGUE TRADE-OFF · RAW THRESHOLDS VS. WINDOWED CONFIRMATION</text>
      <text x="858" y="26" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="10" fill="#58615E">CONCEPTUAL</text>

      <!-- TRACK A: Raw Threshold Spikes -->
      <text x="22" y="66" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="10.2" font-weight="600" fill="#58615E">OPTION A — RAW THRESHOLD SPIKES (HIGH FALSE ALARMS)</text>

      <rect x="22" y="78" width="444" height="98" rx="4" fill="#EFEFE8" stroke="#AEB7B2" stroke-width="1.2" />
      <text x="34" y="95" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9" fill="#58615E">CONCEPTUAL MOTION SKETCH · FIXED THRESHOLD</text>
      <line x1="34" y1="115" x2="452" y2="115" stroke="#58615E" stroke-width="1.15" stroke-dasharray="4 3" />
      <text x="450" y="110" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="8.5" fill="#58615E">threshold</text>
      <line x1="34" y1="154" x2="452" y2="154" stroke="#CFD5D1" stroke-width="1" />
      <path d="M 36 150 L 72 149 L 82 104 L 91 151 L 146 148 L 158 101 L 167 151 L 238 147 L 249 108 L 258 150 L 328 146 L 340 99 L 351 103 L 364 102 L 376 150 L 446 149" fill="none" stroke="#17221F" stroke-width="1.5" stroke-linejoin="round" />
      <circle cx="82" cy="104" r="3.5" fill="#58615E" />
      <circle cx="158" cy="101" r="3.5" fill="#58615E" />
      <circle cx="249" cy="108" r="3.5" fill="#58615E" />
      <circle cx="352" cy="101" r="3.5" fill="#58615E" />
      <text x="82" y="168" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="8.5" fill="#58615E">scratch</text>
      <text x="158" y="168" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="8.5" fill="#58615E">play</text>
      <text x="249" y="168" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="8.5" fill="#58615E">collar slip</text>
      <text x="352" y="168" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="8.5" fill="#17221F">sustained</text>

      <line x1="466" y1="124" x2="500" y2="124" stroke="#58615E" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#wtd-c-d-muted)" />

      <rect x="508" y="88" width="144" height="72" rx="4" fill="#EFEFE8" stroke="#AEB7B2" stroke-width="1.2" stroke-dasharray="4 3" />
      <text x="520" y="108" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9.5" fill="#58615E">DIRECT PUSH</text>
      <text x="520" y="129" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="13" font-weight="600" fill="#17221F">4 Immediate Pings</text>
      <text x="520" y="147" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="11" fill="#58615E">3 noise, 1 sustained</text>

      <line x1="652" y1="124" x2="684" y2="124" stroke="#58615E" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#wtd-c-d-muted)" />

      <rect x="692" y="88" width="166" height="72" rx="4" fill="#EFEFE8" stroke="#58615E" stroke-width="1.3" />
      <text x="704" y="108" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9.5" fill="#58615E">OUTCOME</text>
      <text x="704" y="129" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="13.5" font-weight="600" fill="#58615E">High False Alarms</text>
      <text x="704" y="147" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="11" fill="#58615E">Owner mutes alerts</text>

      <line x1="22" y1="190" x2="858" y2="190" stroke="#CFD5D1" stroke-dasharray="3 3" />

      <text x="22" y="216" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="10.2" font-weight="600" fill="#214DCC">CHOSEN PATH — WINDOWED EDGE SUMMARIZATION + OWNER CONFIRMATION (LOW-FATIGUE ALERTS)</text>

      <rect x="22" y="228" width="268" height="92" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.4" />
      <text x="34" y="245" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9" fill="#58615E">JSON TIME WINDOWS [W1 | W2 | W3]</text>
      <rect x="34" y="254" width="76" height="54" rx="2" fill="#F7F7F2" stroke="#CFD5D1" stroke-dasharray="3 2" />
      <rect x="118" y="254" width="76" height="54" rx="2" fill="#F7F7F2" stroke="#CFD5D1" stroke-dasharray="3 2" />
      <rect x="202" y="254" width="76" height="54" rx="2" fill="#E8EEFA" stroke="#214DCC" stroke-width="1.3" />
      <path d="M 40 294 L 58 294 L 64 266 L 71 294 L 104 294" fill="none" stroke="#58615E" stroke-width="1.3" />
      <path d="M 124 294 L 144 294 L 151 268 L 158 294 L 188 294" fill="none" stroke="#58615E" stroke-width="1.3" />
      <path d="M 208 294 L 220 292 L 228 266 L 238 268 L 249 265 L 258 269 L 270 292" fill="none" stroke="#214DCC" stroke-width="1.6" />
      <text x="72" y="304" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="8.2" fill="#58615E">ignore</text>
      <text x="156" y="304" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="8.2" fill="#58615E">ignore</text>
      <text x="240" y="304" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="8.2" fill="#214DCC" font-weight="600">flag W3</text>

      <line x1="290" y1="274" x2="318" y2="274" stroke="#214DCC" stroke-width="1.7" marker-end="url(#wtd-c-d-blue)" />

      <rect x="326" y="234" width="164" height="80" rx="4" fill="#E8EEFA" stroke="#214DCC" stroke-width="1.65" />
      <text x="338" y="253" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9.2" fill="#214DCC" font-weight="600">EDGE SUMMARIZER</text>
      <text x="338" y="274" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="13" font-weight="600" fill="#17221F">Trend &amp; Duration</text>
      <text x="338" y="292" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="11" fill="#58615E">Drops transient spikes</text>

      <line x1="490" y1="274" x2="518" y2="274" stroke="#214DCC" stroke-width="1.7" marker-end="url(#wtd-c-d-blue)" />

      <rect x="526" y="234" width="152" height="80" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.45" />
      <text x="538" y="253" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9.2" fill="#58615E">HUMAN-IN-LOOP</text>
      <text x="538" y="274" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="13" font-weight="600" fill="#17221F">Owner Check</text>
      <text x="538" y="292" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="11" fill="#58615E">Confirms real event</text>

      <line x1="678" y1="274" x2="704" y2="274" stroke="#214DCC" stroke-width="1.7" marker-end="url(#wtd-c-d-blue)" />

      <rect x="712" y="234" width="146" height="80" rx="4" fill="#E8EEFA" stroke="#214DCC" stroke-width="1.65" />
      <circle cx="845" cy="249" r="3.5" fill="#214DCC" />
      <text x="724" y="253" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9.2" fill="#214DCC" font-weight="600">OUTCOME</text>
      <text x="724" y="274" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="13" font-weight="600" fill="#17221F">Low-Fatigue</text>
      <text x="724" y="292" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="13" font-weight="600" fill="#17221F">Alerts</text>

      <text x="22" y="343" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="10" font-weight="600" fill="#17221F">Conceptual architecture diagram — not recorded collar telemetry</text>
    </svg>

    <svg class="diagram-svg--mobile" viewBox="0 0 400 486" width="400" height="486" role="img" aria-labelledby="wtd-collar-mt wtd-collar-md" xmlns="http://www.w3.org/2000/svg">
      <title id="wtd-collar-mt">Raw Threshold Spikes vs. Windowed Edge Summarization</title>
      <desc id="wtd-collar-md">Mobile comparison between raw threshold spikes causing high false alarms and windowed edge summarization with owner confirmation for low-fatigue alerts. Conceptual architecture diagram, not recorded collar telemetry.</desc>
      <defs>
        <marker id="wtd-c-m-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#58615E" />
        </marker>
        <marker id="wtd-c-m-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#214DCC" />
        </marker>
      </defs>
      <rect x="0.5" y="0.5" width="399" height="485" rx="4" fill="#F7F7F2" stroke="#CFD5D1" />
      <line x1="16" y1="36" x2="384" y2="36" stroke="#CFD5D1" />
      <text x="16" y="23" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="10" fill="#58615E">FIG. 03 · RAW SPIKES VS. WINDOWED FILTER</text>

      <text x="16" y="58" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9.5" font-weight="600" fill="#58615E">OPTION A — RAW THRESHOLD SPIKES</text>
      <rect x="16" y="68" width="368" height="72" rx="4" fill="#EFEFE8" stroke="#AEB7B2" stroke-width="1.2" />
      <line x1="28" y1="96" x2="372" y2="96" stroke="#58615E" stroke-dasharray="4 3" />
      <path d="M 28 124 L 68 123 L 78 84 L 87 124 L 146 123 L 158 82 L 168 124 L 236 123 L 246 86 L 256 124 L 308 122 L 318 82 L 336 84 L 346 124 L 372 123" fill="none" stroke="#17221F" stroke-width="1.4" />
      <circle cx="78" cy="84" r="3" fill="#58615E" /><circle cx="158" cy="82" r="3" fill="#58615E" /><circle cx="246" cy="86" r="3" fill="#58615E" /><circle cx="326" cy="83" r="3" fill="#58615E" />
      <text x="28" y="135" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="8.5" fill="#58615E">every spike fires → high false alarms &amp; muted alerts</text>

      <line x1="16" y1="160" x2="384" y2="160" stroke="#CFD5D1" stroke-dasharray="3 3" />

      <text x="16" y="182" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9.5" font-weight="600" fill="#214DCC">CHOSEN — WINDOWED EDGE + OWNER CHECK</text>

      <rect x="16" y="194" width="368" height="62" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.35" />
      <text x="28" y="213" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9.2" fill="#58615E">01 · WINDOWED JSON STREAM</text>
      <text x="28" y="233" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="13" font-weight="600" fill="#17221F">Group motion into fixed time windows</text>
      <text x="28" y="249" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="11" fill="#58615E">Transient spikes separated from sustained shifts</text>

      <line x1="200" y1="256" x2="200" y2="276" stroke="#214DCC" stroke-width="1.6" marker-end="url(#wtd-c-m-blue)" />

      <rect x="16" y="282" width="368" height="62" rx="4" fill="#E8EEFA" stroke="#214DCC" stroke-width="1.6" />
      <text x="28" y="301" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9.2" fill="#214DCC" font-weight="600">02 · EDGE SUMMARIZATION</text>
      <text x="28" y="321" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="13" font-weight="600" fill="#17221F">Score trend &amp; suppress noise windows</text>
      <text x="28" y="337" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="11" fill="#58615E">Only sustained anomalies advance</text>

      <line x1="200" y1="344" x2="200" y2="364" stroke="#214DCC" stroke-width="1.6" marker-end="url(#wtd-c-m-blue)" />

      <rect x="16" y="370" width="368" height="64" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.4" />
      <text x="28" y="389" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9.2" fill="#214DCC" font-weight="600">03 · OWNER CONFIRMATION</text>
      <text x="28" y="409" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="13" font-weight="600" fill="#17221F">Low-fatigue, actionable alerts</text>
      <text x="28" y="425" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="11" fill="#58615E">Owner confirms events to guide future labels</text>

      <text x="16" y="468" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="8.8" font-weight="600" fill="#17221F">Conceptual architecture diagram — not recorded collar telemetry</text>
    </svg>
  </div>
  <figcaption class="diagram-caption"><strong>Fig. 03</strong> — Raw threshold spikes vs. windowed edge summarization and owner confirmation. Conceptual architecture diagram — not recorded collar telemetry.</figcaption>
</figure>
`,

  'collar:zh': `
<figure class="article-figure">
  <div class="diagram-frame diagram-frame--wide">
    <svg class="diagram-svg--desktop" viewBox="0 0 880 358" width="880" height="358" role="img" aria-labelledby="wtd-collar-zh-t wtd-collar-zh-d" xmlns="http://www.w3.org/2000/svg">
      <title id="wtd-collar-zh-t">原始阈值尖峰触发与时间窗边缘归纳加主人确认对比</title>
      <desc id="wtd-collar-zh-d">双轨工程权衡对比：上轨为原始阈值直接推送导致高频误报；下轨为 JSON 时间窗边缘归纳加主人确认机制，显著抑制误报疲劳。概念架构示意，非实采项圈遥测波形。</desc>
      <defs>
        <marker id="wtd-cz-d-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#58615E" />
        </marker>
        <marker id="wtd-cz-d-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#214DCC" />
        </marker>
      </defs>

      <rect x="0.5" y="0.5" width="879" height="357" rx="4" fill="#F7F7F2" stroke="#CFD5D1" />
      <line x1="22" y1="40" x2="858" y2="40" stroke="#CFD5D1" />
      <text x="22" y="26" font-family="${ZH_MONO}" font-size="11" fill="#58615E" letter-spacing="0.04em">图 03 · 误报疲劳权衡 · 原始阈值直推 VS. 时间窗边缘确认</text>
      <text x="858" y="26" text-anchor="end" font-family="${ZH_MONO}" font-size="10" fill="#58615E">概念架构</text>

      <text x="22" y="66" font-family="${ZH_MONO}" font-size="10.2" font-weight="600" fill="#58615E">方案 A — 原始阈值尖峰直推（高误报率）</text>

      <rect x="22" y="78" width="444" height="98" rx="4" fill="#EFEFE8" stroke="#AEB7B2" stroke-width="1.2" />
      <text x="34" y="95" font-family="${ZH_MONO}" font-size="9" fill="#58615E">概念运动示意 · 固定单一阈值</text>
      <line x1="34" y1="115" x2="452" y2="115" stroke="#58615E" stroke-width="1.15" stroke-dasharray="4 3" />
      <text x="450" y="110" text-anchor="end" font-family="${ZH_MONO}" font-size="8.5" fill="#58615E">阈值线</text>
      <line x1="34" y1="154" x2="452" y2="154" stroke="#CFD5D1" stroke-width="1" />
      <path d="M 36 150 L 72 149 L 82 104 L 91 151 L 146 148 L 158 101 L 167 151 L 238 147 L 249 108 L 258 150 L 328 146 L 340 99 L 351 103 L 364 102 L 376 150 L 446 149" fill="none" stroke="#17221F" stroke-width="1.5" stroke-linejoin="round" />
      <circle cx="82" cy="104" r="3.5" fill="#58615E" />
      <circle cx="158" cy="101" r="3.5" fill="#58615E" />
      <circle cx="249" cy="108" r="3.5" fill="#58615E" />
      <circle cx="352" cy="101" r="3.5" fill="#58615E" />
      <text x="82" y="168" text-anchor="middle" font-family="${ZH_MONO}" font-size="8.5" fill="#58615E">挠痒</text>
      <text x="158" y="168" text-anchor="middle" font-family="${ZH_MONO}" font-size="8.5" fill="#58615E">玩耍</text>
      <text x="249" y="168" text-anchor="middle" font-family="${ZH_MONO}" font-size="8.5" fill="#58615E">项圈滑移</text>
      <text x="352" y="168" text-anchor="middle" font-family="${ZH_MONO}" font-size="8.5" fill="#17221F">持续异常</text>

      <line x1="466" y1="124" x2="500" y2="124" stroke="#58615E" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#wtd-cz-d-muted)" />

      <rect x="508" y="88" width="144" height="72" rx="4" fill="#EFEFE8" stroke="#AEB7B2" stroke-width="1.2" stroke-dasharray="4 3" />
      <text x="520" y="108" font-family="${ZH_MONO}" font-size="9.5" fill="#58615E">直接推送</text>
      <text x="520" y="129" font-family="${ZH_SANS}" font-size="13" font-weight="600" fill="#17221F">立即触发 4 次</text>
      <text x="520" y="147" font-family="${ZH_SANS}" font-size="11" fill="#58615E">3 次噪声、1 次真实</text>

      <line x1="652" y1="124" x2="684" y2="124" stroke="#58615E" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#wtd-cz-d-muted)" />

      <rect x="692" y="88" width="166" height="72" rx="4" fill="#EFEFE8" stroke="#58615E" stroke-width="1.3" />
      <text x="704" y="108" font-family="${ZH_MONO}" font-size="9.5" fill="#58615E">结果</text>
      <text x="704" y="129" font-family="${ZH_SANS}" font-size="13.5" font-weight="600" fill="#58615E">高频误报干扰</text>
      <text x="704" y="147" font-family="${ZH_SANS}" font-size="11" fill="#58615E">主人很快关闭通知</text>

      <line x1="22" y1="190" x2="858" y2="190" stroke="#CFD5D1" stroke-dasharray="3 3" />

      <text x="22" y="216" font-family="${ZH_MONO}" font-size="10.2" font-weight="600" fill="#214DCC">采用路径 — 时间窗边缘归纳 + 主人确认（低疲劳提醒）</text>

      <rect x="22" y="228" width="268" height="92" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.4" />
      <text x="34" y="245" font-family="${ZH_MONO}" font-size="9" fill="#58615E">JSON 时间窗切片 [W1 | W2 | W3]</text>
      <rect x="34" y="254" width="76" height="54" rx="2" fill="#F7F7F2" stroke="#CFD5D1" stroke-dasharray="3 2" />
      <rect x="118" y="254" width="76" height="54" rx="2" fill="#F7F7F2" stroke="#CFD5D1" stroke-dasharray="3 2" />
      <rect x="202" y="254" width="76" height="54" rx="2" fill="#E8EEFA" stroke="#214DCC" stroke-width="1.3" />
      <path d="M 40 294 L 58 294 L 64 266 L 71 294 L 104 294" fill="none" stroke="#58615E" stroke-width="1.3" />
      <path d="M 124 294 L 144 294 L 151 268 L 158 294 L 188 294" fill="none" stroke="#58615E" stroke-width="1.3" />
      <path d="M 208 294 L 220 292 L 228 266 L 238 268 L 249 265 L 258 269 L 270 292" fill="none" stroke="#214DCC" stroke-width="1.6" />
      <text x="72" y="304" text-anchor="middle" font-family="${ZH_MONO}" font-size="8.2" fill="#58615E">忽略</text>
      <text x="156" y="304" text-anchor="middle" font-family="${ZH_MONO}" font-size="8.2" fill="#58615E">忽略</text>
      <text x="240" y="304" text-anchor="middle" font-family="${ZH_MONO}" font-size="8.2" fill="#214DCC" font-weight="600">标记 W3</text>

      <line x1="290" y1="274" x2="318" y2="274" stroke="#214DCC" stroke-width="1.7" marker-end="url(#wtd-cz-d-blue)" />

      <rect x="326" y="234" width="164" height="80" rx="4" fill="#E8EEFA" stroke="#214DCC" stroke-width="1.65" />
      <text x="338" y="253" font-family="${ZH_MONO}" font-size="9.2" fill="#214DCC" font-weight="600">边缘归纳器</text>
      <text x="338" y="274" font-family="${ZH_SANS}" font-size="13" font-weight="600" fill="#17221F">趋势与持续时长</text>
      <text x="338" y="292" font-family="${ZH_SANS}" font-size="11" fill="#58615E">滤除瞬时尖峰噪声</text>

      <line x1="490" y1="274" x2="518" y2="274" stroke="#214DCC" stroke-width="1.7" marker-end="url(#wtd-cz-d-blue)" />

      <rect x="526" y="234" width="152" height="80" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.45" />
      <text x="538" y="253" font-family="${ZH_MONO}" font-size="9.2" fill="#58615E">人在回路</text>
      <text x="538" y="274" font-family="${ZH_SANS}" font-size="13" font-weight="600" fill="#17221F">主人复核确认</text>
      <text x="538" y="292" font-family="${ZH_SANS}" font-size="11" fill="#58615E">核实真实行为事件</text>

      <line x1="678" y1="274" x2="704" y2="274" stroke="#214DCC" stroke-width="1.7" marker-end="url(#wtd-cz-d-blue)" />

      <rect x="712" y="234" width="146" height="80" rx="4" fill="#E8EEFA" stroke="#214DCC" stroke-width="1.65" />
      <circle cx="845" cy="249" r="3.5" fill="#214DCC" />
      <text x="724" y="253" font-family="${ZH_MONO}" font-size="9.2" fill="#214DCC" font-weight="600">结果</text>
      <text x="724" y="274" font-family="${ZH_SANS}" font-size="13" font-weight="600" fill="#17221F">低疲劳</text>
      <text x="724" y="292" font-family="${ZH_SANS}" font-size="13" font-weight="600" fill="#17221F">有效提醒</text>

      <text x="22" y="343" font-family="${ZH_MONO}" font-size="10" font-weight="600" fill="#17221F">概念架构示意 — 非实采项圈传感器遥测波形</text>
    </svg>

    <svg class="diagram-svg--mobile" viewBox="0 0 400 486" width="400" height="486" role="img" aria-labelledby="wtd-collar-zh-mt wtd-collar-zh-md" xmlns="http://www.w3.org/2000/svg">
      <title id="wtd-collar-zh-mt">原始阈值尖峰与时间窗边缘归纳对比</title>
      <desc id="wtd-collar-zh-md">移动端展示原始阈值直接推送与时间窗边缘归纳加主人确认的对比。概念架构示意，非实采项圈遥测。</desc>
      <defs>
        <marker id="wtd-cz-m-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#214DCC" />
        </marker>
      </defs>
      <rect x="0.5" y="0.5" width="399" height="485" rx="4" fill="#F7F7F2" stroke="#CFD5D1" />
      <line x1="16" y1="36" x2="384" y2="36" stroke="#CFD5D1" />
      <text x="16" y="23" font-family="${ZH_MONO}" font-size="10" fill="#58615E">图 03 · 原始尖峰 VS. 时间窗过滤</text>

      <text x="16" y="58" font-family="${ZH_MONO}" font-size="9.5" font-weight="600" fill="#58615E">方案 A — 原始阈值尖峰直推</text>
      <rect x="16" y="68" width="368" height="72" rx="4" fill="#EFEFE8" stroke="#AEB7B2" stroke-width="1.2" />
      <line x1="28" y1="96" x2="372" y2="96" stroke="#58615E" stroke-dasharray="4 3" />
      <path d="M 28 124 L 68 123 L 78 84 L 87 124 L 146 123 L 158 82 L 168 124 L 236 123 L 246 86 L 256 124 L 308 122 L 318 82 L 336 84 L 346 124 L 372 123" fill="none" stroke="#17221F" stroke-width="1.4" />
      <circle cx="78" cy="84" r="3" fill="#58615E" /><circle cx="158" cy="82" r="3" fill="#58615E" /><circle cx="246" cy="86" r="3" fill="#58615E" /><circle cx="326" cy="83" r="3" fill="#58615E" />
      <text x="28" y="135" font-family="${ZH_MONO}" font-size="8.5" fill="#58615E">每个瞬时尖峰都会触发 → 高误报且易被静音</text>

      <line x1="16" y1="160" x2="384" y2="160" stroke="#CFD5D1" stroke-dasharray="3 3" />

      <text x="16" y="182" font-family="${ZH_MONO}" font-size="9.5" font-weight="600" fill="#214DCC">采用路径 — 时间窗边缘归纳 + 主人确认</text>

      <rect x="16" y="194" width="368" height="62" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.35" />
      <text x="28" y="213" font-family="${ZH_MONO}" font-size="9.2" fill="#58615E">01 · JSON 时间窗数据流</text>
      <text x="28" y="233" font-family="${ZH_SANS}" font-size="13" font-weight="600" fill="#17221F">将连续运动按固定时间窗分组</text>
      <text x="28" y="249" font-family="${ZH_SANS}" font-size="11" fill="#58615E">把瞬时抖动与持续行为变化分离开来</text>

      <line x1="200" y1="256" x2="200" y2="276" stroke="#214DCC" stroke-width="1.6" marker-end="url(#wtd-cz-m-blue)" />

      <rect x="16" y="282" width="368" height="62" rx="4" fill="#E8EEFA" stroke="#214DCC" stroke-width="1.6" />
      <text x="28" y="301" font-family="${ZH_MONO}" font-size="9.2" fill="#214DCC" font-weight="600">02 · 边缘趋势归纳</text>
      <text x="28" y="321" font-family="${ZH_SANS}" font-size="13" font-weight="600" fill="#17221F">评估持续趋势并抑制噪声窗口</text>
      <text x="28" y="337" font-family="${ZH_SANS}" font-size="11" fill="#58615E">仅将持续异常推送至下一层</text>

      <line x1="200" y1="344" x2="200" y2="364" stroke="#214DCC" stroke-width="1.6" marker-end="url(#wtd-cz-m-blue)" />

      <rect x="16" y="370" width="368" height="64" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.4" />
      <text x="28" y="389" font-family="${ZH_MONO}" font-size="9.2" fill="#214DCC" font-weight="600">03 · 主人复核确认</text>
      <text x="28" y="409" font-family="${ZH_SANS}" font-size="13" font-weight="600" fill="#17221F">低疲劳、可行动的异常提醒</text>
      <text x="28" y="425" font-family="${ZH_SANS}" font-size="11" fill="#58615E">主人反馈同步沉淀为后续标注依据</text>

      <text x="16" y="468" font-family="${ZH_MONO}" font-size="8.8" font-weight="600" fill="#17221F">概念架构示意 — 非实采项圈遥测波形</text>
    </svg>
  </div>
  <figcaption class="diagram-caption"><strong>图 03</strong> — 原始阈值尖峰直推与时间窗边缘归纳加主人确认对比。概念架构示意，非实采项圈遥测波形。</figcaption>
</figure>
`,

  lamp: `
<figure class="article-figure">
  <div class="diagram-frame diagram-frame--wide">
    <svg class="diagram-svg--desktop" viewBox="0 0 880 356" width="880" height="356" role="img" aria-labelledby="wtd-lamp-t wtd-lamp-d" xmlns="http://www.w3.org/2000/svg">
      <title id="wtd-lamp-t">Single-Joint Brushless Direct-Drive Mechanics and Back-Drive Diagram</title>
      <desc id="wtd-lamp-d">Mechanics diagram of a single gearless brushless direct-drive joint showing pivot, joint angle theta, center-of-mass lever arm L, gravity force mg, gravitational torque tau_g, feedforward compensation torque tau_comp, and bidirectional manual back-drive path. Single-joint bench model; load and thermal limits pending bench test.</desc>
      <defs>
        <marker id="wtd-l-d-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#214DCC" />
        </marker>
        <marker id="wtd-l-d-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#17221F" />
        </marker>
        <marker id="wtd-l-d-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#58615E" />
        </marker>
      </defs>

      <rect x="0.5" y="0.5" width="879" height="355" rx="4" fill="#F7F7F2" stroke="#CFD5D1" />
      <line x1="22" y1="40" x2="858" y2="40" stroke="#CFD5D1" />
      <text x="22" y="26" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="11" fill="#58615E" letter-spacing="0.05em">FIG. 03 · SINGLE-JOINT DIRECT-DRIVE MECHANICS &amp; BACK-DRIVE PATH</text>
      <text x="858" y="26" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="10" fill="#58615E">1-DOF FREE-BODY MODEL</text>

      <rect x="22" y="56" width="538" height="260" rx="4" fill="#FFFFFF" stroke="#CFD5D1" />
      <line x1="146" y1="224" x2="416" y2="224" stroke="#CFD5D1" stroke-width="1.15" stroke-dasharray="4 3" />
      <line x1="146" y1="88" x2="146" y2="224" stroke="#EFEFE8" stroke-width="1" />
      <text x="422" y="228" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9.5" fill="#58615E">0° datum</text>

      <line x1="146" y1="224" x2="146" y2="282" stroke="#17221F" stroke-width="3" />
      <line x1="100" y1="282" x2="192" y2="282" stroke="#17221F" stroke-width="1.8" />
      <g stroke="#AEB7B2" stroke-width="1.1">
        <line x1="108" y1="282" x2="98" y2="294" />
        <line x1="124" y1="282" x2="114" y2="294" />
        <line x1="140" y1="282" x2="130" y2="294" />
        <line x1="156" y1="282" x2="146" y2="294" />
        <line x1="172" y1="282" x2="162" y2="294" />
        <line x1="188" y1="282" x2="178" y2="294" />
      </g>
      <text x="146" y="307" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9.2" fill="#58615E">RIGID BENCH MOUNT</text>

      <line x1="146" y1="224" x2="424" y2="102" stroke="#17221F" stroke-width="4" stroke-linecap="round" />

      <line x1="136" y1="201" x2="336" y2="113" stroke="#58615E" stroke-width="1" stroke-dasharray="3 2" />
      <line x1="132" y1="194" x2="142" y2="215" stroke="#58615E" stroke-width="1" />
      <line x1="332" y1="106" x2="342" y2="127" stroke="#58615E" stroke-width="1" />
      <rect x="218" y="143" width="28" height="18" rx="2" fill="#FFFFFF" />
      <text x="232" y="156" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="11" font-weight="600" fill="#17221F">L</text>

      <path d="M 228 224 A 82 82 0 0 0 220 191" fill="none" stroke="#17221F" stroke-width="1.3" />
      <line x1="226" y1="207" x2="233" y2="205" stroke="#58615E" stroke-width="1" />
      <text x="238" y="213" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="12" font-weight="600" fill="#17221F">θ</text>

      <circle cx="146" cy="224" r="22" fill="#FAFAF6" stroke="#17221F" stroke-width="2" />
      <circle cx="146" cy="224" r="13" fill="none" stroke="#CFD5D1" stroke-width="1.2" stroke-dasharray="3 2" />
      <circle cx="146" cy="224" r="5" fill="#214DCC" />
      <text x="36" y="254" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9.5" fill="#17221F" font-weight="600">PIVOT</text>
      <text x="36" y="267" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="8.8" fill="#58615E">gearless BLDC</text>

      <path d="M 110 218 A 37 37 0 0 1 152 187" fill="none" stroke="#214DCC" stroke-width="2" marker-end="url(#wtd-l-d-blue)" />
      <text x="36" y="152" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="11" font-weight="600" fill="#214DCC">τ_comp</text>
      <text x="36" y="166" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="8.8" fill="#58615E">gravity</text>
      <text x="36" y="178" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="8.8" fill="#58615E">feedforward</text>

      <path d="M 182 232 A 37 37 0 0 1 160 259" fill="none" stroke="#58615E" stroke-width="1.6" stroke-dasharray="3 2" marker-end="url(#wtd-l-d-muted)" />
      <text x="192" y="256" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="10.5" font-weight="600" fill="#58615E">τ_g = m·g·L·cos(θ)</text>

      <circle cx="346" cy="136" r="6.5" fill="#17221F" />
      <circle cx="346" cy="136" r="2.2" fill="#FFFFFF" />
      <text x="310" y="96" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9.5" fill="#17221F" font-weight="600">CoM (m)</text>
      <line x1="336" y1="101" x2="344" y2="128" stroke="#AEB7B2" stroke-width="1" />
      <line x1="346" y1="143" x2="346" y2="207" stroke="#58615E" stroke-width="1.8" stroke-dasharray="4 2.5" marker-end="url(#wtd-l-d-muted)" />
      <text x="356" y="186" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="11" font-weight="600" fill="#58615E">mg</text>

      <circle cx="424" cy="102" r="4.5" fill="#214DCC" />
      <path d="M 446 82 A 46 46 0 0 1 453 134" fill="none" stroke="#214DCC" stroke-width="2" marker-start="url(#wtd-l-d-blue)" marker-end="url(#wtd-l-d-blue)" />
      <text x="464" y="102" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9.8" font-weight="600" fill="#214DCC">HAND PUSH</text>
      <text x="464" y="116" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="8.8" fill="#58615E">back-drivable</text>
      <text x="464" y="128" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="8.8" fill="#58615E">both ways</text>

      <rect x="576" y="56" width="282" height="122" rx="4" fill="#E8EEFA" stroke="#214DCC" stroke-width="1.5" />
      <text x="592" y="78" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="10" font-weight="600" fill="#214DCC">01 · STATIC GRAVITY HOLD</text>
      <text x="592" y="102" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="14" font-weight="600" fill="#17221F">τ_comp ≈ τ_g(θ)</text>
      <text x="592" y="124" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="11.8" fill="#17221F">Encoder angle feeds balancing current</text>
      <text x="592" y="142" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="11.8" fill="#58615E">so the arm floats without gear backlash.</text>
      <text x="592" y="164" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9.2" fill="#214DCC">Cost: continuous stator current &amp; heat</text>

      <rect x="576" y="194" width="282" height="122" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.4" />
      <text x="592" y="216" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="10" font-weight="600" fill="#58615E">02 · MANUAL OVERRIDE</text>
      <text x="592" y="240" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="14" font-weight="600" fill="#17221F">Immediate Back-Drive</text>
      <text x="592" y="262" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="11.8" fill="#17221F">No gearbox lock or manual-mode toggle;</text>
      <text x="592" y="280" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="11.8" fill="#58615E">hand force repositions rotor and settles.</text>
      <text x="592" y="302" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9.2" fill="#58615E">Pending: payload ceiling &amp; power-off stop</text>

      <text x="22" y="340" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="10" font-weight="600" fill="#17221F">Single-joint bench model — load and thermal limits pending bench test</text>
    </svg>

    <svg class="diagram-svg--mobile" viewBox="0 0 400 442" width="400" height="442" role="img" aria-labelledby="wtd-lamp-mt wtd-lamp-md" xmlns="http://www.w3.org/2000/svg">
      <title id="wtd-lamp-mt">Single-Joint Brushless Direct-Drive Mechanics</title>
      <desc id="wtd-lamp-md">Mobile view of single-joint direct-drive free-body diagram with angle theta, lever arm L, gravity mg, compensation torque tau_comp, and back-drivable hand push. Single-joint bench model; load and thermal limits pending bench test.</desc>
      <defs>
        <marker id="wtd-l-m-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#214DCC" />
        </marker>
        <marker id="wtd-l-m-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#58615E" />
        </marker>
      </defs>
      <rect x="0.5" y="0.5" width="399" height="441" rx="4" fill="#F7F7F2" stroke="#CFD5D1" />
      <line x1="16" y1="36" x2="384" y2="36" stroke="#CFD5D1" />
      <text x="16" y="23" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="10" fill="#58615E">FIG. 03 · 1-DOF MECHANICS &amp; BACK-DRIVE</text>

      <rect x="16" y="48" width="368" height="222" rx="4" fill="#FFFFFF" stroke="#CFD5D1" />
      <line x1="94" y1="194" x2="332" y2="194" stroke="#CFD5D1" stroke-dasharray="4 3" />
      <line x1="94" y1="194" x2="94" y2="240" stroke="#17221F" stroke-width="2.5" />
      <line x1="62" y1="240" x2="126" y2="240" stroke="#17221F" stroke-width="1.6" />
      <line x1="94" y1="194" x2="314" y2="96" stroke="#17221F" stroke-width="3.2" stroke-linecap="round" />
      <path d="M 160 194 A 66 66 0 0 0 153 166" fill="none" stroke="#17221F" stroke-width="1.2" />
      <text x="168" y="185" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="11" font-weight="600" fill="#17221F">θ</text>
      <text x="180" y="136" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="11" font-weight="600" fill="#17221F">L</text>

      <circle cx="94" cy="194" r="17" fill="#FAFAF6" stroke="#17221F" stroke-width="1.8" />
      <circle cx="94" cy="194" r="4.5" fill="#214DCC" />
      <path d="M 66 188 A 29 29 0 0 1 99 165" fill="none" stroke="#214DCC" stroke-width="1.8" marker-end="url(#wtd-l-m-blue)" />
      <text x="26" y="160" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="10" font-weight="600" fill="#214DCC">τ_comp</text>

      <circle cx="256" cy="122" r="5" fill="#17221F" />
      <line x1="256" y1="128" x2="256" y2="184" stroke="#58615E" stroke-width="1.6" stroke-dasharray="3 2" marker-end="url(#wtd-l-m-muted)" />
      <text x="264" y="166" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="10" font-weight="600" fill="#58615E">mg / τ_g</text>

      <path d="M 332 80 A 38 38 0 0 1 338 124" fill="none" stroke="#214DCC" stroke-width="1.8" marker-start="url(#wtd-l-m-blue)" marker-end="url(#wtd-l-m-blue)" />
      <text x="286" y="74" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9.2" font-weight="600" fill="#214DCC">HAND PUSH</text>
      <text x="140" y="256" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9" fill="#58615E">τ_g = m·g·L·cos(θ) balanced by τ_comp</text>

      <rect x="16" y="284" width="368" height="58" rx="4" fill="#E8EEFA" stroke="#214DCC" stroke-width="1.5" />
      <text x="28" y="303" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9.2" font-weight="600" fill="#214DCC">STATIC HOLD · τ_comp ≈ τ_g</text>
      <text x="28" y="324" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="11.5" fill="#17221F">Gearless feedforward hold; thermal budget is tight.</text>

      <rect x="16" y="352" width="368" height="58" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.35" />
      <text x="28" y="371" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9.2" font-weight="600" fill="#58615E">MANUAL BACK-DRIVE</text>
      <text x="28" y="392" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="11.5" fill="#17221F">Hand force repositions joint immediately without lock.</text>

      <text x="16" y="428" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="8.7" font-weight="600" fill="#17221F">Single-joint bench model — load &amp; thermal limits pending</text>
    </svg>
  </div>
  <figcaption class="diagram-caption"><strong>Fig. 03</strong> — Single-joint brushless direct-drive mechanics and back-drive path. Single-joint bench model — load and thermal limits pending bench test.</figcaption>
</figure>
`,

  'lamp:zh': `
<figure class="article-figure">
  <div class="diagram-frame diagram-frame--wide">
    <svg class="diagram-svg--desktop" viewBox="0 0 880 356" width="880" height="356" role="img" aria-labelledby="wtd-lamp-zh-t wtd-lamp-zh-d" xmlns="http://www.w3.org/2000/svg">
      <title id="wtd-lamp-zh-t">单关节无刷直驱力学模型与反向驱动路径</title>
      <desc id="wtd-lamp-zh-d">单关节无减速箱直驱受力与力矩分析图，标注转轴、转角 theta、质心力臂 L、重力 mg、重力矩 tau_g、前馈补偿力矩 tau_comp 与双向手推反向驱动路径。单关节台架模型，负载与温升上限待实测。</desc>
      <defs>
        <marker id="wtd-lz-d-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#214DCC" />
        </marker>
        <marker id="wtd-lz-d-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#58615E" />
        </marker>
      </defs>

      <rect x="0.5" y="0.5" width="879" height="355" rx="4" fill="#F7F7F2" stroke="#CFD5D1" />
      <line x1="22" y1="40" x2="858" y2="40" stroke="#CFD5D1" />
      <text x="22" y="26" font-family="${ZH_MONO}" font-size="11" fill="#58615E" letter-spacing="0.04em">图 03 · 单关节无刷直驱力学模型与手推反向驱动路径</text>
      <text x="858" y="26" text-anchor="end" font-family="${ZH_MONO}" font-size="10" fill="#58615E">1-DOF 受力模型</text>

      <rect x="22" y="56" width="538" height="260" rx="4" fill="#FFFFFF" stroke="#CFD5D1" />
      <line x1="146" y1="224" x2="416" y2="224" stroke="#CFD5D1" stroke-width="1.15" stroke-dasharray="4 3" />
      <line x1="146" y1="88" x2="146" y2="224" stroke="#EFEFE8" stroke-width="1" />
      <text x="422" y="228" font-family="${ZH_MONO}" font-size="9.5" fill="#58615E">0° 水平基准</text>

      <line x1="146" y1="224" x2="146" y2="282" stroke="#17221F" stroke-width="3" />
      <line x1="100" y1="282" x2="192" y2="282" stroke="#17221F" stroke-width="1.8" />
      <g stroke="#AEB7B2" stroke-width="1.1">
        <line x1="108" y1="282" x2="98" y2="294" />
        <line x1="124" y1="282" x2="114" y2="294" />
        <line x1="140" y1="282" x2="130" y2="294" />
        <line x1="156" y1="282" x2="146" y2="294" />
        <line x1="172" y1="282" x2="162" y2="294" />
        <line x1="188" y1="282" x2="178" y2="294" />
      </g>
      <text x="146" y="307" text-anchor="middle" font-family="${ZH_MONO}" font-size="9.2" fill="#58615E">台架刚性基座</text>

      <line x1="146" y1="224" x2="424" y2="102" stroke="#17221F" stroke-width="4" stroke-linecap="round" />

      <line x1="136" y1="201" x2="336" y2="113" stroke="#58615E" stroke-width="1" stroke-dasharray="3 2" />
      <line x1="132" y1="194" x2="142" y2="215" stroke="#58615E" stroke-width="1" />
      <line x1="332" y1="106" x2="342" y2="127" stroke="#58615E" stroke-width="1" />
      <rect x="218" y="143" width="28" height="18" rx="2" fill="#FFFFFF" />
      <text x="232" y="156" text-anchor="middle" font-family="${ZH_MONO}" font-size="11" font-weight="600" fill="#17221F">L</text>

      <path d="M 228 224 A 82 82 0 0 0 220 191" fill="none" stroke="#17221F" stroke-width="1.3" />
      <line x1="226" y1="207" x2="233" y2="205" stroke="#58615E" stroke-width="1" />
      <text x="238" y="213" font-family="${ZH_MONO}" font-size="12" font-weight="600" fill="#17221F">θ</text>

      <circle cx="146" cy="224" r="22" fill="#FAFAF6" stroke="#17221F" stroke-width="2" />
      <circle cx="146" cy="224" r="13" fill="none" stroke="#CFD5D1" stroke-width="1.2" stroke-dasharray="3 2" />
      <circle cx="146" cy="224" r="5" fill="#214DCC" />
      <text x="36" y="254" font-family="${ZH_MONO}" font-size="9.5" fill="#17221F" font-weight="600">转轴 PIVOT</text>
      <text x="36" y="267" font-family="${ZH_MONO}" font-size="8.8" fill="#58615E">无齿轮 BLDC</text>

      <path d="M 110 218 A 37 37 0 0 1 152 187" fill="none" stroke="#214DCC" stroke-width="2" marker-end="url(#wtd-lz-d-blue)" />
      <text x="36" y="152" font-family="${ZH_MONO}" font-size="11" font-weight="600" fill="#214DCC">τ_comp</text>
      <text x="36" y="166" font-family="${ZH_MONO}" font-size="8.8" fill="#58615E">重力前馈</text>
      <text x="36" y="178" font-family="${ZH_MONO}" font-size="8.8" fill="#58615E">补偿力矩</text>

      <path d="M 182 232 A 37 37 0 0 1 160 259" fill="none" stroke="#58615E" stroke-width="1.6" stroke-dasharray="3 2" marker-end="url(#wtd-lz-d-muted)" />
      <text x="192" y="256" font-family="${ZH_MONO}" font-size="10.5" font-weight="600" fill="#58615E">τ_g = m·g·L·cos(θ)</text>

      <circle cx="346" cy="136" r="6.5" fill="#17221F" />
      <circle cx="346" cy="136" r="2.2" fill="#FFFFFF" />
      <text x="304" y="96" font-family="${ZH_MONO}" font-size="9.5" fill="#17221F" font-weight="600">质心 CoM (m)</text>
      <line x1="336" y1="101" x2="344" y2="128" stroke="#AEB7B2" stroke-width="1" />
      <line x1="346" y1="143" x2="346" y2="207" stroke="#58615E" stroke-width="1.8" stroke-dasharray="4 2.5" marker-end="url(#wtd-lz-d-muted)" />
      <text x="356" y="186" font-family="${ZH_MONO}" font-size="11" font-weight="600" fill="#58615E">mg</text>

      <circle cx="424" cy="102" r="4.5" fill="#214DCC" />
      <path d="M 446 82 A 46 46 0 0 1 453 134" fill="none" stroke="#214DCC" stroke-width="2" marker-start="url(#wtd-lz-d-blue)" marker-end="url(#wtd-lz-d-blue)" />
      <text x="464" y="102" font-family="${ZH_MONO}" font-size="9.8" font-weight="600" fill="#214DCC">手推介入</text>
      <text x="464" y="116" font-family="${ZH_MONO}" font-size="8.8" fill="#58615E">双向可反向</text>
      <text x="464" y="128" font-family="${ZH_MONO}" font-size="8.8" fill="#58615E">顺滑拖动</text>

      <rect x="576" y="56" width="282" height="122" rx="4" fill="#E8EEFA" stroke="#214DCC" stroke-width="1.5" />
      <text x="592" y="78" font-family="${ZH_MONO}" font-size="10" font-weight="600" fill="#214DCC">01 · 静态重力悬停</text>
      <text x="592" y="102" font-family="${ZH_SANS}" font-size="14" font-weight="600" fill="#17221F">τ_comp ≈ τ_g(θ)</text>
      <text x="592" y="124" font-family="${ZH_SANS}" font-size="11.8" fill="#17221F">编码器读数实时输出平衡电流，</text>
      <text x="592" y="142" font-family="${ZH_SANS}" font-size="11.8" fill="#58615E">令灯臂在无齿轮背隙下平稳悬浮。</text>
      <text x="592" y="164" font-family="${ZH_MONO}" font-size="9.2" fill="#214DCC">代价：定子持续通电与发热约束</text>

      <rect x="576" y="194" width="282" height="122" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.4" />
      <text x="592" y="216" font-family="${ZH_MONO}" font-size="10" font-weight="600" fill="#58615E">02 · 随时手推接管</text>
      <text x="592" y="240" font-family="${ZH_SANS}" font-size="14" font-weight="600" fill="#17221F">即时反向驱动手感</text>
      <text x="592" y="262" font-family="${ZH_SANS}" font-size="11.8" fill="#17221F">无齿轮自锁，也无需切换手动模式；</text>
      <text x="592" y="280" font-family="${ZH_SANS}" font-size="11.8" fill="#58615E">手推到位后松手即原地稳定停住。</text>
      <text x="592" y="302" font-family="${ZH_MONO}" font-size="9.2" fill="#58615E">待实测：持续负载上限与断电限位</text>

      <text x="22" y="340" font-family="${ZH_MONO}" font-size="10" font-weight="600" fill="#17221F">单关节台架模型 — 持续负载与线圈温升上限尚待台架实测</text>
    </svg>

    <svg class="diagram-svg--mobile" viewBox="0 0 400 442" width="400" height="442" role="img" aria-labelledby="wtd-lamp-zh-mt wtd-lamp-zh-md" xmlns="http://www.w3.org/2000/svg">
      <title id="wtd-lamp-zh-mt">单关节无刷直驱力学模型</title>
      <desc id="wtd-lamp-zh-md">移动端展示单关节无刷直驱受力与反向驱动示意图。</desc>
      <defs>
        <marker id="wtd-lz-m-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#214DCC" />
        </marker>
        <marker id="wtd-lz-m-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#58615E" />
        </marker>
      </defs>
      <rect x="0.5" y="0.5" width="399" height="441" rx="4" fill="#F7F7F2" stroke="#CFD5D1" />
      <line x1="16" y1="36" x2="384" y2="36" stroke="#CFD5D1" />
      <text x="16" y="23" font-family="${ZH_MONO}" font-size="10" fill="#58615E">图 03 · 1-DOF 力学与反向驱动</text>

      <rect x="16" y="48" width="368" height="222" rx="4" fill="#FFFFFF" stroke="#CFD5D1" />
      <line x1="94" y1="194" x2="332" y2="194" stroke="#CFD5D1" stroke-dasharray="4 3" />
      <line x1="94" y1="194" x2="94" y2="240" stroke="#17221F" stroke-width="2.5" />
      <line x1="62" y1="240" x2="126" y2="240" stroke="#17221F" stroke-width="1.6" />
      <line x1="94" y1="194" x2="314" y2="96" stroke="#17221F" stroke-width="3.2" stroke-linecap="round" />
      <path d="M 160 194 A 66 66 0 0 0 153 166" fill="none" stroke="#17221F" stroke-width="1.2" />
      <text x="168" y="185" font-family="${ZH_MONO}" font-size="11" font-weight="600" fill="#17221F">θ</text>
      <text x="180" y="136" font-family="${ZH_MONO}" font-size="11" font-weight="600" fill="#17221F">L</text>

      <circle cx="94" cy="194" r="17" fill="#FAFAF6" stroke="#17221F" stroke-width="1.8" />
      <circle cx="94" cy="194" r="4.5" fill="#214DCC" />
      <path d="M 66 188 A 29 29 0 0 1 99 165" fill="none" stroke="#214DCC" stroke-width="1.8" marker-end="url(#wtd-lz-m-blue)" />
      <text x="26" y="160" font-family="${ZH_MONO}" font-size="10" font-weight="600" fill="#214DCC">τ_comp</text>

      <circle cx="256" cy="122" r="5" fill="#17221F" />
      <line x1="256" y1="128" x2="256" y2="184" stroke="#58615E" stroke-width="1.6" stroke-dasharray="3 2" marker-end="url(#wtd-lz-m-muted)" />
      <text x="264" y="166" font-family="${ZH_MONO}" font-size="10" font-weight="600" fill="#58615E">mg / τ_g</text>

      <path d="M 332 80 A 38 38 0 0 1 338 124" fill="none" stroke="#214DCC" stroke-width="1.8" marker-start="url(#wtd-lz-m-blue)" marker-end="url(#wtd-lz-m-blue)" />
      <text x="292" y="74" font-family="${ZH_MONO}" font-size="9.2" font-weight="600" fill="#214DCC">手推介入</text>
      <text x="140" y="256" font-family="${ZH_MONO}" font-size="9" fill="#58615E">τ_g = m·g·L·cos(θ) 由 τ_comp 抵消</text>

      <rect x="16" y="284" width="368" height="58" rx="4" fill="#E8EEFA" stroke="#214DCC" stroke-width="1.5" />
      <text x="28" y="303" font-family="${ZH_MONO}" font-size="9.2" font-weight="600" fill="#214DCC">静态悬停 · τ_comp ≈ τ_g</text>
      <text x="28" y="324" font-family="${ZH_SANS}" font-size="11.5" fill="#17221F">无减速箱前馈保持，但持续热预算更紧张。</text>

      <rect x="16" y="352" width="368" height="58" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.35" />
      <text x="28" y="371" font-family="${ZH_MONO}" font-size="9.2" font-weight="600" fill="#58615E">手动反向驱动</text>
      <text x="28" y="392" font-family="${ZH_SANS}" font-size="11.5" fill="#17221F">无机械自锁，手推即可自然移动并原地停稳。</text>

      <text x="16" y="428" font-family="${ZH_MONO}" font-size="8.7" font-weight="600" fill="#17221F">单关节台架模型 — 负载与温升上限待台架实测</text>
    </svg>
  </div>
  <figcaption class="diagram-caption"><strong>图 03</strong> — 单关节无刷直驱力学模型与反向驱动路径。单关节台架模型，负载与温升上限尚待台架实测。</figcaption>
</figure>
`,

  pointcloud: `
<figure class="article-figure">
  <div class="diagram-frame diagram-frame--wide">
    <svg class="diagram-svg--desktop" viewBox="0 0 880 318" width="880" height="318" role="img" aria-labelledby="wtd-pc-t wtd-pc-d" xmlns="http://www.w3.org/2000/svg">
      <title id="wtd-pc-t">Four-Step Cross-Sectional Point-Cloud Geometry Pipeline</title>
      <desc id="wtd-pc-d">Four-step geometry pipeline: 01 Raw Scan with boundary noise, 02 Slice-Based Contour Filtering rejecting edge outliers, 03 Watertight Surface Mesh, and 04 Layer Volume Integration summing slice area times delta z.</desc>
      <defs>
        <marker id="wtd-p-d-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#214DCC" />
        </marker>
      </defs>

      <rect x="0.5" y="0.5" width="879" height="317" rx="4" fill="#F7F7F2" stroke="#CFD5D1" />
      <line x1="22" y1="40" x2="858" y2="40" stroke="#CFD5D1" />
      <text x="22" y="26" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="11" fill="#58615E" letter-spacing="0.05em">FIG. 03 · FOUR-STEP CROSS-SECTIONAL GEOMETRY &amp; VOLUME PIPELINE</text>
      <text x="858" y="26" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="10" fill="#58615E">PYTHON / C++ / OPENCV</text>

      <rect x="22" y="58" width="186" height="222" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.35" />
      <text x="34" y="78" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9.5" fill="#58615E">01 · INPUT</text>
      <text x="34" y="98" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="13.5" font-weight="600" fill="#17221F">Raw Scan</text>
      <text x="34" y="114" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9.2" fill="#58615E">(boundary noise)</text>
      <rect x="34" y="126" width="162" height="108" rx="3" fill="#F7F7F2" stroke="#CFD5D1" />
      <g fill="#17221F">
        <circle cx="88" cy="150" r="2.2" /><circle cx="112" cy="146" r="2.2" /><circle cx="136" cy="152" r="2.2" />
        <circle cx="78" cy="174" r="2.2" /><circle cx="146" cy="174" r="2.2" />
        <circle cx="82" cy="198" r="2.2" /><circle cx="142" cy="198" r="2.2" />
        <circle cx="98" cy="212" r="2.2" /><circle cx="126" cy="211" r="2.2" />
      </g>
      <g fill="#EFEFE8" stroke="#58615E" stroke-width="1.1">
        <circle cx="52" cy="142" r="2.6" /><circle cx="174" cy="144" r="2.6" />
        <circle cx="56" cy="208" r="2.6" /><circle cx="172" cy="214" r="2.6" />
        <circle cx="164" cy="166" r="2.4" />
      </g>
      <text x="115" y="254" text-anchor="middle" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="11" fill="#58615E">Grazing-angle edge</text>
      <text x="115" y="268" text-anchor="middle" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="11" fill="#58615E">outliers skew fit</text>

      <line x1="208" y1="176" x2="230" y2="176" stroke="#214DCC" stroke-width="1.7" marker-end="url(#wtd-p-d-blue)" />

      <rect x="238" y="58" width="186" height="222" rx="4" fill="#E8EEFA" stroke="#214DCC" stroke-width="1.75" />
      <text x="250" y="78" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9.5" fill="#214DCC" font-weight="600">02 · CORE FILTER</text>
      <text x="250" y="98" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="13.5" font-weight="600" fill="#17221F">Slice-Based</text>
      <text x="250" y="114" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="13.5" font-weight="600" fill="#17221F">Contour Filtering</text>
      <rect x="250" y="126" width="162" height="108" rx="3" fill="#FFFFFF" stroke="#214DCC" stroke-width="1" />
      <ellipse cx="331" cy="180" rx="38" ry="30" fill="#E8EEFA" stroke="#214DCC" stroke-width="1.8" />
      <g stroke="#AEB7B2" stroke-width="1.2">
        <line x1="266" y1="142" x2="274" y2="150" /><line x1="274" y1="142" x2="266" y2="150" />
        <line x1="386" y1="145" x2="394" y2="153" /><line x1="394" y1="145" x2="386" y2="153" />
        <line x1="382" y1="210" x2="390" y2="218" /><line x1="390" y1="210" x2="382" y2="218" />
      </g>
      <text x="331" y="184" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9.5" font-weight="600" fill="#214DCC">2D SLICE zᵢ</text>
      <text x="331" y="254" text-anchor="middle" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="11" fill="#17221F">Reject edge outliers</text>
      <text x="331" y="268" text-anchor="middle" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="11" fill="#17221F">per cross-section</text>

      <line x1="424" y1="176" x2="446" y2="176" stroke="#214DCC" stroke-width="1.7" marker-end="url(#wtd-p-d-blue)" />

      <rect x="454" y="58" width="186" height="222" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.35" />
      <text x="466" y="78" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9.5" fill="#58615E">03 · SURFACE</text>
      <text x="466" y="98" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="13.5" font-weight="600" fill="#17221F">Watertight</text>
      <text x="466" y="114" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="13.5" font-weight="600" fill="#17221F">Surface Mesh</text>
      <rect x="466" y="126" width="162" height="108" rx="3" fill="#F7F7F2" stroke="#CFD5D1" />
      <g fill="none" stroke="#17221F">
        <ellipse cx="547" cy="149" rx="36" ry="11" fill="#EFEFE8" stroke-width="1.4" />
        <ellipse cx="547" cy="179" rx="36" ry="11" stroke="#AEB7B2" stroke-width="1" stroke-dasharray="3 2" />
        <ellipse cx="547" cy="209" rx="36" ry="11" stroke-width="1.4" />
        <line x1="511" y1="149" x2="511" y2="209" stroke-width="1.4" />
        <line x1="583" y1="149" x2="583" y2="209" stroke-width="1.4" />
        <line x1="526" y1="158" x2="547" y2="219" stroke="#AEB7B2" stroke-width="0.9" />
        <line x1="568" y1="158" x2="547" y2="219" stroke="#AEB7B2" stroke-width="0.9" />
        <line x1="547" y1="160" x2="526" y2="218" stroke="#AEB7B2" stroke-width="0.9" />
      </g>
      <text x="547" y="254" text-anchor="middle" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="11" fill="#58615E">Clean closed shell</text>
      <text x="547" y="268" text-anchor="middle" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="11" fill="#58615E">without boundary spikes</text>

      <line x1="640" y1="176" x2="662" y2="176" stroke="#214DCC" stroke-width="1.7" marker-end="url(#wtd-p-d-blue)" />

      <rect x="670" y="58" width="188" height="222" rx="4" fill="#FFFFFF" stroke="#214DCC" stroke-width="1.5" />
      <text x="682" y="78" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9.5" fill="#214DCC" font-weight="600">04 · OUTPUT</text>
      <text x="682" y="98" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="13.5" font-weight="600" fill="#17221F">Layer Volume</text>
      <text x="682" y="114" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="13.5" font-weight="600" fill="#17221F">Integration</text>
      <rect x="682" y="126" width="164" height="108" rx="3" fill="#F7F7F2" stroke="#CFD5D1" />
      <g fill="none">
        <rect x="706" y="146" width="76" height="14" rx="2" fill="#E8EEFA" stroke="#214DCC" stroke-width="1.3" />
        <rect x="706" y="164" width="76" height="14" rx="2" fill="#FFFFFF" stroke="#17221F" stroke-width="1.2" />
        <rect x="706" y="182" width="76" height="14" rx="2" fill="#FFFFFF" stroke="#17221F" stroke-width="1.2" />
        <rect x="706" y="200" width="76" height="14" rx="2" fill="#EFEFE8" stroke="#58615E" stroke-width="1.1" />
      </g>
      <text x="744" y="156" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="8.5" fill="#214DCC" font-weight="600">Aᵢ</text>
      <line x1="788" y1="164" x2="800" y2="164" stroke="#214DCC" stroke-width="1" />
      <line x1="788" y1="178" x2="800" y2="178" stroke="#214DCC" stroke-width="1" />
      <line x1="795" y1="164" x2="795" y2="178" stroke="#214DCC" stroke-width="1.3" />
      <text x="804" y="175" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="10.5" font-weight="600" fill="#214DCC">Δz</text>

      <text x="764" y="254" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="11.5" font-weight="600" fill="#214DCC">V = ∑ Aᵢ · Δz</text>
      <text x="764" y="269" text-anchor="middle" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="10.8" fill="#58615E">Integrated enclosed volume</text>

      <text x="22" y="302" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9.8" fill="#58615E">Conceptual pipeline from Bright Dream Robotics internship · raw facility scans and client logs remain confidential</text>
    </svg>

    <svg class="diagram-svg--mobile" viewBox="0 0 400 446" width="400" height="446" role="img" aria-labelledby="wtd-pc-mt wtd-pc-md" xmlns="http://www.w3.org/2000/svg">
      <title id="wtd-pc-mt">Four-Step Point-Cloud Geometry Pipeline</title>
      <desc id="wtd-pc-md">Mobile view of four-step geometry pipeline: Raw Scan, Slice-Based Contour Filtering, Watertight Surface Mesh, and Layer Volume Integration.</desc>
      <defs>
        <marker id="wtd-p-m-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#214DCC" />
        </marker>
      </defs>
      <rect x="0.5" y="0.5" width="399" height="445" rx="4" fill="#F7F7F2" stroke="#CFD5D1" />
      <line x1="16" y1="36" x2="384" y2="36" stroke="#CFD5D1" />
      <text x="16" y="23" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="10" fill="#58615E">FIG. 03 · 4-STEP GEOMETRY PIPELINE</text>

      <rect x="16" y="50" width="368" height="68" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.3" />
      <text x="28" y="69" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9.2" fill="#58615E">01 · INPUT</text>
      <text x="28" y="89" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="13.5" font-weight="600" fill="#17221F">Raw Scan (boundary noise)</text>
      <text x="28" y="106" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="11" fill="#58615E">Sparse grazing-angle edges &amp; stray outliers</text>

      <line x1="200" y1="118" x2="200" y2="138" stroke="#214DCC" stroke-width="1.6" marker-end="url(#wtd-p-m-blue)" />

      <rect x="16" y="144" width="368" height="68" rx="4" fill="#E8EEFA" stroke="#214DCC" stroke-width="1.65" />
      <text x="28" y="163" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9.2" fill="#214DCC" font-weight="600">02 · CORE REFINEMENT</text>
      <text x="28" y="183" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="13.5" font-weight="600" fill="#17221F">Slice-Based Contour Filtering</text>
      <text x="28" y="200" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="11" fill="#58615E">Rejects edge outliers per 2D cross-section</text>

      <line x1="200" y1="212" x2="200" y2="232" stroke="#214DCC" stroke-width="1.6" marker-end="url(#wtd-p-m-blue)" />

      <rect x="16" y="238" width="368" height="68" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.3" />
      <text x="28" y="257" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9.2" fill="#58615E">03 · SURFACE BUILD</text>
      <text x="28" y="277" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="13.5" font-weight="600" fill="#17221F">Watertight Surface Mesh</text>
      <text x="28" y="294" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="11" fill="#58615E">Lofted closed shell without jagged spikes</text>

      <line x1="200" y1="306" x2="200" y2="326" stroke="#214DCC" stroke-width="1.6" marker-end="url(#wtd-p-m-blue)" />

      <rect x="16" y="332" width="368" height="72" rx="4" fill="#FFFFFF" stroke="#214DCC" stroke-width="1.5" />
      <text x="28" y="351" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="9.2" fill="#214DCC" font-weight="600">04 · VOLUME OUTPUT</text>
      <text x="28" y="372" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="13.5" font-weight="600" fill="#17221F">Layer Volume Integration (∑ Aᵢ · Δz)</text>
      <text x="28" y="390" font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="11" fill="#58615E">Sums filtered slice areas across height Δz</text>

      <text x="16" y="428" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="8.8" fill="#58615E">Conceptual pipeline · industrial scans confidential</text>
    </svg>
  </div>
  <figcaption class="diagram-caption"><strong>Fig. 03</strong> — Four-step geometry pipeline from raw scan to slice-based contour filtering, watertight surface meshing, and layered volume integration (∑ A · Δz).</figcaption>
</figure>
`,

  'pointcloud:zh': `
<figure class="article-figure">
  <div class="diagram-frame diagram-frame--wide">
    <svg class="diagram-svg--desktop" viewBox="0 0 880 318" width="880" height="318" role="img" aria-labelledby="wtd-pc-zh-t wtd-pc-zh-d" xmlns="http://www.w3.org/2000/svg">
      <title id="wtd-pc-zh-t">四步截面点云几何重建与体积积分管线</title>
      <desc id="wtd-pc-zh-d">四步几何处理流程：01 含边界噪点的原始扫描、02 截面切片轮廓滤波剔除边缘外点、03 封闭三维曲面网格、04 逐层面积乘以高度步长积分求解体积。</desc>
      <defs>
        <marker id="wtd-pz-d-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#214DCC" />
        </marker>
      </defs>

      <rect x="0.5" y="0.5" width="879" height="317" rx="4" fill="#F7F7F2" stroke="#CFD5D1" />
      <line x1="22" y1="40" x2="858" y2="40" stroke="#CFD5D1" />
      <text x="22" y="26" font-family="${ZH_MONO}" font-size="11" fill="#58615E" letter-spacing="0.04em">图 03 · 四步截面点云几何滤波与体积积分管线</text>
      <text x="858" y="26" text-anchor="end" font-family="${ZH_MONO}" font-size="10" fill="#58615E">PYTHON / C++ / OPENCV</text>

      <rect x="22" y="58" width="186" height="222" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.35" />
      <text x="34" y="78" font-family="${ZH_MONO}" font-size="9.5" fill="#58615E">01 · 输入</text>
      <text x="34" y="98" font-family="${ZH_SANS}" font-size="13.5" font-weight="600" fill="#17221F">原始扫描点云</text>
      <text x="34" y="114" font-family="${ZH_MONO}" font-size="9.2" fill="#58615E">（含边界噪点）</text>
      <rect x="34" y="126" width="162" height="108" rx="3" fill="#F7F7F2" stroke="#CFD5D1" />
      <g fill="#17221F">
        <circle cx="88" cy="150" r="2.2" /><circle cx="112" cy="146" r="2.2" /><circle cx="136" cy="152" r="2.2" />
        <circle cx="78" cy="174" r="2.2" /><circle cx="146" cy="174" r="2.2" />
        <circle cx="82" cy="198" r="2.2" /><circle cx="142" cy="198" r="2.2" />
        <circle cx="98" cy="212" r="2.2" /><circle cx="126" cy="211" r="2.2" />
      </g>
      <g fill="#EFEFE8" stroke="#58615E" stroke-width="1.1">
        <circle cx="52" cy="142" r="2.6" /><circle cx="174" cy="144" r="2.6" />
        <circle cx="56" cy="208" r="2.6" /><circle cx="172" cy="214" r="2.6" />
        <circle cx="164" cy="166" r="2.4" />
      </g>
      <text x="115" y="254" text-anchor="middle" font-family="${ZH_SANS}" font-size="11" fill="#58615E">掠射角边缘外点</text>
      <text x="115" y="268" text-anchor="middle" font-family="${ZH_SANS}" font-size="11" fill="#58615E">会直接扭曲拟合</text>

      <line x1="208" y1="176" x2="230" y2="176" stroke="#214DCC" stroke-width="1.7" marker-end="url(#wtd-pz-d-blue)" />

      <rect x="238" y="58" width="186" height="222" rx="4" fill="#E8EEFA" stroke="#214DCC" stroke-width="1.75" />
      <text x="250" y="78" font-family="${ZH_MONO}" font-size="9.5" fill="#214DCC" font-weight="600">02 · 核心滤波</text>
      <text x="250" y="98" font-family="${ZH_SANS}" font-size="13.5" font-weight="600" fill="#17221F">截面切片</text>
      <text x="250" y="114" font-family="${ZH_SANS}" font-size="13.5" font-weight="600" fill="#17221F">轮廓精修滤波</text>
      <rect x="250" y="126" width="162" height="108" rx="3" fill="#FFFFFF" stroke="#214DCC" stroke-width="1" />
      <ellipse cx="331" cy="180" rx="38" ry="30" fill="#E8EEFA" stroke="#214DCC" stroke-width="1.8" />
      <g stroke="#AEB7B2" stroke-width="1.2">
        <line x1="266" y1="142" x2="274" y2="150" /><line x1="274" y1="142" x2="266" y2="150" />
        <line x1="386" y1="145" x2="394" y2="153" /><line x1="394" y1="145" x2="386" y2="153" />
        <line x1="382" y1="210" x2="390" y2="218" /><line x1="390" y1="210" x2="382" y2="218" />
      </g>
      <text x="331" y="184" text-anchor="middle" font-family="${ZH_MONO}" font-size="9.5" font-weight="600" fill="#214DCC">二维切片 zᵢ</text>
      <text x="331" y="254" text-anchor="middle" font-family="${ZH_SANS}" font-size="11" fill="#17221F">按单层截面剔除</text>
      <text x="331" y="268" text-anchor="middle" font-family="${ZH_SANS}" font-size="11" fill="#17221F">边缘异常离群点</text>

      <line x1="424" y1="176" x2="446" y2="176" stroke="#214DCC" stroke-width="1.7" marker-end="url(#wtd-pz-d-blue)" />

      <rect x="454" y="58" width="186" height="222" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.35" />
      <text x="466" y="78" font-family="${ZH_MONO}" font-size="9.5" fill="#58615E">03 · 曲面重建</text>
      <text x="466" y="98" font-family="${ZH_SANS}" font-size="13.5" font-weight="600" fill="#17221F">封闭水密</text>
      <text x="466" y="114" font-family="${ZH_SANS}" font-size="13.5" font-weight="600" fill="#17221F">三维表面网格</text>
      <rect x="466" y="126" width="162" height="108" rx="3" fill="#F7F7F2" stroke="#CFD5D1" />
      <g fill="none" stroke="#17221F">
        <ellipse cx="547" cy="149" rx="36" ry="11" fill="#EFEFE8" stroke-width="1.4" />
        <ellipse cx="547" cy="179" rx="36" ry="11" stroke="#AEB7B2" stroke-width="1" stroke-dasharray="3 2" />
        <ellipse cx="547" cy="209" rx="36" ry="11" stroke-width="1.4" />
        <line x1="511" y1="149" x2="511" y2="209" stroke-width="1.4" />
        <line x1="583" y1="149" x2="583" y2="209" stroke-width="1.4" />
        <line x1="526" y1="158" x2="547" y2="219" stroke="#AEB7B2" stroke-width="0.9" />
        <line x1="568" y1="158" x2="547" y2="219" stroke="#AEB7B2" stroke-width="0.9" />
        <line x1="547" y1="160" x2="526" y2="218" stroke="#AEB7B2" stroke-width="0.9" />
      </g>
      <text x="547" y="254" text-anchor="middle" font-family="${ZH_SANS}" font-size="11" fill="#58615E">重建平滑封闭外壳</text>
      <text x="547" y="268" text-anchor="middle" font-family="${ZH_SANS}" font-size="11" fill="#58615E">避免毛刺与破洞</text>

      <line x1="640" y1="176" x2="662" y2="176" stroke="#214DCC" stroke-width="1.7" marker-end="url(#wtd-pz-d-blue)" />

      <rect x="670" y="58" width="188" height="222" rx="4" fill="#FFFFFF" stroke="#214DCC" stroke-width="1.5" />
      <text x="682" y="78" font-family="${ZH_MONO}" font-size="9.5" fill="#214DCC" font-weight="600">04 · 体积输出</text>
      <text x="682" y="98" font-family="${ZH_SANS}" font-size="13.5" font-weight="600" fill="#17221F">分层截面</text>
      <text x="682" y="114" font-family="${ZH_SANS}" font-size="13.5" font-weight="600" fill="#17221F">体积数值积分</text>
      <rect x="682" y="126" width="164" height="108" rx="3" fill="#F7F7F2" stroke="#CFD5D1" />
      <g fill="none">
        <rect x="706" y="146" width="76" height="14" rx="2" fill="#E8EEFA" stroke="#214DCC" stroke-width="1.3" />
        <rect x="706" y="164" width="76" height="14" rx="2" fill="#FFFFFF" stroke="#17221F" stroke-width="1.2" />
        <rect x="706" y="182" width="76" height="14" rx="2" fill="#FFFFFF" stroke="#17221F" stroke-width="1.2" />
        <rect x="706" y="200" width="76" height="14" rx="2" fill="#EFEFE8" stroke="#58615E" stroke-width="1.1" />
      </g>
      <text x="744" y="156" text-anchor="middle" font-family="${ZH_MONO}" font-size="8.5" fill="#214DCC" font-weight="600">Aᵢ</text>
      <line x1="788" y1="164" x2="800" y2="164" stroke="#214DCC" stroke-width="1" />
      <line x1="788" y1="178" x2="800" y2="178" stroke="#214DCC" stroke-width="1" />
      <line x1="795" y1="164" x2="795" y2="178" stroke="#214DCC" stroke-width="1.3" />
      <text x="804" y="175" font-family="${ZH_MONO}" font-size="10.5" font-weight="600" fill="#214DCC">Δz</text>

      <text x="764" y="254" text-anchor="middle" font-family="${ZH_MONO}" font-size="11.5" font-weight="600" fill="#214DCC">V = ∑ Aᵢ · Δz</text>
      <text x="764" y="269" text-anchor="middle" font-family="${ZH_SANS}" font-size="10.8" fill="#58615E">积分求解封闭容积</text>

      <text x="22" y="302" font-family="${ZH_MONO}" font-size="9.8" fill="#58615E">整理自博智林机器人实习管线 · 原始工业现场扫描与客户精度记录保密未公开</text>
    </svg>

    <svg class="diagram-svg--mobile" viewBox="0 0 400 446" width="400" height="446" role="img" aria-labelledby="wtd-pc-zh-mt wtd-pc-zh-md" xmlns="http://www.w3.org/2000/svg">
      <title id="wtd-pc-zh-mt">四步点云几何处理管线</title>
      <desc id="wtd-pc-zh-md">移动端展示四步几何处理管线：原始扫描、截面切片轮廓滤波、封闭表面网格、分层体积积分。</desc>
      <defs>
        <marker id="wtd-pz-m-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#214DCC" />
        </marker>
      </defs>
      <rect x="0.5" y="0.5" width="399" height="445" rx="4" fill="#F7F7F2" stroke="#CFD5D1" />
      <line x1="16" y1="36" x2="384" y2="36" stroke="#CFD5D1" />
      <text x="16" y="23" font-family="${ZH_MONO}" font-size="10" fill="#58615E">图 03 · 四步点云几何管线</text>

      <rect x="16" y="50" width="368" height="68" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.3" />
      <text x="28" y="69" font-family="${ZH_MONO}" font-size="9.2" fill="#58615E">01 · 输入</text>
      <text x="28" y="89" font-family="${ZH_SANS}" font-size="13.5" font-weight="600" fill="#17221F">原始扫描点云（含边界噪点）</text>
      <text x="28" y="106" font-family="${ZH_SANS}" font-size="11" fill="#58615E">掠射角边缘稀疏点与杂散离群点</text>

      <line x1="200" y1="118" x2="200" y2="138" stroke="#214DCC" stroke-width="1.6" marker-end="url(#wtd-pz-m-blue)" />

      <rect x="16" y="144" width="368" height="68" rx="4" fill="#E8EEFA" stroke="#214DCC" stroke-width="1.65" />
      <text x="28" y="163" font-family="${ZH_MONO}" font-size="9.2" fill="#214DCC" font-weight="600">02 · 核心精修</text>
      <text x="28" y="183" font-family="${ZH_SANS}" font-size="13.5" font-weight="600" fill="#17221F">截面切片轮廓滤波</text>
      <text x="28" y="200" font-family="${ZH_SANS}" font-size="11" fill="#58615E">在每个二维截面逐层剔除边缘外点</text>

      <line x1="200" y1="212" x2="200" y2="232" stroke="#214DCC" stroke-width="1.6" marker-end="url(#wtd-pz-m-blue)" />

      <rect x="16" y="238" width="368" height="68" rx="4" fill="#FFFFFF" stroke="#17221F" stroke-width="1.3" />
      <text x="28" y="257" font-family="${ZH_MONO}" font-size="9.2" fill="#58615E">03 · 曲面构建</text>
      <text x="28" y="277" font-family="${ZH_SANS}" font-size="13.5" font-weight="600" fill="#17221F">封闭水密三维表面网格</text>
      <text x="28" y="294" font-family="${ZH_SANS}" font-size="11" fill="#58615E">重建平滑封闭外壳，避免锯齿毛刺</text>

      <line x1="200" y1="306" x2="200" y2="326" stroke="#214DCC" stroke-width="1.6" marker-end="url(#wtd-pz-m-blue)" />

      <rect x="16" y="332" width="368" height="72" rx="4" fill="#FFFFFF" stroke="#214DCC" stroke-width="1.5" />
      <text x="28" y="351" font-family="${ZH_MONO}" font-size="9.2" fill="#214DCC" font-weight="600">04 · 体积输出</text>
      <text x="28" y="372" font-family="${ZH_SANS}" font-size="13.5" font-weight="600" fill="#17221F">分层截面体积积分（∑ Aᵢ · Δz）</text>
      <text x="28" y="390" font-family="${ZH_SANS}" font-size="11" fill="#58615E">沿高度步长 Δz 累加滤波后的截面面积</text>

      <text x="16" y="428" font-family="${ZH_MONO}" font-size="8.8" fill="#58615E">概念管线示意 · 工业现场扫描数据保密</text>
    </svg>
  </div>
  <figcaption class="diagram-caption"><strong>图 03</strong> — 从原始扫描点云到截面切片轮廓滤波、封闭表面网格化及分层体积积分（∑ A · Δz）的四步几何管线。</figcaption>
</figure>
`,
};

const MARKER_RE = /^<!--\s*work-tradeoff-diagram:(collar|lamp|pointcloud)(?::(zh))?\s*-->$/;

export function remarkWorkDiagrams() {
  return (tree) => {
    if (!tree || !Array.isArray(tree.children)) return;
    for (let i = 0; i < tree.children.length; i += 1) {
      const node = tree.children[i];
      if (node.type === 'html' && typeof node.value === 'string') {
        const match = node.value.trim().match(MARKER_RE);
        if (match) {
          const key = match[2] ? `${match[1]}:${match[2]}` : match[1];
          if (DIAGRAMS[key]) {
            tree.children[i] = {
              type: 'html',
              value: DIAGRAMS[key],
            };
          }
        }
      }
    }
  };
}
