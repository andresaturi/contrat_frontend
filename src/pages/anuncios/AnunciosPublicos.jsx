import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import anuncioVagaService from "../../services/anuncioVagaService";
import { Briefcase, Sparkles, ArrowUpRight, Plus } from "lucide-react";

export default function AnunciosPublicos() {
  const [anuncios, setAnuncios] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const carregarAnuncios = async () => {
      try {
        const response = await anuncioVagaService.listar();
        setAnuncios(response.data || []);
      } catch (error) {
        console.error("Erro ao carregar anúncios:", error);
      } finally {
        setLoading(false);
      }
    };

    carregarAnuncios();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-12 text-left">
      {/* Cabeçalho */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 pb-6 mb-8 border-b border-slate-200/80">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Mural de Carreiras
          </span>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            <span className="w-2 h-7 bg-blue-600 rounded-full inline-block" />
            Oportunidades de emprego
          </h1>

          <p className="text-sm font-medium text-slate-500 mt-1.5 pl-5">
            Explore as vagas abertas e encontre o próximo passo da sua carreira.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">         

          <Link
            to="/meus-anuncios"
            className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition shadow-sm shadow-blue-600/20 active:scale-[0.98]"
          >
            <Plus className="w-4 h-4 shrink-0" />
            Publique sua vaga ou serviço em nosso portal
          </Link>
        </div>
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
      ) : anuncios.length === 0 ? (
        <div className="bg-white border-2 border-dashed border-slate-200 rounded-2xl p-12 text-center">
          <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center mx-auto mb-4">
            <Briefcase className="w-6 h-6 text-slate-400" />
          </div>

          <h2 className="text-lg font-bold text-slate-900">
            Nenhum anúncio disponível no momento
          </h2>

          <p className="text-sm font-medium text-slate-500 mt-1 max-w-md mx-auto">
            Novas oportunidades são publicadas regularmente. Volte em breve para conferir!
          </p>

          <Link
            to="/meus-anuncios"
            className="mt-6 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition shadow-sm shadow-blue-600/20 active:scale-[0.98]"
          >
            <Plus className="w-4 h-4" />
            Publique sua vaga ou serviço em nosso portal
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {anuncios.map((anuncio) => (
            <div
              key={anuncio.uuid}
              className="group bg-white border border-slate-200/80 hover:border-blue-200 rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Briefcase className="w-5 h-5" />
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Aberta
                  </span>
                </div>

                <h2 className="font-bold text-lg text-slate-900 tracking-tight group-hover:text-blue-600 transition-colors line-clamp-2">
                  {anuncio.titulo}
                </h2>

                <p className="text-sm text-slate-600 leading-relaxed mt-2.5 whitespace-pre-line line-clamp-3">
                  {anuncio.descricao}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-400 group-hover:text-blue-600 transition-colors">
                <span>Oportunidade verificada</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}