"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { RESULTS, type Case, type Lang } from "@/lib/content";
import Fold from "./Fold";

const EASE = [0.22, 1, 0.36, 1] as const;
const fmt = (n: number) => n.toLocaleString("en-US");

function Bars({ rows, unit }: { rows: { label: string; value: number }[]; unit: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const max = Math.max(...rows.map((r) => r.value));
  return (
    <div className="bars" ref={ref}>
      {rows.map((r, i) => (
        <div className="bar-row" key={r.label}>
          <span className="bar-label"><bdi>{r.label}</bdi></span>
          <div className="bar-line">
            <motion.div
              className="bar"
              style={{ width: `${(r.value / max) * 80}%` }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: seen ? 1 : 0 }}
              transition={{ duration: 1, delay: i * 0.09, ease: EASE }}
            />
            <b><bdi dir="ltr">{fmt(r.value)}{unit}</bdi></b>
          </div>
        </div>
      ))}
    </div>
  );
}

const W = 600, H = 300, TOP = 34, BOTTOM = 262, LEFT = 66, RIGHT = 588;

function Line({ points }: { points: { label: string; value: number }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const [hover, setHover] = useState<number | null>(null);
  const max = 1500;
  const x = (i: number) => LEFT + (i / (points.length - 1)) * (RIGHT - LEFT);
  const y = (v: number) => BOTTOM - (v / max) * (BOTTOM - TOP);
  const path = points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(p.value).toFixed(1)}`).join("");
  const peak = points.reduce((best, p, i) => (p.value > points[best].value ? i : best), 0);
  const active = hover ?? peak;

  return (
    <div className="line-chart" ref={ref}>
      <div className="tip" style={{ left: `clamp(60px, ${(x(active) / W) * 100}%, calc(100% - 60px))` }}>
        <bdi>{points[active].label}: ≈{fmt(points[active].value)}K</bdi>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        aria-hidden="true"
        onPointerMove={(e) => {
          const box = e.currentTarget.getBoundingClientRect();
          const at = (((e.clientX - box.left) / box.width) * W - LEFT) / (RIGHT - LEFT);
          setHover(Math.max(0, Math.min(points.length - 1, Math.round(at * (points.length - 1)))));
        }}
        onPointerLeave={() => setHover(null)}
      >
        {[0, 500, 1000, 1500].map((v) => (
          <g key={v}>
            <line x1={LEFT} x2={RIGHT} y1={y(v)} y2={y(v)} stroke="#d5e6dc" />
            <text x={LEFT - 8} y={y(v) + 5} textAnchor="end" fill="#3d5a4e">{fmt(v)}</text>
          </g>
        ))}
        <motion.path
          d={`${path}L${RIGHT} ${BOTTOM}L${LEFT} ${BOTTOM}Z`}
          fill="#00744c"
          initial={{ opacity: 0 }}
          animate={{ opacity: seen ? 0.1 : 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        />
        <motion.path
          d={path}
          fill="none"
          stroke="#00744c"
          strokeWidth="3"
          strokeLinejoin="round"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: seen ? 1 : 0 }}
          transition={{ duration: 1.6, ease: EASE }}
        />
        <line x1={x(active)} x2={x(active)} y1={TOP} y2={BOTTOM} stroke="#3d5a4e" strokeWidth="1" />
        <circle cx={x(active)} cy={y(points[active].value)} r="7" fill="#00744c" stroke="#fff" strokeWidth="3" />
        {points.map((p, i) => (
          <text key={i} className="month" x={x(i)} y={H - 12} textAnchor="middle" fill="#3d5a4e">{p.label}</text>
        ))}
      </svg>
    </div>
  );
}

export default function CaseChart({ study, lang }: { study: Case; lang: Lang }) {
  const [table, setTable] = useState(false);
  const c = study.chart;
  const rows =
    c.kind === "line" ? c.points.map((p) => ({ label: p.label[lang], value: p.value }))
    : c.kind === "funnel" ? c.rows.map((r) => ({ label: r.label[lang], value: r.value }))
    : c.rows;
  const unit = c.kind === "bars" ? c.unit : "";
  return (
    <div className="case-chart">
      <h4>{study.chartTitle[lang]}</h4>
      {c.kind === "line" ? <Line points={rows} /> : <Bars rows={rows} unit={unit} />}
      <p className="note">{study.chartNote[lang]}</p>
      <div className="data-table">
        <button aria-expanded={table} aria-controls="case-table" onClick={() => setTable(!table)}>{RESULTS.table[lang]}</button>
        <Fold id="case-table" open={table}><table>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label}><th scope="row"><bdi>{r.label}</bdi></th><td><bdi dir="ltr">{fmt(r.value)}{unit}</bdi></td></tr>
            ))}
          </tbody>
        </table></Fold>
      </div>
    </div>
  );
}
