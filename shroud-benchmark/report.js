'use strict';

/**
 * Page controller for /shroud-benchmark/ (Direction C: Editorial Quad).
 * Populates all charts, tables, interactive crosshairs, disclosures, and
 * scroll-spy navigation strictly from window.SHROUD_BENCHMARK_DATA.
 */
(function () {
  const DATA = window.SHROUD_BENCHMARK_DATA;
  const { AXIS_CONFIGS, renderParetoPlot, renderEuMatrix, renderStressChart, fmtSec, fmtGb, esc } = window.ShroudCharts;
  if (!DATA) return;

  const state = {
    quadAxis: 'memory',
    modeByAxis: {
      memory: 'span',
      latency: 'span',
      precision: 'precision',
      legal: 'span',
      quasi: 'span'
    },
    showCi: false,
    activeModelId: 'shroud_default',
    euMetric: 'span',
    euActiveModelId: 'shroud_deepscan',
    quasiActiveModelId: 'shroud_deepscan_domain'
  };

  function getModel(id) {
    return DATA.models.find(m => m.id === id) || DATA.models[0];
  }

  function formatCi(ci, isF1) {
    if (!ci) return '';
    if (isF1) return ` (95% CI ${(ci[0] / 100).toFixed(3)}–${(ci[1] / 100).toFixed(3)})`;
    return ` (95% CI ${ci[0].toFixed(1)}–${ci[1].toFixed(1)}%)`;
  }

  /* ── 1. 2×2 Editorial Quad ─────────────────────────────────────────────── */
  function renderQuad() {
    const grid = document.getElementById('pareto-quad');
    if (!grid) return;

    const quadAxes = ['memory', 'latency', 'precision', 'legal'];
    grid.innerHTML = quadAxes.map(axisId => {
      const cfg = AXIS_CONFIGS[axisId];
      const active = state.quadAxis === axisId;
      const mode = state.modeByAxis[axisId];
      const svg = renderParetoPlot(DATA, { axisId, mode, mini: true });
      return `
        <button type="button"
                class="quad-card"
                data-quad-axis="${axisId}"
                aria-pressed="${active}">
          <div class="quad-card-head">
            <span class="quad-card-title"><span class="quad-num">${cfg.num}</span> ${esc(cfg.title)}</span>
            <span class="quad-card-cue">${active ? 'Inspecting ↓' : 'Inspect →'}</span>
          </div>
          <div class="quad-card-plot">${svg}</div>
          <p class="quad-card-note">${esc(cfg.quadCaption)}</p>
        </button>
      `;
    }).join('');

    grid.querySelectorAll('[data-quad-axis]').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextAxis = btn.getAttribute('data-quad-axis');
        const changed = nextAxis !== state.quadAxis;
        state.quadAxis = nextAxis;
        renderQuad();
        renderDeepDive();
        if (changed) {
          const stage = document.getElementById('deep-dive-stage');
          if (stage) {
            const rect = stage.getBoundingClientRect();
            if (rect.top > window.innerHeight * 0.72) {
              stage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
          }
        }
      });
    });
  }

  /* ── 2. Full Interactive Deep-Dive Stage ───────────────────────────────── */
  function renderSpecimenBar(el, modelId, axisId) {
    const m = getModel(modelId);
    const mode = state.modeByAxis[axisId] || 'span';
    const isShroud = m.group === 'shroud';

    let statsHtml = '';
    if (axisId === 'legal') {
      statsHtml = `
        <span>TAB Span <strong>${m.tab.spanRecall.toFixed(1)}%</strong></span>
        <span>TAB Char <strong>${m.tab.charRecall.toFixed(1)}%</strong></span>
        <span>NO_MASK FP <strong>${m.tab.noMaskFp.toFixed(1)}%</strong></span>
        <span>TAB F1 <strong>${m.tab.charF1.toFixed(3)}</strong></span>
      `;
    } else if (axisId === 'quasi') {
      statsHtml = `
        <span>Quasi Span <strong>${m.track2.spanRecall.toFixed(1)}%</strong></span>
        <span>Quasi Char <strong>${m.track2.charRecall.toFixed(1)}%</strong></span>
        <span>Combined F1 <strong>${m.track2.combinedF1.toFixed(3)}</strong></span>
        <span>Peak RSS <strong>${fmtGb(m.cpu.peakRssMb)}</strong></span>
      `;
    } else if (axisId === 'precision') {
      statsHtml = `
        <span>Char Recall <strong>${m.track1.charRecall.toFixed(1)}%</strong></span>
        <span>Char Prec <strong>${m.track1.charPrecision.toFixed(1)}%</strong></span>
        <span>Char F1 <strong>${m.track1.charF1.toFixed(3)}</strong></span>
        <span>Overmask <strong>${m.track1.overmasking.toFixed(2)}%</strong></span>
      `;
    } else {
      const ciStr = mode === 'span'
        ? formatCi(m.track1.spanRecallCi, false)
        : mode === 'char'
          ? formatCi(m.track1.charRecallCi, false)
          : formatCi(m.track1.charF1Ci, true);
      statsHtml = `
        <span>Peak RSS <strong>${fmtGb(m.cpu.peakRssMb)}</strong></span>
        <span>CPU <strong>${fmtSec(m.cpu.avgSec)}</strong> (${m.cpu.pagesPerMin.toFixed(0)} pg/m)</span>
        <span>Span <strong>${m.track1.spanRecall.toFixed(1)}%</strong></span>
        <span>Char <strong>${m.track1.charRecall.toFixed(1)}%</strong></span>
        <span>F1 <strong>${m.track1.charF1.toFixed(3)}</strong>${esc(ciStr)}</span>
      `;
    }

    const sourceLink = m.repoUrl
      ? `<a class="specimen-link" href="${esc(m.repoUrl)}" target="_blank" rel="noopener noreferrer">${esc(m.repoLabel)}${m.revision ? ' @ ' + esc(m.revision) : ''} ↗</a>`
      : `<span class="specimen-meta">${esc(m.footprint)} · ${esc(m.license)}</span>`;

    el.innerHTML = `
      <div class="specimen-identity">
        <span class="specimen-dot ${isShroud ? 'is-shroud' : 'is-base'}" aria-hidden="true"></span>
        <div>
          <strong class="specimen-name">${esc(m.name)}</strong>
          <span class="specimen-summary">${esc(m.summary)}</span>
        </div>
      </div>
      <div class="specimen-right">
        <div class="specimen-metrics">${statsHtml}</div>
        <div class="specimen-source">${sourceLink}</div>
      </div>
    `;
  }

  function wireInteractiveSvg(container, axisId, readoutEl, stateKey) {
    const svg = container.querySelector('svg');
    if (!svg) return;
    const vx = svg.querySelector('[data-cx-v]');
    const hx = svg.querySelector('[data-cx-h]');

    function setActive(modelId) {
      state[stateKey] = modelId;
      svg.querySelectorAll('.chart-point').forEach(g => {
        const match = g.getAttribute('data-model') === modelId;
        g.classList.toggle('is-active', match);
        if (match && vx && hx) {
          const px = g.getAttribute('data-px');
          const py = g.getAttribute('data-py');
          vx.setAttribute('x1', px);
          vx.setAttribute('x2', px);
          hx.setAttribute('y1', py);
          hx.setAttribute('y2', py);
        }
      });
      svg.querySelectorAll('[data-label-for]').forEach(t => {
        t.classList.toggle('is-active', t.getAttribute('data-label-for') === modelId);
      });
      svg.querySelectorAll('[data-leader-for]').forEach(l => {
        l.classList.toggle('is-active', l.getAttribute('data-leader-for') === modelId);
      });
      renderSpecimenBar(readoutEl, modelId, axisId);
    }

    svg.querySelectorAll('.chart-point[data-model]').forEach(g => {
      const id = g.getAttribute('data-model');
      g.addEventListener('mouseenter', () => setActive(id));
      g.addEventListener('focus', () => setActive(id));
      g.addEventListener('click', () => setActive(id));
      g.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setActive(id);
        }
      });
    });

    renderSpecimenBar(readoutEl, state[stateKey], axisId);
  }

  function renderDeepDive() {
    const axisId = state.quadAxis;
    const cfg = AXIS_CONFIGS[axisId];
    const mode = state.modeByAxis[axisId];

    const titleEl = document.getElementById('deep-dive-title');
    const deltaEl = document.getElementById('deep-dive-delta');
    const controlsEl = document.getElementById('deep-dive-controls');
    const plotEl = document.getElementById('deep-dive-plot');
    const readoutEl = document.getElementById('deep-dive-readout');

    if (!plotEl) return;
    titleEl.textContent = `${cfg.num} · ${cfg.title}`;
    deltaEl.textContent = cfg.delta;

    // Mode toggle buttons + 95% CI toggle
    const modeBtns = cfg.modes.map(m => `
      <button type="button" data-mode="${m.id}" aria-pressed="${mode === m.id}">${esc(m.label)}</button>
    `).join('');
    const ciBtn = cfg.hasCi
      ? `<button type="button" class="ci-toggle" data-toggle-ci aria-pressed="${state.showCi}">95% CI whiskers</button>`
      : '';

    controlsEl.innerHTML = `<div class="control-row" role="group" aria-label="Chart metric controls">${modeBtns}${ciBtn}</div>`;

    controlsEl.querySelectorAll('[data-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.modeByAxis[axisId] = btn.getAttribute('data-mode');
        renderQuad();
        renderDeepDive();
      });
    });
    const ciToggle = controlsEl.querySelector('[data-toggle-ci]');
    if (ciToggle) {
      ciToggle.addEventListener('click', () => {
        state.showCi = !state.showCi;
        renderDeepDive();
        renderQuasiStage();
      });
    }

    plotEl.innerHTML = renderParetoPlot(DATA, {
      axisId,
      mode,
      showCi: state.showCi,
      activeId: state.activeModelId,
      mini: false
    });
    wireInteractiveSvg(plotEl, axisId, readoutEl, 'activeModelId');
  }

  /* ── 3. EU Multilingual Matrix & Quasi-Identifier Stage ────────────────── */
  function renderEuReadout(el, modelId) {
    const m = getModel(modelId);
    const isShroud = m.group === 'shroud';
    const langs = ['IT', 'DE', 'FR', 'ES', 'EN'];
    const items = langs.map(code => {
      const d = m.gretel.byLang[code];
      const v = state.euMetric === 'span' ? d.spanRecall : d.charRecall;
      return `<span>${code} <strong>${v.toFixed(1)}%</strong></span>`;
    }).join('');
    const src = m.repoUrl
      ? `<a class="specimen-link" href="${esc(m.repoUrl)}" target="_blank" rel="noopener noreferrer">${esc(m.repoLabel)} ↗</a>`
      : `<span class="specimen-meta">${esc(m.footprint)} · 5 EU languages in one bundle</span>`;
    el.innerHTML = `
      <div class="specimen-identity">
        <span class="specimen-dot ${isShroud ? 'is-shroud' : 'is-base'}" aria-hidden="true"></span>
        <div>
          <strong class="specimen-name">${esc(m.name)}</strong>
          <span class="specimen-summary">Gretel EU Finance (${state.euMetric === 'span' ? 'Span' : 'Char'} Recall · overall F1 ${m.gretel.charF1.toFixed(3)})</span>
        </div>
      </div>
      <div class="specimen-right">
        <div class="specimen-metrics">${items}</div>
        <div class="specimen-source">${src}</div>
      </div>
    `;
  }

  function renderEuStage() {
    const plotEl = document.getElementById('eu-matrix-plot');
    const readoutEl = document.getElementById('eu-matrix-readout');
    const controlsEl = document.getElementById('eu-matrix-controls');
    if (!plotEl) return;

    controlsEl.innerHTML = `
      <div class="control-row" role="group" aria-label="EU Multilingual metric">
        <button type="button" data-eu-metric="span" aria-pressed="${state.euMetric === 'span'}">Span Recall</button>
        <button type="button" data-eu-metric="char" aria-pressed="${state.euMetric === 'char'}">Char Recall</button>
      </div>
    `;
    controlsEl.querySelectorAll('[data-eu-metric]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.euMetric = btn.getAttribute('data-eu-metric');
        renderEuStage();
      });
    });

    plotEl.innerHTML = renderEuMatrix(DATA, {
      metric: state.euMetric,
      activeId: state.euActiveModelId
    });

    const svg = plotEl.querySelector('svg');
    function setEuActive(id) {
      state.euActiveModelId = id;
      svg.querySelectorAll('[data-eu-model]').forEach(g => {
        g.classList.toggle('is-active', g.getAttribute('data-eu-model') === id);
      });
      renderEuReadout(readoutEl, id);
    }
    svg.querySelectorAll('[data-eu-model]').forEach(g => {
      const id = g.getAttribute('data-eu-model');
      g.addEventListener('mouseenter', () => setEuActive(id));
      g.addEventListener('focus', () => setEuActive(id));
      g.addEventListener('click', () => setEuActive(id));
    });
    renderEuReadout(readoutEl, state.euActiveModelId);
  }

  function renderQuasiStage() {
    const plotEl = document.getElementById('quasi-plot');
    const readoutEl = document.getElementById('quasi-readout');
    const controlsEl = document.getElementById('quasi-controls');
    if (!plotEl) return;

    const mode = state.modeByAxis.quasi;
    controlsEl.innerHTML = `
      <div class="control-row" role="group" aria-label="Track 2 Quasi metric">
        <button type="button" data-quasi-mode="span" aria-pressed="${mode === 'span'}">Quasi Span Recall</button>
        <button type="button" data-quasi-mode="char" aria-pressed="${mode === 'char'}">Quasi Char Recall</button>
        <button type="button" class="ci-toggle" data-quasi-ci aria-pressed="${state.showCi}">95% CI whiskers</button>
      </div>
    `;
    controlsEl.querySelectorAll('[data-quasi-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.modeByAxis.quasi = btn.getAttribute('data-quasi-mode');
        renderQuasiStage();
      });
    });
    controlsEl.querySelector('[data-quasi-ci]').addEventListener('click', () => {
      state.showCi = !state.showCi;
      renderDeepDive();
      renderQuasiStage();
    });

    plotEl.innerHTML = renderParetoPlot(DATA, {
      axisId: 'quasi',
      mode,
      showCi: state.showCi,
      activeId: state.quasiActiveModelId,
      mini: false
    });
    wireInteractiveSvg(plotEl, 'quasi', readoutEl, 'quasiActiveModelId');
  }

  /* ── 4. Data-Driven Tables & Disclosures ───────────────────────────────── */
  function renderScorecardTable() {
    const el = document.getElementById('full-scorecard-table');
    if (!el) return;
    const rows = DATA.models.map(m => {
      const cls = m.group === 'shroud' ? ' class="is-shroud-row"' : '';
      const src = m.repoUrl
        ? `<a href="${esc(m.repoUrl)}" target="_blank" rel="noopener noreferrer">${esc(m.repoLabel)} ↗</a>`
        : `<span class="table-muted">${esc(m.footprint)}</span>`;
      const spanHalf = m.track1.spanRecallCi ? ((m.track1.spanRecallCi[1] - m.track1.spanRecallCi[0]) / 2).toFixed(1) : null;
      const f1Half = m.track1.charF1Ci ? ((m.track1.charF1Ci[1] - m.track1.charF1Ci[0]) / 200).toFixed(3) : null;
      return `
        <tr${cls}>
          <th scope="row">${esc(m.name)}</th>
          <td class="num">${m.track1.spanRecall.toFixed(2)}%${spanHalf ? ` <span class="ci-txt">±${spanHalf}</span>` : ''}</td>
          <td class="num">${m.track1.charRecall.toFixed(2)}%</td>
          <td class="num">${m.track1.charPrecision.toFixed(2)}%</td>
          <td class="num"><strong>${m.track1.charF1.toFixed(4)}</strong>${f1Half ? ` <span class="ci-txt">±${f1Half}</span>` : ''}</td>
          <td class="num">${m.track1.overmasking.toFixed(2)}%</td>
          <td class="num">${fmtGb(m.cpu.peakRssMb)}</td>
          <td class="num">${fmtSec(m.cpu.avgSec)}</td>
          <td class="num">${m.cpu.pagesPerMin.toFixed(0)}</td>
          <td>${src}</td>
        </tr>
      `;
    }).join('');

    el.innerHTML = `
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th scope="col">Model</th>
              <th scope="col" class="num">Span Rec ↑</th>
              <th scope="col" class="num">Char Rec ↑</th>
              <th scope="col" class="num">Char Prec ↑</th>
              <th scope="col" class="num">Char F1 ↑</th>
              <th scope="col" class="num">Overmask ↓</th>
              <th scope="col" class="num">Peak RSS ↓</th>
              <th scope="col" class="num">CPU Avg ↓</th>
              <th scope="col" class="num">pg/min ↑</th>
              <th scope="col">Source / Footprint</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <p class="table-footnote">
        Track 1 Direct PII across ${DATA.meta.scoredDocs.toLocaleString()} scored public documents (${DATA.meta.directSpansScored.toLocaleString()} gold spans); 95% CIs via ${DATA.meta.bootstrapResamples.toLocaleString()} document-level bootstrap resamples. CPU latency &amp; peak RSS measured on the stratified ${DATA.meta.cpuBenchDocs}-doc slice (${DATA.meta.cpuBenchThreads} threads, single-process, zero GPU). Single-language Presidio reference (EN only): ${fmtGb(DATA.presidioSingleLangRef.peakRssMb)} peak RSS, ${fmtSec(DATA.presidioSingleLangRef.avgSec)}/doc.
      </p>
    `;
  }

  function renderNemotronTable() {
    const el = document.getElementById('nemotron-ablation-table');
    if (!el) return;
    const rows = DATA.models.map(m => {
      const cls = m.group === 'shroud' ? ' class="is-shroud-row"' : '';
      return `
        <tr${cls}>
          <th scope="row">${esc(m.name)}</th>
          <td class="num">${m.nemotron.exclUrlSpanRecall.toFixed(2)}%</td>
          <td class="num">${m.nemotron.exclUrlCharRecall.toFixed(2)}%</td>
          <td class="num">${m.nemotron.exclUrlCharPrecision.toFixed(2)}%</td>
          <td class="num"><strong>${m.nemotron.exclUrlCharF1.toFixed(4)}</strong></td>
        </tr>
      `;
    }).join('');
    el.innerHTML = `
      <p class="disclosure-lead">
        In NVIDIA Nemotron-PII, 127 of 190 missed <code>url</code> spans in Shroud are public websites (<code>traveladvisory.gov</code>, <code>help.verizon.com</code>, <code>salesforce.com</code>) that Shroud intentionally preserves. Excluding public website URLs (moving <code>url</code> to neutral) isolates personal PII accuracy:
      </p>
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th scope="col">Model</th>
              <th scope="col" class="num">Span Rec (excl. URL) ↑</th>
              <th scope="col" class="num">Char Rec (excl. URL) ↑</th>
              <th scope="col" class="num">Char Precision ↑</th>
              <th scope="col" class="num">Char F1 ↑</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  }

  function renderCategoryTables() {
    const el = document.getElementById('category-breakdown-tables');
    if (!el) return;
    const t1Cats = [
      ['person', 'Person'],
      ['address', 'Address'],
      ['email', 'Email'],
      ['phone', 'Phone'],
      ['url_ip', 'URL/IP'],
      ['dob', 'DOB'],
      ['account_tax_id', 'Acct/Tax ID'],
      ['secret', 'Secret']
    ];
    const t1Rows = DATA.models.map(m => {
      const cls = m.group === 'shroud' ? ' class="is-shroud-row"' : '';
      const cells = t1Cats.map(([k]) => `<td class="num">${m.track1.byCategory[k].spanRecall.toFixed(1)}%</td>`).join('');
      return `<tr${cls}><th scope="row">${esc(m.short)}</th>${cells}</tr>`;
    }).join('');

    const t2Cats = [
      ['organization', 'Org'],
      ['job_title', 'Job Title'],
      ['case_code', 'Case Code'],
      ['amount', 'Amount']
    ];
    const t2Rows = DATA.models.map(m => {
      const cls = m.group === 'shroud' ? ' class="is-shroud-row"' : '';
      const cells = t2Cats.map(([k]) => `<td class="num">${m.track2.byCategory[k].spanRecall.toFixed(1)}%</td>`).join('');
      return `<tr${cls}><th scope="row">${esc(m.short)}</th><td class="num"><strong>${m.track2.spanRecall.toFixed(1)}%</strong></td><td class="num">${m.track2.charRecall.toFixed(1)}%</td>${cells}<td class="num">${m.track2.combinedF1.toFixed(4)}</td></tr>`;
    }).join('');

    el.innerHTML = `
      <h4 class="table-subhead">Track 1 Direct PII: Complete Span Recall by Category</h4>
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr><th scope="col">Model</th>${t1Cats.map(([, l]) => `<th scope="col" class="num">${l}</th>`).join('')}</tr>
          </thead>
          <tbody>${t1Rows}</tbody>
        </table>
      </div>
      <h4 class="table-subhead">Track 2 GDPR Quasi-Identifiers: Span Recall &amp; Combined F1</h4>
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th scope="col">Model</th>
              <th scope="col" class="num">Quasi Span ↑</th>
              <th scope="col" class="num">Quasi Char ↑</th>
              ${t2Cats.map(([, l]) => `<th scope="col" class="num">${l}</th>`).join('')}
              <th scope="col" class="num">Combined F1 ↑</th>
            </tr>
          </thead>
          <tbody>${t2Rows}</tbody>
        </table>
      </div>
      <p class="table-footnote">
        Note: Protegrity-PII achieves the highest Combined Direct+Quasi Char F1 (0.7126) due to broad 69-class coverage on English Nemotron-PII, while Shroud Deep-Scan + Presets leads all 11 systems on Track 2 Quasi-Identifier recall (59.04% span / 69.09% char).
      </p>
    `;
  }

  function renderStressSection() {
    const plotEl = document.getElementById('stress-chart-slot');
    const tableEl = document.getElementById('stress-table-slot');
    if (!plotEl || !tableEl) return;

    plotEl.innerHTML = renderStressChart(DATA.stressSuite);
    const rows = DATA.stressSuite.systems.map(s => {
      const cls = s.group === 'shroud' ? ' class="is-shroud-row"' : '';
      const t = s.tiers2to5;
      return `
        <tr${cls}>
          <th scope="row">${esc(s.name)}</th>
          <td class="num">${t.spanRecall.toFixed(2)}%</td>
          <td class="num">${t.charRecall.toFixed(2)}%</td>
          <td class="num">${t.charLeakage.toFixed(2)}%</td>
          <td class="num">${t.leakFreeDocs.toFixed(1)}%</td>
          <td class="num"><strong>${t.charF1.toFixed(4)}</strong></td>
          <td class="num">${s.messyDirectId.spanRecall.toFixed(2)}%</td>
        </tr>
      `;
    }).join('');

    tableEl.innerHTML = `
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th scope="col">System</th>
              <th scope="col" class="num">Tiers 2–5 Span ↑</th>
              <th scope="col" class="num">Char Rec ↑</th>
              <th scope="col" class="num">Char Leak ↓</th>
              <th scope="col" class="num">Leak-Free Docs ↑</th>
              <th scope="col" class="num">Char F1 ↑</th>
              <th scope="col" class="num">Messy Direct-ID ↑</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <p class="table-footnote">
        Clean 193-document aggregate across Tiers 2–5 (3,994 canonical spans; 5 languages: EN, IT, ES, FR, DE). Two disclosures: (1) legacy Tier 1 synthetic emails/URLs used RFC 2606 <code>.invalid</code> placeholder domains that Shroud intentionally ignores to avoid false alarms on technical docs; (2) Tier 5 operational timeline dates (CI deadlines, billing cycles) are separated via the unambiguous <code>Messy Direct-ID</code> column above.
      </p>
    `;
  }

  function renderSourcesList() {
    const dsEl = document.getElementById('datasets-table-slot');
    const modEl = document.getElementById('baselines-table-slot');
    if (dsEl) {
      dsEl.innerHTML = `
        <div class="table-scroll">
          <table class="data-table is-wrap">
            <thead>
              <tr>
                <th scope="col">Public Dataset</th>
                <th scope="col" class="num">Docs</th>
                <th scope="col">Languages</th>
                <th scope="col">License</th>
                <th scope="col">Pinned Revision</th>
              </tr>
            </thead>
            <tbody>
              ${DATA.datasets.map(ds => `
                <tr>
                  <th scope="row"><a href="${esc(ds.url)}" target="_blank" rel="noopener noreferrer">${esc(ds.name)} ↗</a></th>
                  <td class="num">${ds.scoredDocs}</td>
                  <td>${esc(ds.languages)}</td>
                  <td><code>${esc(ds.license)}</code></td>
                  <td><code>${esc(ds.revision)}</code></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    }
    if (modEl) {
      const baselines = DATA.models.filter(m => m.group !== 'shroud');
      modEl.innerHTML = `
        <div class="table-scroll">
          <table class="data-table is-wrap">
            <thead>
              <tr>
                <th scope="col">Baseline Model</th>
                <th scope="col">Upstream Repository</th>
                <th scope="col">License</th>
                <th scope="col">Pinned SHA / Spec</th>
              </tr>
            </thead>
            <tbody>
              ${baselines.map(m => `
                <tr>
                  <th scope="row">${esc(m.name)}</th>
                  <td><a href="${esc(m.repoUrl)}" target="_blank" rel="noopener noreferrer">${esc(m.repoLabel)} ↗</a></td>
                  <td><code>${esc(m.license)}</code></td>
                  <td><code>${esc(m.revision || m.footprint)}</code></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    }
  }

  /* ── 5. EU/GDPR Stage Tabs, Chamfered Disclosures & Scroll Spy ─────────── */
  function initEuTabs() {
    const tabs = document.querySelectorAll('[data-eu-tab]');
    const panelLangs = document.getElementById('eu-tab-languages');
    const panelQuasi = document.getElementById('eu-tab-quasi');
    if (!tabs.length || !panelLangs || !panelQuasi) return;

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-eu-tab');
        tabs.forEach(t => t.setAttribute('aria-selected', String(t === tab)));
        panelLangs.hidden = target !== 'languages';
        panelQuasi.hidden = target !== 'quasi';
      });
    });
  }

  function initDisclosures() {
    document.querySelectorAll('[data-project-disclosure]').forEach(button => {
      const panel = document.getElementById(button.getAttribute('aria-controls'));
      if (!panel) return;
      button.addEventListener('click', () => {
        const nextOpen = panel.hidden;
        panel.hidden = !nextOpen;
        button.setAttribute('aria-expanded', String(nextOpen));
      });
      panel.hidden = true;
      button.hidden = false;
    });
  }

  function initScrollSpy() {
    const index = document.querySelector('.section-index');
    if (!index) return;
    const entries = Array.from(index.querySelectorAll('a'), link => ({
      link,
      section: document.getElementById(link.hash.slice(1))
    })).filter(e => e.section);
    if (!entries.length) return;

    let current = entries[0];
    let pending = false;

    function update() {
      pending = false;
      const vh = document.documentElement.clientHeight;
      const atEnd = window.scrollY + vh >= document.documentElement.scrollHeight - 2;
      const line = Math.max(72, Math.min(vh * 0.25, 180));
      let next = entries[0];
      if (atEnd) {
        next = entries[entries.length - 1];
      } else {
        for (const e of entries) {
          if (e.section.getBoundingClientRect().top > line) break;
          next = e;
        }
      }
      if (next !== current) {
        current.link.removeAttribute('aria-current');
        next.link.setAttribute('aria-current', 'location');
        current = next;
      }
    }

    function schedule() {
      if (pending) return;
      pending = true;
      window.requestAnimationFrame(update);
    }

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();
  }

  /* ── Boot ──────────────────────────────────────────────────────────────── */
  renderQuad();
  renderDeepDive();
  renderEuStage();
  renderQuasiStage();
  renderScorecardTable();
  renderNemotronTable();
  renderCategoryTables();
  renderStressSection();
  renderSourcesList();
  initEuTabs();
  initDisclosures();
  initScrollSpy();

  document.querySelectorAll('[data-js-only]').forEach(el => { el.hidden = false; });
  document.querySelectorAll('[data-nojs-fallback]').forEach(el => { el.hidden = true; });
})();
