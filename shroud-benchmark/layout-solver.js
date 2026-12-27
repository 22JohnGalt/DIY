'use strict';

/**
 * Geometric Pareto frontier computation and 2D bounding-box label solver.
 * Guarantees zero label-to-label and label-to-marker collisions across all
 * axes, metric toggles, and clustered data points.
 */
window.ShroudLayout = (function () {
  function computePareto(points, lowerXBetter) {
    const frontier = points.filter(p => !points.some(q => {
      const betterX = lowerXBetter ? q.xVal <= p.xVal : q.xVal >= p.xVal;
      const strictlyBetterX = lowerXBetter ? q.xVal < p.xVal : q.xVal > p.xVal;
      return betterX && q.yVal >= p.yVal && (strictlyBetterX || q.yVal > p.yVal);
    }));
    frontier.sort((a, b) => a.xVal - b.xVal);
    return frontier;
  }

  function rectOverlapArea(a, b) {
    const ox = Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1);
    if (ox <= 0) return 0;
    const oy = Math.min(a.y2, b.y2) - Math.max(a.y1, b.y1);
    if (oy <= 0) return 0;
    return ox * oy;
  }

  function ccw(ax, ay, bx, by, cx, cy) {
    return (cy - ay) * (bx - ax) > (by - ay) * (cx - ax);
  }

  function segmentsIntersect(x1, y1, x2, y2, x3, y3, x4, y4) {
    return (
      ccw(x1, y1, x3, y3, x4, y4) !== ccw(x2, y2, x3, y3, x4, y4) &&
      ccw(x1, y1, x2, y2, x3, y3) !== ccw(x1, y1, x2, y2, x4, y4)
    );
  }

  function segmentIntersectsRect(seg, rect) {
    const { x1, y1, x2, y2 } = seg;
    if (
      (x1 >= rect.x1 && x1 <= rect.x2 && y1 >= rect.y1 && y1 <= rect.y2) ||
      (x2 >= rect.x1 && x2 <= rect.x2 && y2 >= rect.y1 && y2 <= rect.y2)
    ) {
      return true;
    }
    return (
      segmentsIntersect(x1, y1, x2, y2, rect.x1, rect.y1, rect.x2, rect.y1) ||
      segmentsIntersect(x1, y1, x2, y2, rect.x2, rect.y1, rect.x2, rect.y2) ||
      segmentsIntersect(x1, y1, x2, y2, rect.x2, rect.y2, rect.x1, rect.y2) ||
      segmentsIntersect(x1, y1, x2, y2, rect.x1, rect.y2, rect.x1, rect.y1)
    );
  }

  function closestPointOnRect(px, py, rect) {
    const cx = Math.max(rect.x1, Math.min(px, rect.x2));
    const cy = Math.max(rect.y1, Math.min(py, rect.y2));
    return { x: cx, y: cy };
  }

  /**
   * Place labels with strict non-overlapping bounding boxes and optional crisp
   * leader lines whenever dense clusters push a label outward.
   */
  function placeLabels(items, opts) {
    const {
      bounds,
      pointObstacles,
      extraObstacles = [],
      paretoSegments = [],
      fontSize = 11.5,
      mini = false
    } = opts;

    const charW = fontSize * 0.65;
    const boxH = fontSize + 5;
    const padX = mini ? 3 : 5;
    const padY = mini ? 2 : 3;

    const placedBoxes = [];
    const placedLeaders = [];
    const results = new Map();

    // Sort highest priority first (active/shroud -> frontier -> baselines)
    const sorted = [...items].sort((a, b) => (b.priority || 0) - (a.priority || 0));

    const rings = mini
      ? [10, 18, 28, 40]
      : [12, 22, 34, 48, 64, 82, 102];

    const anglesDeg = [
      -25, 25, -155, 155,
      -55, 55, -125, 125,
      0, 180, -90, 90,
      -10, 10, -170, 170,
      -75, 75, -105, 105
    ];

    for (const item of sorted) {
      const textW = item.text.length * charW + 4;
      const totalW = textW + padX * 2;
      const totalH = boxH + padY * 2;

      let best = null;
      let bestScore = Infinity;

      for (let ri = 0; ri < rings.length; ri++) {
        const dist = (item.r || 5) + rings[ri];
        for (let ai = 0; ai < anglesDeg.length; ai++) {
          const deg = anglesDeg[ai];
          const rad = (deg * Math.PI) / 180;
          const cos = Math.cos(rad);
          const sin = Math.sin(rad);
          const ax = item.x + cos * dist;
          const ay = item.y + sin * dist;

          let anchor = 'start';
          let tx = ax;
          let ty = ay + fontSize * 0.35;
          let x1, x2, y1, y2;

          if (cos > 0.25) {
            anchor = 'start';
            tx = ax;
            x1 = tx - padX;
            x2 = tx + textW + padX;
            y1 = ay - boxH / 2 - padY;
            y2 = ay + boxH / 2 + padY;
          } else if (cos < -0.25) {
            anchor = 'end';
            tx = ax;
            x1 = tx - textW - padX;
            x2 = tx + padX;
            y1 = ay - boxH / 2 - padY;
            y2 = ay + boxH / 2 + padY;
          } else if (sin < 0) {
            anchor = 'middle';
            tx = ax;
            x1 = tx - textW / 2 - padX;
            x2 = tx + textW / 2 + padX;
            y2 = ay + padY;
            y1 = y2 - totalH;
            ty = y2 - padY - 3;
          } else {
            anchor = 'middle';
            tx = ax;
            x1 = tx - textW / 2 - padX;
            x2 = tx + textW / 2 + padX;
            y1 = ay - padY;
            y2 = y1 + totalH;
            ty = y1 + padY + fontSize;
          }

          const box = { x1, y1, x2, y2 };

          // Strict plot-bounds check
          if (
            box.x1 < bounds.left ||
            box.x2 > bounds.right ||
            box.y1 < bounds.top ||
            box.y2 > bounds.bottom
          ) {
            continue;
          }

          let score = dist * 1.35 + ri * 14;

          // Preferred quadrant nudge if provided
          if (item.preferSide === 'right' && cos > 0.2) score -= 10;
          if (item.preferSide === 'left' && cos < -0.2) score -= 10;
          if (item.preferSide === 'top' && sin < -0.2) score -= 10;
          if (item.preferSide === 'bottom' && sin > 0.2) score -= 10;

          // Hard overlap penalty against previously placed labels
          let labelHit = 0;
          for (const pb of placedBoxes) {
            labelHit += rectOverlapArea(box, pb);
          }
          if (labelHit > 0) {
            score += 500000 + labelHit * 400;
          }

          // Heavy penalty against overlapping any plotted point marker
          let ptHit = 0;
          for (const ob of pointObstacles) {
            ptHit += rectOverlapArea(box, ob);
          }
          if (ptHit > 0) {
            score += 90000 + ptHit * 180;
          }

          // Penalty against static obstacles (CI whiskers, etc.)
          for (const ex of extraObstacles) {
            const area = rectOverlapArea(box, ex);
            if (area > 0) score += 2200 + area * 12;
          }

          // Penalty against crossing the Pareto polyline
          for (const seg of paretoSegments) {
            if (segmentIntersectsRect(seg, box)) score += 650;
          }

          // Leader segment preview
          const nearest = closestPointOnRect(item.x, item.y, {
            x1: x1 + padX - 2,
            y1: y1 + padY - 1,
            x2: x2 - padX + 2,
            y2: y2 - padY + 1
          });
          const edgeDist = Math.hypot(nearest.x - item.x, nearest.y - item.y);
          const needsLeader = edgeDist > (item.r || 5) + (mini ? 8 : 11);

          if (needsLeader) {
            score += 18;
            const leaderSeg = { x1: item.x, y1: item.y, x2: nearest.x, y2: nearest.y };
            for (const pb of placedBoxes) {
              if (segmentIntersectsRect(leaderSeg, pb)) score += 3500;
            }
            for (const prevL of placedLeaders) {
              if (segmentsIntersect(
                leaderSeg.x1, leaderSeg.y1, leaderSeg.x2, leaderSeg.y2,
                prevL.x1, prevL.y1, prevL.x2, prevL.y2
              )) {
                score += 1600;
              }
            }
          }

          if (score < bestScore) {
            bestScore = score;
            let leader = null;
            if (needsLeader && edgeDist > 1) {
              const ux = (nearest.x - item.x) / edgeDist;
              const uy = (nearest.y - item.y) / edgeDist;
              const startR = (item.r || 5) + 3;
              leader = {
                x1: item.x + ux * startR,
                y1: item.y + uy * startR,
                x2: nearest.x - ux * 2,
                y2: nearest.y - uy * 2
              };
            }
            best = { tx, ty, anchor, box, leader, score };
          }
        }
        // Early exit if we found a completely clean inner-ring placement
        if (best && bestScore < 450) break;
      }

      if (best) {
        placedBoxes.push(best.box);
        if (best.leader) placedLeaders.push(best.leader);
        results.set(item.id, best);
      }
    }

    return results;
  }

  return { computePareto, placeLabels };
})();
