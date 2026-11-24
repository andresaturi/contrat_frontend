import React from "react";
import Capitalize from "../utils/Capitalize";
import { maskPhone } from "../utils/masks";
import { 
  User, Mail, Phone, Briefcase, MapPin, Calendar, 
  FileText, RotateCcw, Trash2, Save, Sparkles, 
  CheckCircle2, AlertTriangle, Lightbulb 
} from "lucide-react";

const CandidaturaCard = React.memo(function CandidaturaCard({
  c,
  loadingId,
  onToggleDescartar,
  curriculoBase,
  obsValue,
  onChangeObs,
  onSaveObs,
  savingObs,
  showVaga = true,
  candidaturaKey = c.id,
  onGerarCompatibilidade,
  loadingIA,
}) {
  const isDiscarded = !!c.discarded_at;

  const getScoreColors = (compatibilidade) => {
    const comp = compatibilidade?.toLowerCase();
    if (comp === "alta") return { text: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500/20", progress: "from-emerald-500 to-teal-500" };
    if (comp === "média" || comp === "media") return { text: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/20", progress: "from-amber-500 to-orange-500" };
    return { text: "text-rose-500", bg: "bg-rose-500/10", border: "border-rose-500/20", progress: "from-rose-500 to-red-500" };
  };

 return (
  <div className={`border rounded-2xl p-6 transition-all duration-300 bg-white ${
    isDiscarded 
      ? "border-rose-100 bg-rose-50/10 shadow-sm" 
      : "border-slate-100 shadow-sm hover:shadow-xl hover:border-slate-200/80"
  }`}>
    
    {/* HEADER / PRINCIPAL */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
      
      {/* COLUNA 1: DADOS DO CANDIDATO */}
      <div className="space-y-2 text-left">
        <div className="flex items-center gap-2">
          <div className={`p-2 rounded-xl ${isDiscarded ? 'bg-rose-100 text-rose-600' : 'bg-slate-100 text-slate-600'}`}>
            <User className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 tracking-tight text-base">
              {Capitalize(c.user?.name) || "Candidato sem nome"}
            </h3>
            {isDiscarded && (
              <span className="inline-flex items-center gap-1 mt-0.5 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-rose-100 text-rose-700">
                Candidatura Descartada
              </span>
            )}
          </div>
        </div>

        <div className="space-y-1.5 pl-10 text-xs font-medium text-slate-500">
          <p className="flex items-center gap-2 truncate">
            <Mail className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
            <span>{c.user?.email || "-"}</span>
          </p>
          <p className="flex items-center gap-2">
            <Phone className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
            <span>{maskPhone(c.user?.candidato?.telefone) || "-"}</span>
          </p>
        </div>
      </div>

      {/* COLUNA 2: VAGA CONTEXTUAL */}
      {showVaga ? (
        <div className="space-y-2 text-left lg:border-l lg:border-slate-100 lg:pl-6">
          <div className="flex items-center gap-2 text-slate-700 font-semibold text-sm">
            <Briefcase className="w-4 h-4 text-slate-400" />
            <span className="truncate">{Capitalize(c.vaga?.titulo) || "-"}</span>
          </div>
          
          <div className="space-y-1 pl-6 text-xs text-slate-500 font-medium">
            <p className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              <span>
                {Capitalize(c.vaga?.area) || "-"} • {Capitalize(c.vaga?.cidade?.nome) || "-"} - {Capitalize(c.vaga?.cidade?.estado?.uf) || ""}
              </span>
            </p>
            <p className="inline-flex gap-2 mt-1 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100 text-slate-600">
              <span>{c.vaga?.modalidade || "-"}</span>
              <span className="text-slate-300">•</span>
              <span>{c.vaga?.tipo || "-"}</span>
            </p>
          </div>
        </div>
      ) : (
        <div className="hidden lg:block" />
      )}

      {/* COLUNA 3: DATAS E AÇÕES DE TRIAGEM */}
      <div className="flex flex-col sm:flex-row lg:flex-col justify-between lg:items-end gap-4 lg:text-right text-xs font-medium text-slate-500 w-full pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-100">
        <div className="space-y-1">
          <p className="flex items-center lg:justify-end gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span>Aplicado em: {c.created_at ? new Date(c.created_at).toLocaleDateString("pt-BR") : "-"}</span>
          </p>
          {isDiscarded && (
            <p className="text-rose-600 font-semibold">
              Descartado em: {new Date(c.discarded_at).toLocaleDateString("pt-BR")}
            </p>
          )}
        </div>

        {/* COMPONENTE DE BOTÕES */}
        <div className="flex flex-wrap items-center gap-2 lg:justify-end">
          {c.user?.uuid && (
            <a
              href={`${import.meta.env.VITE_API_URL}/curriculos/${c.user.uuid}/view`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-slate-200 rounded-xl text-slate-700 bg-white hover:bg-slate-50 transition font-bold"
            >
              <FileText className="w-3.5 h-3.5 text-slate-400" />
              Ver Currículo
            </a>
          )}

          <button
            onClick={() => onToggleDescartar(c)}
            disabled={loadingId === candidaturaKey}
            className={`inline-flex bg-red-500 items-center gap-1.5 px-3 py-2 rounded-xl text-white font-bold transition active:scale-[0.98] disabled:opacity-50 ${
              isDiscarded
                ? "bg-emerald-600 hover:bg-red-700"
                : "bg-slate-100 text-slate-700 border border-red-200 hover:bg-red-700"
            }`}
          >
            {loadingId === candidaturaKey ? (
              <span>Aguarde...</span>
            ) : isDiscarded ? (
              <>
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restaurar</span>
              </>
            ) : (
              <>
                <Trash2 className="w-3.5 h-3.5 text-slate-100" />
                <span>Descartar</span>
              </>
            )}
          </button>

          {/* BOTÃO DA INTELIGÊNCIA ARTIFICIAL ESTILIZADO */}
          <button
            onClick={() => onGerarCompatibilidade(c)}
            disabled={loadingIA === candidaturaKey}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-xs shadow-md shadow-indigo-600/20 hover:from-violet-700 hover:to-indigo-700 transition relative overflow-hidden group active:scale-[0.98] disabled:opacity-60"
          >
            <Sparkles className={`w-3.5 h-3.5 ${loadingIA === candidaturaKey ? 'animate-spin' : 'animate-pulse'}`} />
            <span>{loadingIA === candidaturaKey ? "Analisando..." : "Análise IA"}</span>
          </button>
        </div>

      </div>
    </div>

    {/* SEÇÃO DA EXIBIÇÃO DOS DADOS DA IA (EXCLUSIVO) */}
    {c.parecer_i_a && (() => {
      const colors = getScoreColors(c.parecer_i_a.compatibilidade);
      return (
        <div className="mt-5 border border-slate-100 rounded-2xl bg-slate-800 p-5 text-left text-white shadow-inner relative overflow-hidden">
          {/* Luz de fundo decorativa artificial */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Cabeçalho da IA */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-3.5 mb-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
                <Sparkles className="w-4 h-4 text-indigo-400" />
              </div>
              {/* <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Match de IA Inteligente</h4>
                <p className="text-[10px] text-slate-500 font-mono">Modelo: {c.parecer_i_a.modelo}</p>
              </div> */}
            </div>

            {/* Badge de Score flutuante */}
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border ${colors.bg} ${colors.border}`}>
              <span className={`text-xs font-black uppercase tracking-wide ${colors.text}`}>
                {c.parecer_i_a.compatibilidade}
              </span>
              <span className="text-slate-600">|</span>
              <span className="text-sm font-black text-white">{c.parecer_i_a.score}%</span>
            </div>
          </div>

          {/* Corpo do parecer */}
          <div className="space-y-4">
            {/* Resumo executivo */}
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-1">
                <Lightbulb className="w-3 h-3" /> Resumo do Parecer
              </span>
              <p className="text-xs text-slate-300 leading-relaxed font-medium">
                {c.parecer_i_a.resumo}
              </p>
            </div>

            {/* Grid Prós e Contras */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              {/* Pontos Fortes */}
              {c.parecer_i_a.pontos_fortes?.length > 0 && (
                <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-3 space-y-2">
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Pontos Fortes
                  </span>
                  <ul className="space-y-1.5">
                    {c.parecer_i_a.pontos_fortes.map((ponto, idx) => (
                      <li key={idx} className="text-xs text-slate-400 list-disc list-inside leading-normal font-medium">
                        {ponto}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Pontos de Atenção */}
              {c.parecer_i_a.pontos_atencao?.length > 0 && (
                <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-3 space-y-2">
                  <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" /> Pontos de Atenção
                  </span>
                  <ul className="space-y-1.5">
                    {c.parecer_i_a.pontos_atencao.map((ponto, idx) => (
                      <li key={idx} className="text-xs text-slate-400 list-disc list-inside leading-normal font-medium">
                        {ponto}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Recomendação Final */}
            {c.parecer_i_a.recomendacao && (
              <div className="flex items-center gap-2 pt-1 border-t border-slate-900">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Ação sugerida pela IA:</span>
                <span className={`text-[11px] font-extrabold uppercase tracking-wide px-2 py-0.5 rounded ${
                  c.parecer_i_a.recomendacao.toLowerCase() === 'descartar' 
                    ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' 
                    : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                }`}>
                  {c.parecer_i_a.recomendacao}
                </span>
              </div>
            )}
          </div>
        </div>
      );
    })()}

    {/* BLOCO DE NOTAS INTERNAS */}
    <div className="mt-5 pt-4 border-t border-slate-100/80">
      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5 text-left">
        Observações do Recrutador (Interno)
      </label>

      <div className="relative">
        <textarea
          className="w-full border border-slate-200 rounded-xl p-3 text-sm text-slate-800 placeholder-slate-400 bg-slate-50/50 focus:bg-white focus:border-slate-300 focus:ring-0 transition resize-none leading-relaxed"
          rows={2}
          placeholder="Adicione notas sobre a entrevista, pretensão salarial ou perfil técnico..."
          value={obsValue}
          onChange={(e) => onChangeObs(candidaturaKey, e.target.value)}
        />

        <div className="mt-2 flex justify-end">
          <button
            onClick={() => onSaveObs(c)}
            disabled={savingObs}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-sm transition disabled:opacity-50 active:scale-[0.98]"
          >
            <Save className="w-3.5 h-3.5" />
            {savingObs ? "Salvando..." : "Salvar Nota"}
          </button>
        </div>
      </div>
    </div>
  </div>
);
});

export default CandidaturaCard;
