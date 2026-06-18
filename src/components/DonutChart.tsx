import React, { useState } from "react";
import { BarChart2 } from "lucide-react";
import { SEGMENTS, SEGMENT_DETAILS } from "../constants/mockData";

function buildArcPath(cx: number, cy: number, r: number, startAngle: number, endAngle: number): string {
  const toRad = (deg: number) => ((deg - 90) * Math.PI) / 180;
  const x1 = cx + r * Math.cos(toRad(startAngle));
  const y1 = cy + r * Math.sin(toRad(startAngle));
  const x2 = cx + r * Math.cos(toRad(endAngle));
  const y2 = cy + r * Math.sin(toRad(endAngle));
  const large = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`;
}

export function DonutChart({
  active,
  onSelect,
}: {
  active: string | null;
  onSelect: (label: string | null) => void;
}) {
  const cx = 80;
  const cy = 80;
  const outerR = 62;
  const innerR = 42;
  const gap = 2.5;
  const total = SEGMENTS.reduce((s, seg) => s + seg.pct, 0);

  let cursor = 0;
  const arcs = SEGMENTS.map((seg) => {
    const startDeg = (cursor / total) * 360;
    const endDeg = ((cursor + seg.pct) / total) * 360 - gap;
    cursor += seg.pct;
    return { ...seg, startDeg, endDeg };
  });

  const activeSeg = active ? SEGMENTS.find((s) => s.label === active) : null;

  return (
    <div
      className="inline-flex items-center gap-6 px-6 py-5 rounded-xl"
      style={{ background: "#ffffff", border: "1px solid #E2E8F0", fontFamily: "'Nunito', sans-serif" }}
    >
      {/* Donut */}
      <div className="relative flex-shrink-0">
        <svg width={160} height={160} viewBox="0 0 160 160" style={{ cursor: "pointer" }}>
          {arcs.map((arc) => {
            const isActive = active === arc.label;
            const isDimmed = active !== null && !isActive;
            return (
              <path
                key={arc.label}
                d={buildArcPath(cx, cy, (outerR + innerR) / 2, arc.startDeg, arc.endDeg)}
                fill="none"
                stroke={arc.color}
                strokeWidth={isActive ? outerR - innerR + 6 : outerR - innerR}
                strokeLinecap="butt"
                opacity={isDimmed ? 0.25 : 1}
                style={{ transition: "opacity 0.2s, stroke-width 0.2s", cursor: "pointer" }}
                onClick={() => onSelect(isActive ? null : arc.label)}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          {activeSeg ? (
            <>
              <span className="text-2xl font-extrabold leading-none" style={{ color: activeSeg.color }}>
                {activeSeg.pct}%
              </span>
              <span className="text-xs font-bold mt-0.5 text-center px-2 leading-tight" style={{ color: "#1A2B4A" }}>
                {activeSeg.label}
              </span>
            </>
          ) : (
            <>
              <span className="text-2xl font-extrabold leading-none" style={{ color: "#1A2B4A" }}>
                87
              </span>
              <span className="text-xs font-semibold mt-0.5" style={{ color: "#6B7280" }}>
                obrigações
              </span>
            </>
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-col gap-3">
        {SEGMENTS.map((seg) => {
          const isActive = active === seg.label;
          return (
            <button
              key={seg.label}
              onClick={() => onSelect(isActive ? null : seg.label)}
              className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-left transition-all"
              style={{
                background: isActive ? `${seg.color}12` : "transparent",
                border: `1px solid ${isActive ? seg.color + "40" : "transparent"}`,
                opacity: active && !isActive ? 0.45 : 1,
                cursor: "pointer",
              }}
            >
              <span
                className="w-2.5 h-2.5 rounded-full flex-shrink-0 transition-transform"
                style={{ background: seg.color, transform: isActive ? "scale(1.35)" : "scale(1)" }}
              />
              <div>
                <p className="text-sm font-bold leading-none mb-0.5" style={{ color: "#1A2B4A" }}>
                  {seg.label}
                </p>
                <p className="text-xs font-semibold" style={{ color: "#6B7280" }}>
                  {seg.pct}% das obrigações
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function DonutCard() {
  const [activeSegment, setActiveSegment] = useState<string | null>(null);
  const detail = activeSegment ? SEGMENT_DETAILS[activeSegment] : null;
  const activeSeg = activeSegment ? SEGMENTS.find((s) => s.label === activeSegment) : null;
  
  return (
    <div className="bg-white rounded-xl border" style={{ borderColor: "#E2E8F0" }}>
      <div className="px-6 pt-5 pb-4" style={{ borderBottom: "1px solid #E2E8F0" }}>
        <h2 className="text-sm font-extrabold" style={{ color: "#1A2B4A" }}>
          Status das Obrigações Ambientais
        </h2>
        <p className="text-xs mt-0.5" style={{ color: "#6B7280" }}>
          Distribuição por situação de conformidade — junho de 2026 · Clique em um segmento para detalhar
        </p>
      </div>
      <div className="flex items-stretch">
        <div className="px-6 py-5 flex-shrink-0">
          <DonutChart active={activeSegment} onSelect={setActiveSegment} />
        </div>
        <div className="flex-1 min-w-0" style={{ borderLeft: "1px solid #E2E8F0" }}>
          {detail && activeSeg ? (
            <div className="px-6 py-5 h-full">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: activeSeg.color }} />
                  <div>
                    <p className="text-sm font-extrabold leading-none" style={{ color: "#1A2B4A" }}>
                      {activeSeg.label}
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: "#6B7280" }}>
                      {detail.count} obrigações · {activeSeg.pct}% do total
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveSegment(null)}
                  className="text-xs font-semibold px-2.5 py-1 rounded-lg transition-colors hover:bg-slate-100"
                  style={{ color: "#6B7280", border: "1px solid #E2E8F0" }}
                >
                  Fechar
                </button>
              </div>
              <div className="h-1.5 rounded-full mb-4 overflow-hidden" style={{ background: "#F4F5F7" }}>
                <div className="h-full rounded-full" style={{ width: `${activeSeg.pct}%`, background: activeSeg.color }} />
              </div>
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "#6B7280", fontFamily: "'JetBrains Mono', monospace" }}>
                  Principais obrigações
                </p>
                {detail.items.map((item) => (
                  <div
                    key={item.code}
                    className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg"
                    style={{ background: `${activeSeg.color}08`, border: `1px solid ${activeSeg.color}20` }}
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold truncate" style={{ color: "#1A2B4A" }}>{item.name}</p>
                      <p className="text-xs mt-0.5" style={{ color: "#6B7280", fontFamily: "'JetBrains Mono', monospace" }}>{item.code}</p>
                    </div>
                    <span
                      className="text-xs font-bold flex-shrink-0 px-2 py-0.5 rounded"
                      style={{ background: `${activeSeg.color}18`, color: activeSeg.color, fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      {item.prazo}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full py-10 px-6">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: "#F4F5F7" }}>
                <BarChart2 size={18} style={{ color: "#6B7280" }} />
              </div>
              <p className="text-sm font-bold text-center" style={{ color: "#1A2B4A" }}>Selecione um segmento</p>
              <p className="text-xs text-center mt-1 leading-relaxed" style={{ color: "#6B7280", maxWidth: 200 }}>
                Clique em uma fatia do gráfico ou em um item da legenda para ver as obrigações detalhadas.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
