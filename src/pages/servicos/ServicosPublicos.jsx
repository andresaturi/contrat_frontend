
import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import servicoService from "../../services/servicoService";
import {
    Briefcase,
    Sparkles,
    Plus,
    RefreshCw,
} from "lucide-react";
import { Capitalize } from "../../utils/Capitalize";

export default function ServicosPublicos() {
    const [servicos, setServicos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [erro, setErro] = useState(false);

    const carregarServicos = useCallback(async () => {
        setLoading(true);
        setErro(false);

        try {
            const response = await servicoService.listar();
            setServicos(response.data || []);
        } catch (error) {
            console.error("Erro ao carregar serviços:", error);
            setErro(true);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        carregarServicos();
    }, [carregarServicos]);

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
                            className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm animate-pulse"
                        >
                            <div className="h-48 bg-slate-100" />
                            <div className="p-6 space-y-4">
                                <div className="h-5 bg-slate-100 rounded-lg w-3/4" />
                                <div className="h-3.5 bg-slate-100 rounded w-full" />
                                <div className="h-3.5 bg-slate-100 rounded w-5/6" />
                            </div>
                        </div>
                    ))}
                </div>
            ) : erro ? (
                <div className="bg-rose-50 border border-rose-200 rounded-2xl p-8 text-center">
                    <h2 className="text-lg font-bold text-rose-900">
                        Não foi possível carregar os serviços
                    </h2>

                    <p className="text-sm text-rose-700 mt-2">
                        Verifique sua conexão e tente novamente.
                    </p>

                    <button
                        onClick={carregarServicos}
                        className="mt-4 inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-blue-600 text-white text-sm font-bold hover:bg-blue-700"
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
                        className="mt-6 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition"
                    >
                        <Plus className="w-4 h-4" />
                        Divulgue seu serviço
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {servicos.map((servico) => (
                      <Link
                            key={servico.uuid}
                            to={`/servicos/${servico.uuid}`}
                            className="group bg-white border border-slate-200/80 hover:border-blue-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col"
                        >
                        <div
                            key={servico.uuid}
                            className="group bg-white border border-slate-200/80 hover:border-blue-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col"
                        >
                            {/* Imagem */}
                            <div className="relative h-48 bg-slate-100 overflow-hidden">
                                {servico.imagem_url ? (
                                    <img
                                        src={servico.imagem_url}
                                        alt={servico.titulo}
                                        loading="lazy"
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center">
                                        <Briefcase className="w-12 h-12 text-slate-300" />
                                    </div>
                                )}

                                <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/95 text-emerald-700 border border-emerald-200/70 shadow-sm">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                    Disponível
                                </span>
                            </div>

                            {/* Informações */}
                            <div className="p-6 flex flex-col flex-1">
                                <h2 className="font-bold text-lg text-slate-900 tracking-tight group-hover:text-blue-600 transition-colors line-clamp-2">
                                    {Capitalize(servico.titulo)}
                                </h2>

                                <p className="text-sm text-slate-600 leading-relaxed mt-2.5 whitespace-pre-line line-clamp-3">
                                    {Capitalize(servico.descricao)}
                                </p>

                                <div className="mt-auto pt-6">
                                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-400">
                                        <span>Serviço divulgado</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                      </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
