"use client";

import { useState } from "react";
import { PROFIT, type Lang } from "@/lib/content";
import { profitPerOrder, type Order } from "@/lib/profit";
import { Money } from "./Art";

const RANGES: Record<keyof Order, [number, number, number]> = {
  price: [100, 5000, 50],
  cost: [0, 3000, 10],
  ship: [0, 300, 5],
  delivered: [30, 100, 1],
  ads: [0, 600, 5],
};

export default function Profit({ lang }: { lang: Lang }) {
  const [o, setO] = useState<Order>({ price: 1000, cost: 400, ship: 80, delivered: 80, ads: 160 });
  const r = profitPerOrder(o);
  const money = (n: number) => <><bdi dir="ltr">{Math.round(n).toLocaleString("en-US")}</bdi> {PROFIT.currency[lang]}</>;
  const scale = Math.max(r.collected, r.product, o.ship, o.ads, Math.abs(r.profit), 1);
  // The better the margin, the more money in the air. At a loss it all falls.
  const level = r.profit > 0 ? Math.min(1, r.profit / o.price / 0.2) : 0;
  const rows = [
    { label: PROFIT.collected[lang], v: r.collected },
    { label: PROFIT.fields.cost[lang], v: r.product },
    { label: PROFIT.fields.ship[lang], v: o.ship },
    { label: PROFIT.fields.ads[lang], v: o.ads },
  ];

  return (
    <>
    <div className="section-head has-art">
      <Money pile="head" level={level} />
      <div><h2 className="h2">{PROFIT.title[lang]}</h2><p>{PROFIT.intro[lang]}</p></div>
    </div>
    <div className="calc">
      <div>
        {(Object.keys(RANGES) as (keyof Order)[]).map((k) => (
          <div className="field" key={k}>
            <label htmlFor={`f-${k}`}>{PROFIT.fields[k][lang]}</label>
            <output htmlFor={`f-${k}`}>{k === "delivered" ? <bdi dir="ltr">{o[k]}%</bdi> : money(o[k])}</output>
            <input
              id={`f-${k}`}
              type="range"
              min={RANGES[k][0]}
              max={RANGES[k][1]}
              step={RANGES[k][2]}
              value={o[k]}
              onChange={(e) => setO({ ...o, [k]: Number(e.target.value) })}
            />
          </div>
        ))}
      </div>
      <div className="calc-out">
        <Money pile="card" level={level} />
        {rows.map((x) => (
          <div className="calc-row" key={x.label}>
            <span>{x.label}</span><span>{money(x.v)}</span>
            <i style={{ width: `${(x.v / scale) * 100}%` }} />
          </div>
        ))}
        <div className={`calc-row is-final ${r.profit < 0 ? "is-loss" : ""}`}>
          <span>{r.profit < 0 ? PROFIT.loss[lang] : PROFIT.profit[lang]}</span><span>{money(Math.abs(r.profit))}</span>
          <i style={{ width: `${(Math.abs(r.profit) / scale) * 100}%` }} />
        </div>
        <div className="calc-max" aria-live="polite">
          {r.maxAds > 0
            ? <>{PROFIT.max[lang]}<strong>{money(r.maxAds)}</strong></>
            : <b>{PROFIT.none[lang]}</b>}
        </div>
      </div>
    </div>
    <p className="mt-8 text-sm" style={{ color: "var(--ink-soft)", maxWidth: "70ch" }}>{PROFIT.note[lang]}</p>
    </>
  );
}
