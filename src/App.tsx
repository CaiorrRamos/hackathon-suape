import { useState } from "react";
import {
  FileText,
  CheckSquare,
  Bell,
  Search,
  ChevronRight,
  AlertTriangle,
  Calendar,
  Leaf,
  Activity,
  Circle,
  ArrowUpRight,
  ExternalLink,
  Download,
  User,
} from "lucide-react";

import { 
  NAV_ITEMS, 
  RISK_ITEMS, 
  VENCIMENTOS, 
  CONFORMIDADE, 
  TIMELINE, 
  INSIGHTS 
} from "./constants/mockData";

import { StatusBadge, TipoChip } from "./components/Badges";
import { RiskCard } from "./components/RiskCard";
import { DonutCard } from "./components/DonutChart";
import { TimelineIcon } from "./components/TimelineIcon";

export default function App() {
  const [search, setSearch] = useState("");
  const today = new Intl.DateTimeFormat("pt-BR", { 
    weekday: "long", 
    day: "2-digit", 
    month: "long", 
    year: "numeric" 
  }).format(new Date(2026, 5, 18));

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "#F4F5F7", fontFamily: "'Nunito', sans-serif" }}>
      {/* SIDEBAR */}
      <aside
        className="flex flex-col flex-shrink-0 h-full"
        style={{ width: 240, background: "#2E60AD", borderRight: "1px solid rgba(0,0,0,0.08)" }}
      >
        {/* Logo */}
        <div className="px-5 pt-6 pb-5" style={{ borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
          <div className="flex items-center gap-2.5 mb-1">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#FCB316" }}>
              <Leaf size={16} style={{ color: "#1A2B4A" }} />
            </div>
            <div>
              <p className="text-white font-extrabold text-sm leading-none tracking-wide">SUAPE</p>
              <p className="font-bold text-xs leading-tight" style={{ color: "rgba(255,255,255,0.75)" }}>
                GML Ambiental
              </p>
            </div>
          </div>
          <p className="text-xs mt-2 leading-relaxed" style={{ color: "rgba(255,255,255,0.5)", fontSize: 10 }}>
            Dados ambientais em decisão, prevenção e governança
          </p>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {NAV_ITEMS.map(({ icon: Icon, label, active }) => (
            <button
              key={label}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-semibold transition-all"
              style={{
                background: active ? "rgba(255,255,255,0.15)" : "transparent",
                color: active ? "#ffffff" : "rgba(255,255,255,0.65)",
                borderLeft: active ? "2px solid #FCB316" : "2px solid transparent",
              }}
            >
              <Icon size={16} />
              {label}
              {active && <ChevronRight size={13} className="ml-auto opacity-60" />}
            </button>
          ))}
        </nav>

        {/* User */}
        <div className="px-3 pb-4 pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          <div className="flex items-center gap-2.5 px-2 py-2 rounded-lg" style={{ background: "rgba(255,255,255,0.08)" }}>
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0"
              style={{ background: "#FCB316", color: "#1A2B4A" }}
            >
              A
            </div>
            <div className="min-w-0">
              <p className="text-white text-xs font-bold truncate">Analista Ambiental</p>
              <p className="text-xs truncate" style={{ color: "rgba(255,255,255,0.5)" }}>
                SUAPE · GML
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* HEADER */}
        <header
          className="flex items-center px-8 h-16 flex-shrink-0 gap-6"
          style={{ background: "#ffffff", borderBottom: "1px solid #E2E8F0" }}
        >
          <div className="flex-1 min-w-0">
            <h1 className="text-base font-extrabold leading-none" style={{ color: "#1A2B4A" }}>
              Painel de Conformidade Ambiental
            </h1>
            <p className="text-xs mt-0.5 truncate" style={{ color: "#6B7280" }}>
              Monitoramento em tempo real das obrigações ambientais do Complexo Suape
            </p>
          </div>

          <div
            className="flex items-center gap-2 px-3 py-2 rounded-lg"
            style={{ background: "#F4F5F7", border: "1px solid #E2E8F0", width: 320 }}
          >
            <Search size={14} style={{ color: "#6B7280" }} />
            <input
              className="bg-transparent text-xs outline-none flex-1 min-w-0"
              placeholder="Buscar licença, condicionante, evidência ou responsável"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ color: "#1A2B4A" }}
            />
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs capitalize hidden xl:block" style={{ color: "#6B7280" }}>
              {today}
            </span>
            <button
              className="relative w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-slate-100"
              style={{ border: "1px solid #E2E8F0" }}
            >
              <Bell size={15} style={{ color: "#6B7280" }} />
              <span
                className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full"
                style={{ background: "#C62828" }}
              />
            </button>
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm"
              style={{ background: "#EBF0F8", color: "#2E60AD" }}
            >
              A
            </div>
          </div>
        </header>

        {/* SCROLLABLE CONTENT */}
        <div className="flex-1 overflow-y-auto px-8 py-6 space-y-6">
          {/* DONUT CHART PREVIEW CARD */}
          <DonutCard />

          {/* SECTION 1 — MÉTRICAS EXECUTIVAS */}
          <div className="grid grid-cols-4 gap-4">
            {/* Card 1 */}
            <div className="bg-white rounded-xl p-5 border" style={{ borderColor: "#E2E8F0" }}>
              <div className="flex items-start justify-between mb-4">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "#EBF0F8" }}>
                  <FileText size={17} style={{ color: "#2E60AD" }} />
                </div>
                <span className="flex items-center gap-1 text-xs font-bold" style={{ color: "#2E7D32" }}>
                  <ArrowUpRight size={12} />
                  +8%
                </span>
              </div>
              <p className="text-3xl font-extrabold leading-none mb-1.5" style={{ color: "#1A2B4A" }}>
                124
              </p>
              <p className="text-xs font-semibold" style={{ color: "#6B7280" }}>
                Licenças Ativas
              </p>
              <div className="mt-3 flex items-center gap-1.5">
                <Circle size={7} className="fill-current" style={{ color: "#2E7D32" }} />
                <span className="text-xs" style={{ color: "#6B7280" }}>
                  8 adicionadas no período
                </span>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-xl p-5 border" style={{ borderColor: "#E2E8F0" }}>
              <div className="flex items-start justify-between mb-4">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "#EBF0F8" }}>
                  <CheckSquare size={17} style={{ color: "#2E60AD" }} />
                </div>
                <Activity size={14} style={{ color: "#6B7280" }} />
              </div>
              <p className="text-3xl font-extrabold leading-none mb-1.5" style={{ color: "#1A2B4A" }}>
                87
              </p>
              <p className="text-xs font-semibold" style={{ color: "#6B7280" }}>
                Condicionantes em Andamento
              </p>
              <div className="mt-3 flex items-center gap-1.5">
                <span className="text-xs" style={{ color: "#6B7280" }}>
                  62 dentro do prazo · 25 em alerta
                </span>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-xl p-5 border" style={{ borderColor: "#E2E8F0" }}>
              <div className="flex items-start justify-between mb-4">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "#FEF3C7" }}>
                  <Calendar size={17} style={{ color: "#F59E0B" }} />
                </div>
                <span className="text-xs font-bold" style={{ color: "#F59E0B" }}>
                  Atenção
                </span>
              </div>
              <p className="text-3xl font-extrabold leading-none mb-1.5" style={{ color: "#1A2B4A" }}>
                18
              </p>
              <p className="text-xs font-semibold" style={{ color: "#6B7280" }}>
                Prazos Próximos
              </p>
              <div className="mt-3 flex items-center gap-1.5">
                <Circle size={7} className="fill-current" style={{ color: "#F59E0B" }} />
                <span className="text-xs" style={{ color: "#6B7280" }}>
                  Vencendo em até 30 dias
                </span>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-white rounded-xl p-5 border" style={{ borderColor: "#E2E8F0" }}>
              <div className="flex items-start justify-between mb-4">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "#FEE2E2" }}>
                  <AlertTriangle size={17} style={{ color: "#C62828" }} />
                </div>
                <span className="text-xs font-bold" style={{ color: "#C62828" }}>
                  Crítico
                </span>
              </div>
              <p className="text-3xl font-extrabold leading-none mb-1.5" style={{ color: "#1A2B4A" }}>
                12
              </p>
              <p className="text-xs font-semibold" style={{ color: "#6B7280" }}>
                Evidências Pendentes
              </p>
              <div className="mt-3 flex items-center gap-1.5">
                <Circle size={7} className="fill-current" style={{ color: "#C62828" }} />
                <span className="text-xs" style={{ color: "#6B7280" }}>
                  Aguardando envio ou validação
                </span>
              </div>
            </div>
          </div>

          {/* SECTION 2 — MAPA DE PRIORIDADES */}
          <div className="bg-white rounded-xl border" style={{ borderColor: "#E2E8F0" }}>
            <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: "1px solid #E2E8F0" }}>
              <div>
                <h2 className="text-sm font-extrabold" style={{ color: "#1A2B4A" }}>
                  Mapa de Prioridades Ambientais
                </h2>
                <p className="text-xs mt-0.5" style={{ color: "#6B7280" }}>
                  Obrigações organizadas por urgência de vencimento
                </p>
              </div>
              <button className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors hover:bg-slate-50" style={{ color: "#2E60AD", border: "1px solid #E2E8F0" }}>
                <ExternalLink size={12} />
                Ver todas
              </button>
            </div>
            <div className="grid grid-cols-4 gap-0 p-4">
              {/* Crítico */}
              <div className="pr-3" style={{ borderRight: "1px solid #E2E8F0" }}>
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: "#C62828" }} />
                  <span className="text-xs font-extrabold uppercase tracking-wider" style={{ color: "#C62828" }}>
                    Crítico
                  </span>
                  <span className="ml-auto text-xs font-bold px-1.5 py-0.5 rounded" style={{ background: "#FEE2E2", color: "#C62828", fontFamily: "'JetBrains Mono', monospace" }}>
                    0–7 dias
                  </span>
                </div>
                {RISK_ITEMS.critico.map((item) => (
                  <RiskCard key={item.code} item={item} dias={item.dias} />
                ))}
              </div>

              {/* Urgente */}
              <div className="px-3" style={{ borderRight: "1px solid #E2E8F0" }}>
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: "#F59E0B" }} />
                  <span className="text-xs font-extrabold uppercase tracking-wider" style={{ color: "#92400E" }}>
                    Urgente
                  </span>
                  <span className="ml-auto text-xs font-bold px-1.5 py-0.5 rounded" style={{ background: "#FEF3C7", color: "#92400E", fontFamily: "'JetBrains Mono', monospace" }}>
                    8–15 dias
                  </span>
                </div>
                {RISK_ITEMS.urgente.map((item) => (
                  <RiskCard key={item.code} item={item} dias={item.dias} />
                ))}
              </div>

              {/* Atenção */}
              <div className="px-3" style={{ borderRight: "1px solid #E2E8F0" }}>
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: "#2E60AD" }} />
                  <span className="text-xs font-extrabold uppercase tracking-wider" style={{ color: "#2E60AD" }}>
                    Atenção
                  </span>
                  <span className="ml-auto text-xs font-bold px-1.5 py-0.5 rounded" style={{ background: "#EBF0F8", color: "#2E60AD", fontFamily: "'JetBrains Mono', monospace" }}>
                    16–30 dias
                  </span>
                </div>
                {RISK_ITEMS.atencao.map((item) => (
                  <RiskCard key={item.code} item={item} dias={item.dias} />
                ))}
              </div>

              {/* Planejado */}
              <div className="pl-3">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: "#6B7280" }} />
                  <span className="text-xs font-extrabold uppercase tracking-wider" style={{ color: "#6B7280" }}>
                    Planejado
                  </span>
                  <span className="ml-auto text-xs font-bold px-1.5 py-0.5 rounded" style={{ background: "#F3F4F6", color: "#6B7280", fontFamily: "'JetBrains Mono', monospace" }}>
                    31+ dias
                  </span>
                </div>
                {RISK_ITEMS.planejado.map((item) => (
                  <RiskCard key={item.code} item={item} dias={item.dias} />
                ))}
              </div>
            </div>
          </div>

          {/* SECTION 3 — VISÃO OPERACIONAL */}
          <div className="grid gap-6" style={{ gridTemplateColumns: "1fr 380px" }}>
            {/* Próximos Vencimentos */}
            <div className="bg-white rounded-xl border" style={{ borderColor: "#E2E8F0" }}>
              <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: "1px solid #E2E8F0" }}>
                <div>
                  <h2 className="text-sm font-extrabold" style={{ color: "#1A2B4A" }}>
                    Próximos Vencimentos
                  </h2>
                  <p className="text-xs mt-0.5" style={{ color: "#6B7280" }}>
                    Obrigações por data de prazo
                  </p>
                </div>
                <button className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors hover:bg-slate-50" style={{ color: "#2E60AD", border: "1px solid #E2E8F0" }}>
                  <Download size={12} />
                  Exportar
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr style={{ borderBottom: "1px solid #E2E8F0" }}>
                      {["Obrigação", "Licença", "Responsável", "Prazo", "Status", "Ações"].map((col) => (
                        <th
                          key={col}
                          className="px-6 py-3 text-left font-bold uppercase tracking-wider"
                          style={{ color: "#6B7280", fontSize: 10, fontFamily: "'JetBrains Mono', monospace" }}
                        >
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {VENCIMENTOS.map((row, i) => (
                      <tr
                        key={i}
                        className="transition-colors hover:bg-slate-50"
                        style={{ borderBottom: i < VENCIMENTOS.length - 1 ? "1px solid #F4F5F7" : "none" }}
                      >
                        <td className="px-6 py-3.5 font-semibold" style={{ color: "#1A2B4A", maxWidth: 220 }}>
                          <span className="block truncate">{row.obrigacao}</span>
                        </td>
                        <td className="px-6 py-3.5" style={{ fontFamily: "'JetBrains Mono', monospace", color: "#2E60AD", fontWeight: 600 }}>
                          {row.licenca}
                        </td>
                        <td className="px-6 py-3.5">
                          <div className="flex items-center gap-2">
                            <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-xs" style={{ background: "#EBF0F8", color: "#2E60AD" }}>
                              {row.responsavel[0]}
                            </div>
                            <span style={{ color: "#6B7280" }}>{row.responsavel}</span>
                          </div>
                        </td>
                        <td className="px-6 py-3.5 font-semibold" style={{ fontFamily: "'JetBrains Mono', monospace", color: "#1A2B4A" }}>
                          {row.prazo}
                        </td>
                        <td className="px-6 py-3.5">
                          <StatusBadge status={row.status} />
                        </td>
                        <td className="px-6 py-3.5">
                          <button className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors" style={{ color: "#6B7280" }}>
                            <ExternalLink size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Activity Timeline */}
            <div className="space-y-4">
               <div className="bg-white rounded-xl border p-5" style={{ borderColor: "#E2E8F0" }}>
                  <h2 className="text-sm font-extrabold mb-4" style={{ color: "#1A2B4A" }}>
                    Atividade Recente
                  </h2>
                  <div className="space-y-5">
                    {TIMELINE.map((item, i) => (
                      <div key={i} className="flex gap-3 relative">
                        {i < TIMELINE.length - 1 && (
                          <div className="absolute left-[13.5px] top-7 bottom-[-20px] w-px bg-slate-200" />
                        )}
                        <TimelineIcon tipo={item.tipo} />
                        <div className="min-w-0">
                          <div className="flex items-center justify-between gap-2 mb-0.5">
                            <p className="text-xs font-bold truncate" style={{ color: "#1A2B4A" }}>{item.acao}</p>
                            <span className="text-[10px] font-bold" style={{ color: "#94A3B8" }}>{item.hora}</span>
                          </div>
                          <p className="text-[11px] leading-relaxed mb-1" style={{ color: "#64748B" }}>{item.detalhe}</p>
                          <div className="flex items-center gap-1">
                            <User size={10} className="text-slate-400" />
                            <span className="text-[10px] font-semibold" style={{ color: "#94A3B8" }}>{item.usuario}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
               </div>

               <div className="bg-indigo-900 rounded-xl p-5 text-white shadow-lg overflow-hidden relative">
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-7 h-7 rounded-lg bg-indigo-500/30 flex items-center justify-center">
                        <Activity size={14} className="text-indigo-200" />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider text-indigo-200">Visão Geral</span>
                    </div>
                    <p className="text-xs font-medium text-indigo-100 leading-relaxed">
                      Seu índice de conformidade subiu para <strong className="text-white">92.4%</strong> este mês. 
                      Continue monitorando as evidências críticas para atingir a meta.
                    </p>
                  </div>
                  <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/5 rounded-full blur-2xl" />
               </div>
            </div>
          </div>

          <div className="grid grid-cols-5 gap-4">
             {CONFORMIDADE.map((item, i) => (
               <div key={i} className="bg-white rounded-xl p-4 border" style={{ borderColor: "#E2E8F0" }}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${item.cor}12` }}>
                      <item.icon size={15} style={{ color: item.cor }} />
                    </div>
                    <span className="text-xs font-extrabold" style={{ color: item.cor }}>{item.pct}%</span>
                  </div>
                  <p className="text-xs font-extrabold mb-1" style={{ color: "#1A2B4A" }}>{item.label}</p>
                  <p className="text-[10px] font-bold" style={{ color: "#94A3B8" }}>{item.obrigacoes} obrigações</p>
                  <div className="mt-3 h-1 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${item.pct}%`, background: item.cor }} />
                  </div>
               </div>
             ))}
          </div>

          <div className="bg-amber-50 rounded-xl border border-amber-200 p-5">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
                <AlertTriangle size={18} className="text-amber-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-extrabold text-amber-900 mb-2">Insights da IA Ambiental</h3>
                <div className="space-y-2">
                  {INSIGHTS.map((insight, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-amber-400" />
                      <p className="text-xs font-medium text-amber-800 leading-relaxed">{insight.texto}</p>
                    </div>
                  ))}
                </div>
              </div>
              <button className="text-xs font-bold px-3 py-1.5 bg-amber-100 text-amber-700 rounded-lg hover:bg-amber-200 transition-colors">
                Ver Insights
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
