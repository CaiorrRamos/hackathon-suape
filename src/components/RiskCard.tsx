import React from "react";
import { User } from "lucide-react";

interface RiskItem {
  code: string;
  name: string;
  responsavel: string;
}

export function RiskCard({ item, dias }: { item: RiskItem; dias: number }) {
  const isCritico = dias <= 7;
  const isUrgente = dias <= 15;
  const borderColor = isCritico ? "#C62828" : isUrgente ? "#F59E0B" : dias <= 30 ? "#2E60AD" : "#E2E8F0";
  return (
    <div
      className="bg-white rounded-xl p-3 mb-2 border-l-2"
      style={{ borderColor, borderTop: "1px solid #E2E8F0", borderRight: "1px solid #E2E8F0", borderBottom: "1px solid #E2E8F0" }}
    >
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-bold" style={{ color: "#6B7280", fontFamily: "'JetBrains Mono', monospace" }}>
          {item.code}
        </span>
        <span
          className="text-xs font-bold px-1.5 py-0.5 rounded"
          style={{
            background: isCritico ? "#FEE2E2" : isUrgente ? "#FEF3C7" : "#EBF0F8",
            color: isCritico ? "#C62828" : isUrgente ? "#92400E" : "#2E60AD",
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          {dias}d
        </span>
      </div>
      <p className="text-xs font-semibold leading-snug mb-1.5" style={{ color: "#1A2B4A" }}>
        {item.name}
      </p>
      <div className="flex items-center gap-1">
        <div className="w-4 h-4 rounded-full bg-slate-200 flex items-center justify-center">
          <User size={9} className="text-slate-500" />
        </div>
        <span className="text-xs" style={{ color: "#6B7280" }}>
          {item.responsavel}
        </span>
      </div>
    </div>
  );
}
