import React from "react";

export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; bg: string; text: string }> = {
    emdia: { label: "Em dia", bg: "#DCFCE7", text: "#166534" },
    atencao: { label: "Atenção", bg: "#FEF3C7", text: "#92400E" },
    critico: { label: "Crítico", bg: "#FEE2E2", text: "#991B1B" },
    validado: { label: "Validado", bg: "#DCFCE7", text: "#166534" },
    revisao: { label: "Em revisão", bg: "#FEF3C7", text: "#92400E" },
    pendente: { label: "Pendente", bg: "#FEE2E2", text: "#991B1B" },
  };
  const s = map[status] ?? { label: status, bg: "#F3F4F6", text: "#374151" };
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold"
      style={{ background: s.bg, color: s.text, fontFamily: "'JetBrains Mono', monospace" }}
    >
      {s.label}
    </span>
  );
}

export function TipoChip({ tipo }: { tipo: string }) {
  const map: Record<string, string> = { PDF: "#EBF0F8", XLS: "#DCFCE7", IMG: "#FEF3C7" };
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold tracking-wide"
      style={{ background: map[tipo] ?? "#F3F4F6", color: "#1A2B4A", fontFamily: "'JetBrains Mono', monospace" }}
    >
      {tipo}
    </span>
  );
}
