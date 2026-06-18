import React from "react";
import { Paperclip, FileText, ShieldCheck, Calendar, User } from "lucide-react";

export function TimelineIcon({ tipo }: { tipo: string }) {
  const map: Record<string, { icon: React.ElementType; bg: string; color: string }> = {
    evidencia: { icon: Paperclip, bg: "#EBF0F8", color: "#2E60AD" },
    licenca: { icon: FileText, bg: "#DCFCE7", color: "#2E7D32" },
    validacao: { icon: ShieldCheck, bg: "#DCFCE7", color: "#2E7D32" },
    prazo: { icon: Calendar, bg: "#FEF3C7", color: "#92400E" },
    responsavel: { icon: User, bg: "#F3F4F6", color: "#6B7280" },
  };
  const item = map[tipo] ?? map.evidencia;
  const Icon = item.icon;
  return (
    <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: item.bg }}>
      <Icon size={13} style={{ color: item.color }} />
    </div>
  );
}
