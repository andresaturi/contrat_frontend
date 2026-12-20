
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import servicoService from "../../services/servicoService";
import { Briefcase, Sparkles, Plus } from "lucide-react";
import Capitalize from "../../utils/Capitalize";

export default function ServicosPublicos() {
  const [servicos, setServicos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(false);

  useEffect(() => {
    const carregarServicos = async () => {
      try {
        const response = await servicoService.listar();
        setServicos(response.data || []);
      } catch (error) {
          console.error("Erro ao carregar serviços:", error);
          setErro(true);
      } finally {
          setLoading(false);
      }
    };

    carregarServicos();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-12 text-left">

      {/* Cabeçalho */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 pb-6 mb-8 border-b border-slate-200/80">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Vitrine de Serviços
          </span>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            <span className="w-2 h-7 bg-blue-600 rounded-full inline-block" />
            Encontre serviços
          </h1>

          <p className="text-sm font-medium text-slate-500 mt-1.5 pl-5">
            Conheça os serviços divulgados em nosso portal.
          </p>
        </div>

        <Link
          to="/meus-servicos"
          className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition shadow-sm shadow-blue-600/20 active:scale-[0.98]"
        >
          <Plus className="w-4 h-4 shrink-0" />
          Divulgue seu serviço
        </Link>
      </div>

      {/* Conteúdo */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-4 animate-pulse"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-slate-100" />
                <div className="w-16 h-5 rounded-full bg-slate-100" />
              </div>
              <div className="h-5 bg-slate-100 rounded-lg w-3/4" />
              <div className="space-y-2 pt-1">
                <div className="h-3.5 bg-slate-100 rounded w-full" />
                <div className="h-3.5 bg-slate-100 rounded w-5/6" />
                <div className="h-3.5 bg-slate-100 rounded w-2/3" />
              </div>
            </div>
          ))}
        </div>
      ) : erro ? (
        <div className="bg-rose-50/70 border border-rose-200 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="bg-rose-50 border border-rose-200 rounded-2xl p-8 text-center">
            <h2 className="text-lg font-bold text-rose-900">
                Não foi possível carregar os serviços
            </h2>
            <p className="text-sm text-rose-700 mt-2">
                Verifique sua conexão e tente novamente.
            </p>
            <button
                onClick={() => window.location.reload()}
                className="mt-4 px-5 py-2 rounded-xl bg-blue-600 text-white text-sm font-bold"
            >
                Tentar novamente
            </button>
          </div>

          <button
            type="button"
            onClick={carregarServicos}
            className="inline-flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition shadow-sm shadow-rose-600/20 active:scale-[0.98]"
          >
            <RefreshCw className="w-4 h-4" />
            Tentar novamente
          </button>
        </div>
      ) : servicos.length === 0 ? (
        <div className="bg-white border-2 border-dashed border-slate-200 rounded-2xl p-12 text-center">
          <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center mx-auto mb-4">
            <Briefcase className="w-6 h-6 text-slate-400" />
          </div>

          <h2 className="text-lg font-bold text-slate-900">
            Nenhum serviço disponível no momento
          </h2>

          <p className="text-sm font-medium text-slate-500 mt-1 max-w-md mx-auto">
            Novos serviços serão publicados regularmente. Volte em breve!
          </p>

          <Link
            to="/meus-servicos"
            className="mt-6 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition shadow-sm shadow-blue-600/20 active:scale-[0.98]"
          >
            <Plus className="w-4 h-4" />
            Divulgue seu serviço
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicos.map((servico) => (
            <div
              key={servico.uuid}
              className="group bg-white border border-slate-200/80 hover:border-blue-200 rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Briefcase className="w-5 h-5" />
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Disponível
                  </span>
                </div>

                <h2 className="font-bold text-lg text-slate-900 tracking-tight group-hover:text-blue-600 transition-colors line-clamp-2">
                  {Capitalize(servico.titulo)}
                </h2>

                <p className="text-sm text-slate-600 leading-relaxed mt-2.5 whitespace-pre-line line-clamp-3">
                  {Capitalize(servico.descricao)}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-400">
                <span>Serviço divulgado</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
