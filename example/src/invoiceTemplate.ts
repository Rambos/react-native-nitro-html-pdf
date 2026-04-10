import type { PageSize } from 'react-native-nitro-html-pdf';

const escapeSvg = (svg: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    svg.replace(/\n/g, '').trim()
  )}`;

const trendSvg = escapeSvg(`
  <svg xmlns="http://www.w3.org/2000/svg" width="960" height="240" viewBox="0 0 960 240" fill="none">
    <rect width="960" height="240" rx="18" fill="#F8F5ED"/>
    <path d="M40 176H920" stroke="#D5CBB8" stroke-width="2"/>
    <path d="M40 120H920" stroke="#E9E0D1" stroke-width="2" stroke-dasharray="6 8"/>
    <path d="M40 64H920" stroke="#E9E0D1" stroke-width="2" stroke-dasharray="6 8"/>
    <path d="M52 168C146 168 146 124 240 124C334 124 334 84 428 84C522 84 522 98 616 98C710 98 710 54 804 54C851 54 874 62 908 62" stroke="#BF4C22" stroke-width="8" stroke-linecap="round"/>
    <circle cx="240" cy="124" r="9" fill="#BF4C22"/>
    <circle cx="428" cy="84" r="9" fill="#BF4C22"/>
    <circle cx="616" cy="98" r="9" fill="#BF4C22"/>
    <circle cx="804" cy="54" r="9" fill="#BF4C22"/>
  </svg>
`);

const waveformSvg = escapeSvg(`
  <svg xmlns="http://www.w3.org/2000/svg" width="960" height="220" viewBox="0 0 960 220" fill="none">
    <rect width="960" height="220" rx="18" fill="#0E2623"/>
    <path d="M22 112H124L150 112L178 64L210 168L242 54L276 164L312 112H430L462 88L490 136L514 74L542 146L578 112H938" stroke="#76D5C6" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
`);

const pageLabel = (pageSize: PageSize) => {
  switch (pageSize) {
    case 'A3':
      return 'A3 document preset';
    case 'A5':
      return 'A5 compact preset';
    case 'Letter':
      return 'Letter document preset';
    case 'Legal':
      return 'Legal document preset';
    default:
      return 'A4 document preset';
  }
};

const baseStyles = `
  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
    color: #181818;
    background: #FFFCF5;
  }
  body {
    padding: 0 0 28px;
  }
  h1, h2, h3, p {
    margin: 0;
  }
  .page {
    width: 100%;
  }
  .eyebrow {
    display: inline-block;
    padding: 6px 10px;
    border-radius: 999px;
    background: #F1D58A;
    color: #573100;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.02em;
  }
  .hero {
    display: grid;
    grid-template-columns: 1.35fr 0.85fr;
    gap: 22px;
    align-items: end;
    padding: 6px 0 26px;
  }
  .hero h1 {
    margin-top: 14px;
    font-size: 38px;
    line-height: 1.05;
    letter-spacing: -0.02em;
  }
  .hero p {
    margin-top: 14px;
    font-size: 15px;
    line-height: 1.6;
    color: #544B40;
  }
  .hero-panel {
    border-radius: 20px;
    background: linear-gradient(160deg, #102A26 0%, #204741 100%);
    color: white;
    padding: 18px;
    min-height: 220px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .hero-panel .big {
    font-size: 44px;
    font-weight: 800;
  }
  .hero-panel .label {
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #98D9CF;
  }
  .hero-panel .sub {
    font-size: 14px;
    line-height: 1.5;
    color: #D1EFE8;
  }
  .stats {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 12px;
    margin-bottom: 18px;
  }
  .stat {
    border: 1px solid #E7DCC8;
    border-radius: 16px;
    background: #FFF8ED;
    padding: 14px;
  }
  .stat .value {
    font-size: 28px;
    font-weight: 800;
    color: #C24A21;
  }
  .stat .meta {
    margin-top: 8px;
    font-size: 12px;
    line-height: 1.45;
    color: #6B6257;
  }
  .section {
    margin-top: 18px;
    padding: 18px;
    border-radius: 18px;
    background: #FFFDF8;
    border: 1px solid #E7DCC8;
  }
  .section h2 {
    font-size: 20px;
    margin-bottom: 14px;
  }
  .summary-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
  }
  .summary-card {
    padding: 16px;
    border-radius: 16px;
    background: #FAF4E8;
  }
  .summary-card h3 {
    font-size: 14px;
    margin-bottom: 8px;
  }
  .summary-card p {
    font-size: 14px;
    line-height: 1.7;
    color: #4F473C;
  }
  .tag-row {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
  }
  .tag {
    border-radius: 999px;
    padding: 6px 10px;
    background: #102A26;
    color: #E8FFFB;
    font-size: 12px;
    font-weight: 700;
  }
  .tag.warn {
    background: #B94D25;
  }
  .media-grid {
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    gap: 14px;
    align-items: start;
  }
  .chart {
    width: 100%;
    border-radius: 18px;
    overflow: hidden;
    border: 1px solid #E7DCC8;
    background: #F8F5ED;
  }
  .table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 10px;
  }
  .table th {
    text-align: left;
    font-size: 12px;
    color: #6A6156;
    padding: 12px 10px;
    border-bottom: 1px solid #E6DCC8;
  }
  .table td {
    padding: 13px 10px;
    border-bottom: 1px solid #F0E7D8;
    font-size: 13px;
    line-height: 1.5;
    vertical-align: top;
  }
  .table tr:last-child td {
    border-bottom: 0;
  }
  .rating {
    font-weight: 700;
    color: #BE4A22;
  }
  .bullet-list {
    margin: 0;
    padding-left: 18px;
    color: #4F473C;
  }
  .bullet-list li {
    margin-bottom: 8px;
    line-height: 1.6;
  }
  .spec-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    margin-top: 14px;
  }
  .spec {
    padding: 14px;
    border-radius: 14px;
    background: #FCF5E7;
    border: 1px solid #E8D9B9;
  }
  .spec .k {
    font-size: 12px;
    color: #6C6256;
  }
  .spec .v {
    margin-top: 6px;
    font-size: 19px;
    font-weight: 700;
  }
  .footer-note {
    margin-top: 12px;
    font-size: 12px;
    line-height: 1.6;
    color: #766D60;
  }
  .page-break {
    page-break-before: always;
  }
`;

export const getHeaderHtml = (title: string, subtitle: string) => `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <style>
      body {
        margin: 0;
        font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
      }
      .header {
        padding: 18px 24px 12px;
        border-bottom: 1px solid #E5DCCB;
        background: linear-gradient(180deg, #FFF9EF 0%, #FFFCF6 100%);
      }
      .top {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 16px;
      }
      .brand {
        font-size: 12px;
        font-weight: 800;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: #B24A20;
      }
      .title {
        margin-top: 6px;
        font-size: 22px;
        font-weight: 800;
        color: #181818;
      }
      .subtitle {
        margin-top: 5px;
        font-size: 12px;
        color: #6E665C;
      }
      .status {
        padding: 6px 10px;
        border-radius: 999px;
        background: #10302B;
        color: #F3FFFD;
        font-size: 11px;
        font-weight: 700;
      }
    </style>
  </head>
  <body>
    <div class="header">
      <div class="top">
        <div>
          <div class="brand">Northwind Veterinary Lab</div>
          <div class="title">${title}</div>
          <div class="subtitle">${subtitle}</div>
        </div>
        <div class="status">device PDF export</div>
      </div>
    </div>
  </body>
</html>`;

export const getFooterHtml = (label: string) => `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <style>
      body {
        margin: 0;
        font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
      }
      .footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px 24px 0;
        border-top: 1px solid #E5DCCB;
        color: #6F675D;
        font-size: 11px;
      }
      .badge {
        color: #A04A26;
        font-weight: 700;
      }
    </style>
  </head>
  <body>
    <div class="footer">
      <span class="badge">${label}</span>
      <span>Generated with react-native-nitro-html-pdf</span>
    </div>
  </body>
</html>`;

export const buildClinicalReportHtml = (pageSize: PageSize) => `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <style>${baseStyles}</style>
  </head>
  <body>
    <div class="page">
      <div class="hero">
        <div>
          <span class="eyebrow">${pageLabel(pageSize)}</span>
          <h1>Cardiopulmonary Clinical Assessment</h1>
          <p>
            This sample demonstrates the kind of structured, multi-section document teams usually export for sharing:
            a summary, measured values, interpretation blocks, timelines, and a stable layout across multiple pages.
          </p>
        </div>
        <div class="hero-panel">
          <div>
            <div class="label">risk tier</div>
            <div class="big">02</div>
          </div>
          <div class="sub">
            Mild rhythm variability detected. Follow-up recommended within 14 days with comparative auscultation and a
            repeat waveform capture.
          </div>
        </div>
      </div>

      <div class="stats">
        <div class="stat">
          <div class="value">128 bpm</div>
          <div class="meta">Resting heart rate averaged across the final clean window.</div>
        </div>
        <div class="stat">
          <div class="value">0.82</div>
          <div class="meta">Signal confidence score after motion and clipping removal.</div>
        </div>
        <div class="stat">
          <div class="value">94%</div>
          <div class="meta">Stable waveform coverage retained after automatic filtering.</div>
        </div>
        <div class="stat">
          <div class="value">7.6 / 10</div>
          <div class="meta">Follow-up priority combining symptoms, age, and acoustic findings.</div>
        </div>
      </div>

      <div class="section">
        <h2>Clinical Summary</h2>
        <div class="summary-grid">
          <div class="summary-card">
            <h3>Primary Impression</h3>
            <p>
              Sinus rhythm remains present, though the recording captures a repeatable systolic emphasis with mild
              respiratory noise. No emergency signature is visible in this sample.
            </p>
          </div>
          <div class="summary-card">
            <h3>Recommended Action</h3>
            <p>
              Review with repeat capture after rest, compare against prior baseline, and escalate to imaging only if
              the murmur grade trend persists or symptom burden increases.
            </p>
          </div>
        </div>
        <div class="tag-row">
          <span class="tag">Stable rhythm</span>
          <span class="tag warn">Murmur trend review</span>
          <span class="tag">Follow-up window: 14 days</span>
        </div>
      </div>

      <div class="section">
        <h2>Waveform and Trend</h2>
        <div class="media-grid">
          <div>
            <img class="chart" src="${waveformSvg}" alt="Waveform chart" />
            <div class="footer-note">
              The waveform block is embedded as SVG to mimic a chart export while keeping the PDF vector-friendly.
            </div>
          </div>
          <div>
            <img class="chart" src="${trendSvg}" alt="Trend chart" />
            <div class="footer-note">
              Trend cards like this are a good way to validate SVG, rounded containers, and color fidelity on both
              Android and iOS.
            </div>
          </div>
        </div>
      </div>

      <div class="section">
        <h2>Measured Findings</h2>
        <table class="table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Finding</th>
              <th>Confidence</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Rhythm</td>
              <td>Predominantly sinus rhythm with mild interval spread</td>
              <td class="rating">High</td>
              <td>No abrupt discontinuity detected in the clean segment.</td>
            </tr>
            <tr>
              <td>Murmur</td>
              <td>Soft systolic emphasis at left apical position</td>
              <td class="rating">Moderate</td>
              <td>Recommend comparative capture with reduced room noise.</td>
            </tr>
            <tr>
              <td>Respiration</td>
              <td>Intermittent surface noise during late inspiration</td>
              <td class="rating">Moderate</td>
              <td>Does not obscure full interpretation, but narrows margin.</td>
            </tr>
            <tr>
              <td>Urgency</td>
              <td>Routine follow-up recommended</td>
              <td class="rating">High</td>
              <td>No acute instability marker in this export sample.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="section page-break">
        <h2>Follow-up Plan</h2>
        <ul class="bullet-list">
          <li>Repeat auscultation after 10 minutes of rest using the same body position and device placement.</li>
          <li>Capture a second sample with reduced handling noise to improve comparison confidence.</li>
          <li>Log symptom observations including tolerance, cough frequency, and nighttime restlessness.</li>
          <li>Escalate to imaging only if symptom load increases or the murmur grade rises on repeat recordings.</li>
        </ul>

        <div class="spec-grid">
          <div class="spec">
            <div class="k">Sample duration</div>
            <div class="v">48 seconds</div>
          </div>
          <div class="spec">
            <div class="k">Analysis window retained</div>
            <div class="v">39.2 seconds</div>
          </div>
          <div class="spec">
            <div class="k">Device profile</div>
            <div class="v">LD series / 4 kHz</div>
          </div>
          <div class="spec">
            <div class="k">Review mode</div>
            <div class="v">AI assisted</div>
          </div>
        </div>

        <div class="footer-note">
          This second page exists on purpose. It gives contributors a fast way to validate pagination, repeated headers
          and footers, and page number placement without needing to prepare custom data.
        </div>
      </div>
    </div>
  </body>
</html>`;

export const buildExecutiveSummaryHtml = (pageSize: PageSize) => `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <style>${baseStyles}</style>
  </head>
  <body>
    <div class="page">
      <div class="hero">
        <div>
          <span class="eyebrow">${pageLabel(pageSize)}</span>
          <h1>Release Readiness Summary</h1>
          <p>
            A tighter one-page sample for export workflows that need strong typography, minimal chrome, and compact
            narrative structure.
          </p>
        </div>
        <div class="hero-panel">
          <div>
            <div class="label">delivery window</div>
            <div class="big">48h</div>
          </div>
          <div class="sub">No backend dependency required. Local generation keeps the export path available offline.</div>
        </div>
      </div>

      <div class="section">
        <h2>Why this preset exists</h2>
        <div class="summary-grid">
          <div class="summary-card">
            <h3>Great for sharing</h3>
            <p>Produces a polished brief that reads like a handoff memo rather than a raw system dump.</p>
          </div>
          <div class="summary-card">
            <h3>Good for layout testing</h3>
            <p>Useful when you want to validate typography, spacing, and footers without forcing extra pages.</p>
          </div>
        </div>
      </div>

      <div class="section">
        <h2>Key capabilities</h2>
        <table class="table">
          <thead>
            <tr>
              <th>Capability</th>
              <th>What to inspect</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Header and footer rendering</td>
              <td>Check for clipping, vertical spacing, and visual consistency across iOS and Android.</td>
            </tr>
            <tr>
              <td>Page number placement</td>
              <td>Confirm the page number baseline stays clear of the footer band and remains centered.</td>
            </tr>
            <tr>
              <td>Fine typography</td>
              <td>Use this to spot line-height regressions, text truncation, and margin mismatch quickly.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </body>
</html>`;

export const buildSpecSheetHtml = (_pageSize: PageSize) => `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <style>${baseStyles}</style>
  </head>
  <body>
    <div class="page">
      <div class="hero">
        <div>
          <span class="eyebrow">Custom width × height</span>
          <h1>Portable Device Spec Sheet</h1>
          <p>
            This preset exists to validate custom page dimensions end to end. It is intentionally not tied to a
            standard paper size.
          </p>
        </div>
        <div class="hero-panel">
          <div>
            <div class="label">format</div>
            <div class="big">540 × 860</div>
          </div>
          <div class="sub">Useful for device sleeves, branded handouts, or narrow report exports.</div>
        </div>
      </div>

      <div class="section">
        <h2>Core specifications</h2>
        <div class="spec-grid">
          <div class="spec">
            <div class="k">Sampling rate</div>
            <div class="v">4 kHz</div>
          </div>
          <div class="spec">
            <div class="k">Battery target</div>
            <div class="v">10 hours</div>
          </div>
          <div class="spec">
            <div class="k">Export mode</div>
            <div class="v">On-device PDF</div>
          </div>
          <div class="spec">
            <div class="k">Packaging layout</div>
            <div class="v">Narrow vertical</div>
          </div>
        </div>
      </div>

      <div class="section">
        <h2>Validation checklist</h2>
        <ul class="bullet-list">
          <li>Confirm custom dimensions affect page layout instead of silently falling back to a default paper size.</li>
          <li>Check header spacing and footer alignment on a non-standard canvas.</li>
          <li>Verify text does not shift or reflow unexpectedly when the printable area becomes narrower.</li>
        </ul>
      </div>
    </div>
  </body>
</html>`;
