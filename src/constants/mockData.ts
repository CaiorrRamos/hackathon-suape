import { 
  LayoutDashboard, 
  FileText, 
  CheckSquare, 
  Paperclip, 
  ShieldCheck, 
  BarChart2, 
  Settings,
  Droplets,
  Wind,
  Trash2,
  Mountain,
  Leaf
} from "lucide-react";

export const SEGMENTS = [
  { label: "Em Dia", pct: 60, color: "#2E7D32" },
  { label: "Em Atenção", pct: 25, color: "#F59E0B" },
  { label: "Crítico", pct: 15, color: "#C62828" },
];

export const SEGMENT_DETAILS: Record<string, { count: number; items: { code: string; name: string; prazo: string }[] }> = {
  "Em Dia": {
    count: 52,
    items: [
      { code: "LO-2026-022", name: "Monitoramento Fauna Costeira", prazo: "10/07/2026" },
      { code: "LAO-2026-007", name: "Programa de Educação Ambiental", prazo: "15/07/2026" },
      { code: "LI-2026-009", name: "Renovação Licença de Operação", prazo: "03/08/2026" },
      { code: "LAO-2026-041", name: "Inventário de Emissões GEE", prazo: "20/08/2026" },
    ],
  },
  "Em Atenção": {
    count: 22,
    items: [
      { code: "LAO-2026-031", name: "Compensação de Supressão Vegetal", prazo: "28/06/2026" },
      { code: "LO-2025-112", name: "Auditoria de Resíduos Sólidos", prazo: "01/07/2026" },
      { code: "LO-2026-018", name: "Relatório Semestral IBAMA", prazo: "30/06/2026" },
    ],
  },
  "Crítico": {
    count: 13,
    items: [
      { code: "LO-2026-014", name: "Monitoramento Efluentes Industriais", prazo: "21/06/2026" },
      { code: "LA-2025-089", name: "Relatório de Emissões Atmosféricas", prazo: "23/06/2026" },
      { code: "LI-2026-002", name: "Plano de Contingência Hídrica", prazo: "24/06/2026" },
    ],
  },
};

export const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: FileText, label: "Licenças" },
  { icon: CheckSquare, label: "Condicionantes" },
  { icon: Paperclip, label: "Evidências" },
  { icon: ShieldCheck, label: "Conformidade" },
  { icon: BarChart2, label: "Relatórios" },
  { icon: Settings, label: "Configurações" },
];

export const RISK_ITEMS = {
  critico: [
    { code: "LO-2026-014", name: "Monitoramento Efluentes Industriais", responsavel: "Ana Costa", dias: 3 },
    { code: "LA-2025-089", name: "Relatório de Emissões Atmosféricas", responsavel: "Pedro Lima", dias: 5 },
    { code: "LI-2026-002", name: "Plano de Contingência Hídrica", responsavel: "Marta Reis", dias: 6 },
  ],
  urgente: [
    { code: "LAO-2026-031", name: "Compensação de Supressão Vegetal", responsavel: "Carlos Viana", dias: 10 },
    { code: "LO-2025-112", name: "Auditoria de Resíduos Sólidos", responsavel: "Fernanda Cruz", dias: 13 },
  ],
  atencao: [
    { code: "LO-2026-022", name: "Monitoramento Fauna Costeira", responsavel: "Lucas Mendes", dias: 22 },
    { code: "LAO-2026-007", name: "Programa de Educação Ambiental", responsavel: "Sofia Barros", dias: 27 },
    { code: "LO-2026-018", name: "Relatório Semestral IBAMA", responsavel: "Ana Costa", dias: 29 },
  ],
  planejado: [
    { code: "LI-2026-009", name: "Renovação Licença de Operação", responsavel: "Pedro Lima", dias: 45 },
    { code: "LAO-2026-041", name: "Inventário de Emissões GEE", responsavel: "Marta Reis", dias: 62 },
  ],
};

export const VENCIMENTOS = [
  { obrigacao: "Monitoramento Efluentes Industriais", licenca: "LO-2026-014", responsavel: "Ana Costa", prazo: "21/06/2026", status: "critico" },
  { obrigacao: "Relatório de Emissões Atmosféricas", licenca: "LA-2025-089", responsavel: "Pedro Lima", prazo: "23/06/2026", status: "critico" },
  { obrigacao: "Compensação de Supressão Vegetal", licenca: "LAO-2026-031", responsavel: "Carlos Viana", prazo: "28/06/2026", status: "atencao" },
  { obrigacao: "Auditoria de Resíduos Sólidos", licenca: "LO-2025-112", responsavel: "Fernanda Cruz", prazo: "01/07/2026", status: "atencao" },
  { obrigacao: "Monitoramento Fauna Costeira", licenca: "LO-2026-022", responsavel: "Lucas Mendes", prazo: "10/07/2026", status: "emdia" },
  { obrigacao: "Programa de Educação Ambiental", licenca: "LAO-2026-007", responsavel: "Sofia Barros", prazo: "15/07/2026", status: "emdia" },
];

export const EVIDENCIAS = [
  { nome: "Laudo_Efluentes_Jun2026.pdf", tipo: "PDF", responsavel: "Ana Costa", data: "17/06/2026", status: "pendente" },
  { nome: "Relatorio_Atmosferico_Q2.xlsx", tipo: "XLS", responsavel: "Pedro Lima", data: "16/06/2026", status: "revisao" },
  { nome: "Foto_Supressao_Vegetal_B3.jpg", tipo: "IMG", responsavel: "Carlos Viana", data: "15/06/2026", status: "validado" },
  { nome: "ART_Monitoramento_Fauna.pdf", tipo: "PDF", responsavel: "Lucas Mendes", data: "14/06/2026", status: "validado" },
  { nome: "Planilha_Residuos_Maio2026.xlsx", tipo: "XLS", responsavel: "Fernanda Cruz", data: "12/06/2026", status: "revisao" },
  { nome: "Certificado_Descarte_PCBs.pdf", tipo: "PDF", responsavel: "Marta Reis", data: "10/06/2026", status: "validado" },
];

export const CONFORMIDADE = [
  { label: "Água", pct: 94, icon: Droplets, obrigacoes: 31, cor: "#2E60AD" },
  { label: "Ar", pct: 87, icon: Wind, obrigacoes: 18, cor: "#F59E0B" },
  { label: "Resíduos", pct: 91, icon: Trash2, obrigacoes: 24, cor: "#2E7D32" },
  { label: "Solo", pct: 96, icon: Mountain, obrigacoes: 12, cor: "#2E60AD" },
  { label: "Biodiversidade", pct: 89, icon: Leaf, obrigacoes: 19, cor: "#2E7D32" },
];

export const TIMELINE = [
  { tipo: "evidencia", acao: "Nova evidência enviada", detalhe: "Laudo_Efluentes_Jun2026.pdf anexado à LO-2026-014", usuario: "Ana Costa", hora: "14:32" },
  { tipo: "licenca", acao: "Licença cadastrada", detalhe: "LAO-2026-041 — Inventário de Emissões GEE registrado no sistema", usuario: "Marta Reis", hora: "11:15" },
  { tipo: "validacao", acao: "Condicionante validada", detalhe: "Item 4.2 — Plano de Gerenciamento de Resíduos aprovado pelo CPRH", usuario: "Carlos Viana", hora: "09:48" },
  { tipo: "prazo", acao: "Prazo atualizado", detalhe: "LO-2025-112 prorrogado até 01/07/2026 mediante ofício nº 214/2026", usuario: "Fernanda Cruz", hora: "09:03" },
  { tipo: "responsavel", acao: "Responsável alterado", detalhe: "LAO-2026-031 transferido de João Souza para Carlos Viana", usuario: "Admin", hora: "08:20" },
];

export const INSIGHTS = [
  { nivel: "critico", texto: "3 condicionantes vencem nos próximos 7 dias. Ação imediata necessária para LO-2026-014, LA-2025-089 e LI-2026-002." },
  { nivel: "atencao", texto: "2 evidências estão aguardando validação há mais de 48h. Acesso rápido disponível em Evidências Recentes." },
  { nivel: "risco", texto: "Licença LO-2026-014 possui risco elevado de atraso. Relatório de efluentes ainda não foi protocolado no INEA." },
];
