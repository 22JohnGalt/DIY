'use strict';

/**
 * Bespoke zero-dependency interactive SVG chart renderers for the DAIY Lab
 * Shroud PII Benchmark report.
 */
window.ShroudCharts = (function () {
  const { computePareto, placeLabels } = window.ShroudLayout;

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtSec(s) {
    if (s < 1) return Math.round(s * 1000) + ' ms';
    return s.toFixed(2) + ' s';
  }

  function fmtGb(mb) {
    return (mb / 1000).toFixed(2) + ' GB';
  }

  function markerShape(shape, x, y, r, fill, stroke, sw) {
    if (shape === 'diamond') {
      const d = r * 1.28;
      return `<polygon points="${x.toFixed(1)},${(y - d).toFixed(1)} ${(x + d).toFixed(1)},${y.toFixed(1)} ${x.toFixed(1)},${(y + d).toFixed(1)} ${(x - d).toFixed(1)},${y.toFixed(1)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />`;
    }
    if (shape === 'square') {
      const s = r * 1.66;
      return `<rect x="${(x - s / 2).toFixed(1)}" y="${(y - s / 2).toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />`;
    }
    if (shape === 'triangle') {
      const h = r * 1.24;
      return `<polygon points="${x.toFixed(1)},${(y - h).toFixed(1)} ${(x + h).toFixed(1)},${(y + h * 0.85).toFixed(1)} ${(x - h).toFixed(1)},${(y + h * 0.85).toFixed(1)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />`;
    }
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />`;
  }

  /**
   * Axis definitions for all 5 Pareto frontiers.
   * Every metric reads straight from the generated benchmark data object.
   */
  const AXIS_CONFIGS = {
    memory: {
      id: 'memory',
      num: '01',
      title: 'Peak RAM Frontier',
      shortTitle: 'Memory (RSS)',
      quadCaption: 'Fits 8 GB laptops (1.72–2.27 GB) vs. 4.3–4.6 GB baselines',
      delta: '2.5× less RAM than OpenAI bf16 · fits 8 GB laptops',
      modes: [
        { id: 'span', label: 'Span Recall' },
        { id: 'char', label: 'Char Recall' },
        { id: 'f1', label: 'Char F1' }
      ],
      hasCi: true,
      getSpec(mode) {
        return {
          xMin: 1050, xMax: 5000,
          yMin: mode === 'f1' ? 38 : 22,
          yMax: mode === 'f1' ? 84 : 96,
          lowerXBetter: true,
          logX: false,
          laptopZoneX: 2500,
          showPresidioRef: true,
          xLabel: 'Peak CPU RAM (GB) · lower is better ←',
          yLabel: mode === 'span' ? 'Direct-PII Span Recall (%)' : mode === 'char' ? 'Direct-PII Char Recall (%)' : 'Direct-PII Char F1 (%)',
          ticksX: [1500, 2000, 2500, 3500, 4500],
          ticksY: mode === 'f1' ? [45, 55, 65, 75] : [30, 50, 70, 90],
          fmtTickX: v => (v / 1000).toFixed(1) + ' GB',
          fmtTickY: v => mode === 'f1' ? '0.' + v : v + '%',
          xVal: d => d.cpu.peakRssMb,
          yVal: d => mode === 'span' ? d.track1.spanRecall : mode === 'char' ? d.track1.charRecall : d.track1.charF1Pct,
          yCi: d => mode === 'span' ? d.track1.spanRecallCi : mode === 'char' ? d.track1.charRecallCi : d.track1.charF1Ci,
          idealHint: '↖ Better (higher accuracy, less RAM)'
        };
      }
    },
    latency: {
      id: 'latency',
      num: '02',
      title: 'CPU Latency Frontier',
      shortTitle: 'CPU Latency',
      quadCaption: '10.3× faster than OpenAI Privacy Filter (bf16) on CPU',
      delta: '10.3× faster than OpenAI bf16 (Default) · 3.2× faster (Deep-Scan)',
      modes: [
        { id: 'span', label: 'Span Recall' },
        { id: 'char', label: 'Char Recall' },
        { id: 'f1', label: 'Char F1' }
      ],
      hasCi: true,
      getSpec(mode) {
        return {
          xMin: 0.022, xMax: 2.9,
          yMin: mode === 'f1' ? 38 : 22,
          yMax: mode === 'f1' ? 84 : 96,
          lowerXBetter: true,
          logX: true,
          xLabel: 'Avg CPU Latency (s/doc, log scale, 4 threads) · faster ←',
          yLabel: mode === 'span' ? 'Direct-PII Span Recall (%)' : mode === 'char' ? 'Direct-PII Char Recall (%)' : 'Direct-PII Char F1 (%)',
          ticksX: [0.03, 0.1, 0.2, 0.5, 1.0, 2.0],
          ticksY: mode === 'f1' ? [45, 55, 65, 75] : [30, 50, 70, 90],
          fmtTickX: v => v < 1 ? Math.round(v * 1000) + ' ms' : v.toFixed(0) + ' s',
          fmtTickY: v => mode === 'f1' ? '0.' + v : v + '%',
          xVal: d => d.cpu.avgSec,
          yVal: d => mode === 'span' ? d.track1.spanRecall : mode === 'char' ? d.track1.charRecall : d.track1.charF1Pct,
          yCi: d => mode === 'span' ? d.track1.spanRecallCi : mode === 'char' ? d.track1.charRecallCi : d.track1.charF1Ci,
          idealHint: '↖ Better (higher accuracy, faster CPU)'
        };
      }
    },
    precision: {
      id: 'precision',
      num: '03',
      title: 'Precision & Overmasking',
      shortTitle: 'Precision & F1',
      quadCaption: 'Catches sensitive data with only 1.2% collateral masking',
      delta: '#1 Track 1 Char F1 (0.771) at 1.22% non-entity overmasking',
      modes: [
        { id: 'precision', label: 'Precision (F1 contours)' },
        { id: 'overmask', label: 'Non-Entity Overmasking %' }
      ],
      hasCi: true,
      getSpec(mode) {
        if (mode === 'overmask') {
          return {
            xMin: 0, xMax: 8.8,
            yMin: 38, yMax: 92,
            lowerXBetter: true,
            logX: false,
            xLabel: 'Non-Entity Overmasking (%) · lower is better ←',
            yLabel: 'Direct-PII Char Recall (%)',
            ticksX: [0, 2, 4, 6, 8],
            ticksY: [45, 60, 75, 90],
            fmtTickX: v => v + '%',
            fmtTickY: v => v + '%',
            xVal: d => d.track1.overmasking,
            yVal: d => d.track1.charRecall,
            yCi: d => d.track1.charRecallCi,
            idealHint: '↖ Better (higher recall, less collateral masking)'
          };
        }
        return {
          xMin: 26, xMax: 94,
          yMin: 38, yMax: 92,
          lowerXBetter: false,
          logX: false,
          isoF1: [50, 60, 70, 75, 80],
          xLabel: 'Direct-PII Char Precision (%) · higher is better →',
          yLabel: 'Direct-PII Char Recall (%)',
          ticksX: [30, 50, 70, 90],
          ticksY: [45, 60, 75, 90],
          fmtTickX: v => v + '%',
          fmtTickY: v => v + '%',
          xVal: d => d.track1.charPrecision,
          yVal: d => d.track1.charRecall,
          yCi: d => d.track1.charRecallCi,
          idealHint: '↗ Better (high recall & precision)'
        };
      }
    },
    legal: {
      id: 'legal',
      num: '04',
      title: 'Real Legal TAB (ECHR)',
      shortTitle: 'Legal TAB',
      quadCaption: 'Masks private citizens while leaving courts & agencies intact',
      delta: 'Shroud Default #1 TAB F1 (0.821) · 4.75% public-agency FP',
      modes: [
        { id: 'span', label: 'Track 1 Direct (Span)' },
        { id: 'char', label: 'Track 1 Direct (Char)' },
        { id: 'official', label: 'Official TAB DIRECT' }
      ],
      hasCi: true,
      getSpec(mode) {
        return {
          xMin: 0, xMax: 92,
          yMin: -2, yMax: 103,
          lowerXBetter: true,
          logX: false,
          xLabel: 'NO_MASK Public-Agency False Positives (%) · lower is better ←',
          yLabel: mode === 'span'
            ? 'TAB Direct Span Recall (%)'
            : mode === 'char'
              ? 'TAB Direct Char Recall (%)'
              : 'TAB Official DIRECT Span Recall (%)',
          ticksX: [0, 20, 40, 60, 80],
          ticksY: [0, 25, 50, 75, 100],
          fmtTickX: v => v + '%',
          fmtTickY: v => v + '%',
          xVal: d => d.tab.noMaskFp,
          yVal: d => mode === 'span' ? d.tab.spanRecall : mode === 'char' ? d.tab.charRecall : d.tab.officialDirectSpan,
          yCi: d => mode === 'span' ? d.tab.spanRecallCi : mode === 'char' ? d.tab.charRecallCi : null,
          idealHint: '↖ Better (masks private people, preserves courts/agencies)'
        };
      }
    },
    quasi: {
      id: 'quasi',
      num: '05B',
      title: 'Track 2 GDPR Quasi-Identifiers vs. Peak RAM',
      shortTitle: 'GDPR Quasi-IDs',
      quadCaption: '59.0% span / 69.1% char quasi recall in 2.27 GB RAM',
      delta: '#1 Quasi-Identifier recall (59.0% span / 69.1% char) in 2.27 GB RSS',
      modes: [
        { id: 'span', label: 'Quasi Span Recall' },
        { id: 'char', label: 'Quasi Char Recall' }
      ],
      hasCi: true,
      getSpec(mode) {
        return {
          xMin: 1050, xMax: 5000,
          yMin: -2, yMax: 78,
          lowerXBetter: true,
          logX: false,
          laptopZoneX: 2500,
          xLabel: 'Peak CPU RAM (GB) · lower is better ←',
          yLabel: mode === 'span' ? 'Track 2 Quasi Span Recall (%)' : 'Track 2 Quasi Char Recall (%)',
          ticksX: [1500, 2000, 2500, 3500, 4500],
          ticksY: [0, 20, 40, 60, 75],
          fmtTickX: v => (v / 1000).toFixed(1) + ' GB',
          fmtTickY: v => v + '%',
          xVal: d => d.cpu.peakRssMb,
          yVal: d => mode === 'span' ? d.track2.spanRecall : d.track2.charRecall,
          yCi: d => mode === 'span' ? d.track2.spanRecallCi : d.track2.charRecallCi,
          idealHint: '↖ Better (higher quasi coverage, less RAM)'
        };
      }
    }
  };

  /**
   * Render a Pareto scatter plot (either minimalist quad mini-card or full
   * interactive deep-dive SVG) with mathematically collision-free labels.
   */
  function renderParetoPlot(data, opts) {
    const {
      axisId,
      mode,
      showCi = false,
      activeId = 'shroud_default',
      mini = false
    } = opts;

    const cfg = AXIS_CONFIGS[axisId];
    const spec = cfg.getSpec(mode);
    const W = mini ? 400 : 800;
    const H = mini ? 228 : 448;
    const pad = mini
      ? { t: 22, r: 18, b: 32, l: 42 }
      : { t: 36, r: 30, b: 56, l: 66 };
    const pw = W - pad.l - pad.r;
    const ph = H - pad.t - pad.b;

    const sx = v => {
      if (spec.logX) {
        const t = (Math.log10(v) - Math.log10(spec.xMin)) / (Math.log10(spec.xMax) - Math.log10(spec.xMin));
        return pad.l + t * pw;
      }
      return pad.l + ((v - spec.xMin) / (spec.xMax - spec.xMin)) * pw;
    };
    const sy = v => pad.t + ph - ((v - spec.yMin) / (spec.yMax - spec.yMin)) * ph;

    const pts = data.models.map(d => {
      const xVal = spec.xVal(d);
      const yVal = spec.yVal(d);
      const ci = spec.yCi ? spec.yCi(d) : null;
      return {
        d,
        id: d.id,
        xVal,
        yVal,
        x: sx(xVal),
        y: sy(yVal),
        ciLoY: ci ? sy(Math.max(spec.yMin, ci[0])) : null,
        ciHiY: ci ? sy(Math.min(spec.yMax, ci[1])) : null
      };
    });

    const frontier = computePareto(pts, spec.lowerXBetter);
    const frontierIds = new Set(frontier.map(f => f.id));

    // Pareto line segments for label collision penalty
    const paretoSegments = [];
    for (let i = 0; i < frontier.length - 1; i++) {
      paretoSegments.push({
        x1: frontier[i].x,
        y1: frontier[i].y,
        x2: frontier[i + 1].x,
        y2: frontier[i + 1].y
      });
    }

    // 1. Grid & axis ticks
    let gridSvg = '';
    for (const tx of spec.ticksX) {
      const x = sx(tx);
      gridSvg += `<line x1="${x.toFixed(1)}" y1="${pad.t}" x2="${x.toFixed(1)}" y2="${pad.t + ph}" class="chart-grid" />`;
      const tickLabel = mini
        ? (axisId === 'memory' || axisId === 'quasi' ? (tx / 1000).toFixed(1) + 'G' : spec.fmtTickX(tx).replace(' ', ''))
        : spec.fmtTickX(tx);
      gridSvg += `<text x="${x.toFixed(1)}" y="${pad.t + ph + (mini ? 17 : 21)}" text-anchor="middle" class="chart-tick${mini ? ' is-mini' : ''}">${esc(tickLabel)}</text>`;
    }
    for (const ty of spec.ticksY) {
      const y = sy(ty);
      gridSvg += `<line x1="${pad.l}" y1="${y.toFixed(1)}" x2="${pad.l + pw}" y2="${y.toFixed(1)}" class="chart-grid" />`;
      gridSvg += `<text x="${pad.l - 9}" y="${(y + 4).toFixed(1)}" text-anchor="end" class="chart-tick${mini ? ' is-mini' : ''}">${esc(spec.fmtTickY(ty))}</text>`;
    }

    // 2. Semantic regions & reference curves (strictly non-overlapping top header cues)
    let zonesSvg = '';
    if (spec.laptopZoneX) {
      const zx = sx(spec.laptopZoneX);
      zonesSvg += `<rect x="${pad.l}" y="${pad.t}" width="${(zx - pad.l).toFixed(1)}" height="${ph}" class="chart-safe-zone" />`;
      zonesSvg += `<line x1="${zx.toFixed(1)}" y1="${pad.t}" x2="${zx.toFixed(1)}" y2="${pad.t + ph}" class="chart-zone-rule" />`;
      if (!mini) {
        // Place laptop-zone label cleanly ABOVE the plot border so it never touches any point!
        zonesSvg += `<text x="${zx.toFixed(1)}" y="${pad.t - 11}" text-anchor="end" class="chart-zone-label">8 GB LAPTOP ZONE ≤ 2.5 GB</text>`;
      }
    }

    if (!mini && spec.idealHint) {
      zonesSvg += `<text x="${pad.l + pw}" y="${pad.t - 11}" text-anchor="end" class="chart-ideal-hint">${esc(spec.idealHint)}</text>`;
    }

    const extraObstacles = [];

    if (spec.isoF1) {
      for (const f1 of spec.isoF1) {
        const coords = [];
        for (let p = spec.xMin; p <= spec.xMax; p += 1.2) {
          const denom = 2 * p - f1;
          if (denom <= 0.1) continue;
          const r = (f1 * p) / denom;
          if (r >= spec.yMin && r <= spec.yMax) {
            coords.push([sx(p), sy(r)]);
          }
        }
        if (coords.length > 2) {
          const dStr = coords.map(c => `${c[0].toFixed(1)},${c[1].toFixed(1)}`).join(' ');
          zonesSvg += `<polyline points="${dStr}" class="chart-iso-line" />`;
          if (!mini) {
            // Pick a point near the right end of the iso-curve clear of all plotted data markers
            let anchorPt = coords[coords.length - 1];
            for (let ci = coords.length - 1; ci >= Math.floor(coords.length * 0.45); ci--) {
              const [cx, cy] = coords[ci];
              const lx = cx - 4;
              const ly = cy - 6;
              const clear = pts.every(p => Math.hypot(p.x - (lx - 24), p.y - ly) > 36 && Math.hypot(p.x - lx, p.y - ly) > 28);
              if (clear) {
                anchorPt = [cx, cy];
                break;
              }
            }
            const lx = anchorPt[0] - 4;
            const ly = anchorPt[1] - 6;
            zonesSvg += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="end" class="chart-iso-label">F1 0.${f1}</text>`;
            extraObstacles.push({ x1: lx - 54, y1: ly - 13, x2: lx + 4, y2: ly + 4 });
          }
        }
      }
    }

    // Presidio 1-lang reference ghost marker (full memory chart only)
    let presRefSvg = '';
    const labelCandidates = [];

    if (!mini && spec.showPresidioRef && data.presidioSingleLangRef) {
      const presPt = pts.find(p => p.id === 'presidio_eu');
      if (presPt) {
        const refX = sx(data.presidioSingleLangRef.peakRssMb);
        const refY = presPt.y;
        presRefSvg += `
          <line x1="${(refX + 5).toFixed(1)}" y1="${refY.toFixed(1)}" x2="${(presPt.x - 8).toFixed(1)}" y2="${refY.toFixed(1)}" class="chart-ref-link" />
          <circle cx="${refX.toFixed(1)}" cy="${refY.toFixed(1)}" r="4" class="chart-ref-dot" />
        `;
        labelCandidates.push({
          id: '__presidio_1lang__',
          x: refX,
          y: refY,
          r: 5,
          text: 'Presidio (1 lang · 1.23 GB)',
          priority: 20,
          preferSide: 'bottom',
          isRef: true
        });
      }
    }

    // 3. Build obstacle list & label candidates
    const pointObstacles = pts.map(p => {
      const r = mini ? (p.d.group === 'shroud' ? 5 : 3.5) : (p.d.group === 'shroud' ? 7.5 : 6);
      return { x1: p.x - r - 4, y1: p.y - r - 4, x2: p.x + r + 4, y2: p.y + r + 4 };
    });

    if (!mini && showCi) {
      for (const p of pts) {
        if (p.ciLoY !== null && p.ciHiY !== null) {
          extraObstacles.push({
            x1: p.x - 5,
            y1: Math.min(p.ciHiY, p.ciLoY) - 2,
            x2: p.x + 5,
            y2: Math.max(p.ciHiY, p.ciLoY) + 2
          });
        }
      }
    }

    for (const p of pts) {
      const isShroud = p.d.group === 'shroud';
      const isFront = frontierIds.has(p.id);
      if (mini) {
        // Serene minimalist quad: label only Shroud Default & Shroud Deep-Scan
        if (p.id === 'shroud_default' || p.id === 'shroud_deepscan') {
          labelCandidates.push({
            id: p.id,
            x: p.x,
            y: p.y,
            r: 5.5,
            text: p.d.quadLabel,
            priority: p.id === 'shroud_default' ? 100 : 95,
            preferSide: p.id === 'shroud_default' ? 'bottom' : 'right'
          });
        }
      } else {
        // Full interactive chart: label ALL 11 models with strict collision avoidance!
        const priority = isShroud ? 100 : (isFront ? 80 : 50);
        let preferSide = 'right';
        if (p.x > pad.l + pw * 0.72) preferSide = 'left';
        if (p.id === 'shroud_deepscan_domain') preferSide = 'top';
        if (p.id === 'shroud_default') preferSide = 'bottom';
        labelCandidates.push({
          id: p.id,
          x: p.x,
          y: p.y,
          r: isShroud ? 7 : 5.5,
          text: p.d.short,
          priority,
          preferSide
        });
      }
    }

    const placed = placeLabels(labelCandidates, {
      bounds: {
        left: pad.l + 6,
        top: pad.t + 6,
        right: pad.l + pw - 6,
        bottom: pad.t + ph - 6
      },
      pointObstacles,
      extraObstacles,
      paretoSegments,
      fontSize: mini ? 10.5 : 11.5,
      mini
    });

    // 4. Pareto frontier line
    const polyStr = frontier.map(f => `${f.x.toFixed(1)},${f.y.toFixed(1)}`).join(' ');
    const paretoSvg = frontier.length > 1
      ? `<polyline points="${polyStr}" class="chart-pareto-glow${mini ? ' is-mini' : ''}" />
         <polyline points="${polyStr}" class="chart-pareto-line${mini ? ' is-mini' : ''}" />`
      : '';

    // 5. Optional 95% CI whiskers
    let ciSvg = '';
    if (!mini && showCi) {
      for (const p of pts) {
        if (p.ciLoY !== null && p.ciHiY !== null) {
          const isShroud = p.d.group === 'shroud';
          ciSvg += `
            <g class="chart-ci${isShroud ? ' is-shroud' : ''}" data-ci-for="${p.id}">
              <line x1="${p.x.toFixed(1)}" y1="${p.ciHiY.toFixed(1)}" x2="${p.x.toFixed(1)}" y2="${p.ciLoY.toFixed(1)}" />
              <line x1="${(p.x - 4).toFixed(1)}" y1="${p.ciHiY.toFixed(1)}" x2="${(p.x + 4).toFixed(1)}" y2="${p.ciHiY.toFixed(1)}" />
              <line x1="${(p.x - 4).toFixed(1)}" y1="${p.ciLoY.toFixed(1)}" x2="${(p.x + 4).toFixed(1)}" y2="${p.ciLoY.toFixed(1)}" />
            </g>
          `;
        }
      }
    }

    // 6. Leader lines & labels layer (drawn cleanly with halo stroke)
    let leadersSvg = '';
    let labelsSvg = '';

    const refPlaced = placed.get('__presidio_1lang__');
    if (refPlaced) {
      if (refPlaced.leader) {
        const l = refPlaced.leader;
        leadersSvg += `<line x1="${l.x1.toFixed(1)}" y1="${l.y1.toFixed(1)}" x2="${l.x2.toFixed(1)}" y2="${l.y2.toFixed(1)}" class="chart-leader is-ref" />`;
      }
      labelsSvg += `<text x="${refPlaced.tx.toFixed(1)}" y="${refPlaced.ty.toFixed(1)}" text-anchor="${refPlaced.anchor}" class="chart-point-label is-ref">Presidio (1 lang · 1.23 GB)</text>`;
    }

    // 7. Interactive points (baselines first, frontier anchors second, Shroud on top)
    const drawOrder = [...pts].sort((a, b) => {
      const rank = p => p.d.group === 'shroud' ? 2 : (frontierIds.has(p.id) ? 1 : 0);
      return rank(a) - rank(b);
    });

    let pointsSvg = '';
    for (const p of drawOrder) {
      const isShroud = p.d.group === 'shroud';
      const isFront = frontierIds.has(p.id);
      const isActive = !mini && activeId === p.id;
      const fill = isShroud ? '#b1a1ff' : (isFront ? '#7dd3c8' : '#232231');
      const stroke = isShroud ? '#f2eeff' : (isFront ? '#ccf5ef' : '#8a869e');
      const r = mini ? (isShroud ? 4.6 : 3.2) : (isShroud ? 6.4 : (isFront ? 5.3 : 4.6));

      const lp = placed.get(p.id);
      if (lp && lp.leader) {
        const l = lp.leader;
        leadersSvg += `<line x1="${l.x1.toFixed(1)}" y1="${l.y1.toFixed(1)}" x2="${l.x2.toFixed(1)}" y2="${l.y2.toFixed(1)}" class="chart-leader${isShroud ? ' is-shroud' : ''}${isActive ? ' is-active' : ''}" data-leader-for="${p.id}" />`;
      }
      if (lp) {
        const cls = [
          'chart-point-label',
          mini ? 'is-mini' : '',
          isShroud ? 'is-shroud' : (isFront ? 'is-front' : 'is-base'),
          isActive ? 'is-active' : ''
        ].filter(Boolean).join(' ');
        const lblText = mini ? p.d.quadLabel : p.d.short;
        labelsSvg += `<text x="${lp.tx.toFixed(1)}" y="${lp.ty.toFixed(1)}" text-anchor="${lp.anchor}" class="${cls}" data-label-for="${p.id}">${esc(lblText)}</text>`;
      }

      const ariaDesc = `${p.d.name}: ${spec.fmtTickX(p.xVal)}, ${p.yVal.toFixed(1)}%`;
      pointsSvg += `
        <g class="chart-point${isShroud ? ' is-shroud' : ''}${isActive ? ' is-active' : ''}"
           data-model="${p.id}"
           data-px="${p.x.toFixed(1)}"
           data-py="${p.y.toFixed(1)}"
           ${mini ? '' : `tabindex="0" role="button" aria-label="${esc(ariaDesc)}"`}>
          ${mini ? '' : `<circle class="chart-hit" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="15" fill="transparent" />`}
          <circle class="chart-ring" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${(r + 5.5).toFixed(1)}" />
          ${markerShape(p.d.shape, p.x, p.y, r, fill, stroke, isShroud ? 1.8 : 1.5)}
        </g>
      `;
    }

    // 8. Crosshair group (updated in-place without DOM re-render on hover)
    let crosshairSvg = '';
    if (!mini) {
      const actPt = pts.find(p => p.id === activeId) || pts[0];
      crosshairSvg = `
        <g class="chart-crosshair" aria-hidden="true">
          <line data-cx-v x1="${actPt.x.toFixed(1)}" y1="${pad.t}" x2="${actPt.x.toFixed(1)}" y2="${pad.t + ph}" />
          <line data-cx-h x1="${pad.l}" y1="${actPt.y.toFixed(1)}" x2="${pad.l + pw}" y2="${actPt.y.toFixed(1)}" />
        </g>
      `;
    }

    // 9. Axis titles (full charts only)
    const titlesSvg = mini ? '' : `
      <text x="${(pad.l + pw / 2).toFixed(1)}" y="${H - 12}" text-anchor="middle" class="chart-axis-title">${esc(spec.xLabel)}</text>
      <text x="19" y="${(pad.t + ph / 2).toFixed(1)}" text-anchor="middle" class="chart-axis-title" transform="rotate(-90 19 ${(pad.t + ph / 2).toFixed(1)})">${esc(spec.yLabel)}</text>
    `;

    return `
      <svg viewBox="0 0 ${W} ${H}" class="pareto-svg${mini ? ' is-mini' : ''}" role="img" aria-label="${esc(cfg.title)}">
        ${gridSvg}
        ${zonesSvg}
        ${presRefSvg}
        <rect x="${pad.l}" y="${pad.t}" width="${pw}" height="${ph}" class="chart-frame" />
        ${paretoSvg}
        ${crosshairSvg}
        ${ciSvg}
        ${leadersSvg}
        ${pointsSvg}
        ${labelsSvg}
        ${titlesSvg}
      </svg>
    `;
  }

  /**
   * Render Chart 5A: Gretel EU 5-Language Dot-Strip Matrix (IT, DE, FR, ES, EN)
   * Clean horizontal rows per language so zero model names collide.
   */
  function renderEuMatrix(data, opts) {
    const { metric = 'span', activeId = 'shroud_deepscan' } = opts;
    const langs = [
      { code: 'IT', label: 'Italian (IT)' },
      { code: 'DE', label: 'German (DE)' },
      { code: 'FR', label: 'French (FR)' },
      { code: 'ES', label: 'Spanish (ES)' },
      { code: 'EN', label: 'English (EN)' }
    ];

    const W = 800;
    const rowH = 54;
    const pad = { t: 38, r: 30, b: 58, l: 118 };
    const H = pad.t + langs.length * rowH + pad.b;
    const pw = W - pad.l - pad.r;

    const xMin = 10;
    const xMax = 96;
    const sx = v => pad.l + ((v - xMin) / (xMax - xMin)) * pw;

    let grid = '';
    for (const t of [20, 40, 60, 80, 90]) {
      const x = sx(t);
      grid += `<line x1="${x.toFixed(1)}" y1="${pad.t - 6}" x2="${x.toFixed(1)}" y2="${pad.t + langs.length * rowH}" class="chart-grid" />`;
      grid += `<text x="${x.toFixed(1)}" y="${pad.t + langs.length * rowH + 20}" text-anchor="middle" class="chart-tick">${t}%</text>`;
    }

    // Legend header row above the lanes
    const headerNote = `
      <text x="${pad.l}" y="20" text-anchor="start" class="chart-zone-label">GRETEL MULTILINGUAL FINANCE (100 DOCS / LANG)</text>
      <text x="${pad.l + pw}" y="20" text-anchor="end" class="chart-ideal-hint">${metric === 'span' ? 'Direct-PII Span Recall (%) →' : 'Direct-PII Char Recall (%) →'}</text>
    `;

    // Featured models highlighted cleanly; all 11 plotted as interactive dots
    const rowsSvg = langs.map((lang, idx) => {
      const cy = pad.t + idx * rowH + rowH / 2;
      const getVal = m => metric === 'span' ? m.gretel.byLang[lang.code].spanRecall : m.gretel.byLang[lang.code].charRecall;

      const shroudDeep = data.models.find(m => m.id === 'shroud_deepscan');
      const protegrity = data.models.find(m => m.id === 'protegrity_pii');
      const vDeep = getVal(shroudDeep);
      const vProt = getVal(protegrity);
      const delta = vDeep - vProt;

      // Connecting span highlight between Protegrity and Shroud Deep-Scan
      const spanBar = delta > 0
        ? `<line x1="${sx(vProt).toFixed(1)}" y1="${cy.toFixed(1)}" x2="${sx(vDeep).toFixed(1)}" y2="${cy.toFixed(1)}" class="eu-delta-bar" />`
        : '';

      const ordered = [...data.models].sort((a, b) => (a.group === 'shroud') - (b.group === 'shroud'));
      const dots = ordered.map(m => {
        const val = getVal(m);
        const x = sx(val);
        const isShroud = m.group === 'shroud';
        const isProt = m.id === 'protegrity_pii';
        const isActive = m.id === activeId;
        const fill = isShroud ? '#b1a1ff' : (isProt ? '#7dd3c8' : '#252433');
        const stroke = isShroud ? '#f2eeff' : (isProt ? '#ccf5ef' : '#858199');
        const r = isShroud ? 5.8 : (isProt ? 5.0 : 4.1);
        return `
          <g class="chart-point${isShroud ? ' is-shroud' : ''}${isActive ? ' is-active' : ''}"
             data-eu-model="${m.id}"
             tabindex="0"
             role="button"
             aria-label="${esc(lang.label)} · ${esc(m.name)}: ${val.toFixed(1)}%">
            <circle class="chart-hit" cx="${x.toFixed(1)}" cy="${cy.toFixed(1)}" r="12" fill="transparent" />
            <circle class="chart-ring" cx="${x.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(r + 4.5).toFixed(1)}" />
            ${markerShape(m.shape, x, cy, r, fill, stroke, isShroud ? 1.7 : 1.4)}
          </g>
        `;
      }).join('');

      // Clean non-overlapping numeric callout right above Shroud Deep-Scan
      const callout = `<text x="${sx(vDeep).toFixed(1)}" y="${(cy - 13).toFixed(1)}" text-anchor="middle" class="chart-point-label is-shroud">${vDeep.toFixed(1)}%</text>`;

      return `
        <line x1="${pad.l}" y1="${cy.toFixed(1)}" x2="${pad.l + pw}" y2="${cy.toFixed(1)}" class="eu-track" />
        <text x="${pad.l - 14}" y="${(cy + 4).toFixed(1)}" text-anchor="end" class="eu-lang-label">${esc(lang.label)}</text>
        ${spanBar}
        ${dots}
        ${callout}
      `;
    }).join('');

    return `
      <svg viewBox="0 0 ${W} ${H}" class="pareto-svg" role="img" aria-label="Gretel EU Multilingual Direct PII Recall">
        ${grid}
        ${headerNote}
        ${rowsSvg}
        <text x="${(pad.l + pw / 2).toFixed(1)}" y="${H - 12}" text-anchor="middle" class="chart-axis-title">${metric === 'span' ? 'Complete Span Recall (%)' : 'Character Recall (%)'} · Shroud Deep-Scan highlighted</text>
      </svg>
    `;
  }

  /**
   * Render Internal 5-Tier Stress Suite comparison bars (Tiers 2-5 + Messy Direct-ID).
   */
  function renderStressChart(stressSuite) {
    const rows = [
      { label: 'Tier 2 · Multilingual (114)', get: s => s.byTier['2_bakeoff_v2'].spanRecall },
      { label: 'Tier 3 · Long Dossiers ~5.8k (20)', get: s => s.byTier['3_long_context_v1'].spanRecall },
      { label: 'Tier 4 · Adversarial Stress (19)', get: s => s.byTier['4_hard_cases_v1'].spanRecall },
      { label: 'Tier 5 · Messy OCR / IT (36)', get: s => s.messyDirectId.spanRecall }
    ];

    const opf = stressSuite.systems.find(s => s.id === 'stock_opf');
    const def = stressSuite.systems.find(s => s.id === 'shroud_default');
    const deep = stressSuite.systems.find(s => s.id === 'shroud_deepscan');

    const W = 800;
    const pad = { t: 38, r: 72, b: 34, l: 266 };
    const rowH = 70;
    const H = pad.t + rows.length * rowH + pad.b;
    const pw = W - pad.l - pad.r;
    const sx = v => pad.l + (v / 100) * pw;

    let grid = '';
    for (const t of [0, 25, 50, 75, 100]) {
      const x = sx(t);
      grid += `<line x1="${x.toFixed(1)}" y1="${pad.t - 6}" x2="${x.toFixed(1)}" y2="${pad.t + rows.length * rowH}" class="chart-grid" />`;
      grid += `<text x="${x.toFixed(1)}" y="${pad.t + rows.length * rowH + 20}" text-anchor="middle" class="chart-tick">${t}%</text>`;
    }

    const legend = `
      <rect x="${pad.l}" y="10" width="10" height="10" fill="#b1a1ff" />
      <text x="${pad.l + 15}" y="19" class="chart-tick">Shroud Deep-Scan</text>
      <rect x="${pad.l + 148}" y="10" width="10" height="10" fill="#7768b8" />
      <text x="${pad.l + 163}" y="19" class="chart-tick">Shroud Default</text>
      <rect x="${pad.l + 278}" y="10" width="10" height="10" fill="#4f4c61" />
      <text x="${pad.l + 293}" y="19" class="chart-tick">OpenAI Privacy Filter (Q4)</text>
    `;

    const bars = rows.map((row, idx) => {
      const y0 = pad.t + idx * rowH + 9;
      const vDeep = row.get(deep);
      const vDef = row.get(def);
      const vOpf = row.get(opf);
      return `
        <text x="${pad.l - 14}" y="${(y0 + 28).toFixed(1)}" text-anchor="end" class="eu-lang-label">${esc(row.label)}</text>
        <rect x="${pad.l}" y="${y0}" width="${(sx(vDeep) - pad.l).toFixed(1)}" height="12" fill="#b1a1ff" />
        <text x="${(sx(vDeep) + 7).toFixed(1)}" y="${y0 + 10}" class="chart-point-label is-shroud">${vDeep.toFixed(1)}%</text>
        <rect x="${pad.l}" y="${y0 + 18}" width="${(sx(vDef) - pad.l).toFixed(1)}" height="11" fill="#7768b8" />
        <text x="${(sx(vDef) + 7).toFixed(1)}" y="${y0 + 27}" class="chart-tick">${vDef.toFixed(1)}%</text>
        <rect x="${pad.l}" y="${y0 + 36}" width="${(sx(vOpf) - pad.l).toFixed(1)}" height="11" fill="#4f4c61" />
        <text x="${(sx(vOpf) + 7).toFixed(1)}" y="${y0 + 45}" class="chart-tick">${vOpf.toFixed(1)}%</text>
      `;
    }).join('');

    return `
      <svg viewBox="0 0 ${W} ${H}" class="pareto-svg" role="img" aria-label="Internal 5-tier synthetic stress benchmark recall">
        ${grid}
        ${legend}
        ${bars}
      </svg>
    `;
  }

  return {
    AXIS_CONFIGS,
    renderParetoPlot,
    renderEuMatrix,
    renderStressChart,
    fmtSec,
    fmtGb,
    esc
  };
})();
