
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
    ArrowLeft,
    Briefcase,
    Sparkles,
    MessageCircle,
} from "lucide-react";

import servicoService from "../../services/servicoService";
import Capitalize from "../../utils/Capitalize";

export default function ServicoDetalhes() {
    const { uuid } = useParams();

    const [servico, setServico] = useState(null);
    const [loading, setLoading] = useState(true);
    const [erro, setErro] = useState(false);

    useEffect(() => {
        const carregarServico = async () => {
            try {
                setLoading(true);
                setErro(false);

                const response = await servicoService.buscar(uuid);

                setServico(response);
            } catch (error) {
                console.error("Erro ao carregar serviço:", error);
                setErro(true);
            } finally {
                setLoading(false);
            }
        };

        carregarServico();
    }, [uuid]);

    if (loading) {
        return (
            <div className="max-w-5xl mx-auto px-4 py-12 animate-pulse">
                <div className="h-5 w-32 bg-slate-200 rounded mb-8" />
                <div className="h-80 bg-slate-200 rounded-2xl mb-8" />
                <div className="h-8 bg-slate-200 rounded w-2/3 mb-4" />
                <div className="h-4 bg-slate-200 rounded w-full mb-3" />
                <div className="h-4 bg-slate-200 rounded w-5/6" />
            </div>
        );
    }

    if (erro || !servico) {
        return (
            <div className="max-w-3xl mx-auto px-4 py-20 text-center">
                <div className="w-16 h-16 rounded-2xl bg-rose-50 flex items-center justify-center mx-auto mb-5">
                    <Briefcase className="w-8 h-8 text-rose-400" />
                </div>

                <h1 className="text-xl font-bold text-slate-900">
                    Serviço não encontrado
                </h1>

                <p className="text-sm text-slate-500 mt-2">
                    Este serviço pode ter sido removido ou não está mais disponível.
                </p>

                <Link
                    to="/servicos"
                    className="inline-flex items-center gap-2 mt-6 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold transition"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Voltar aos serviços
                </Link>
            </div>
        );
    }

    const whatsapp = (servico.whatsapp || "").replace(/\D/g, "");

    const whatsappLink = whatsapp
        ? `https://wa.me/55${whatsapp}?text=${encodeURIComponent(
            `Olá! Tenho interesse no serviço "${servico.titulo}". Gostaria de obter mais informações.`
        )}`
        : null;

    return (
        <div className="min-h-screen bg-slate-50">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 md:py-12">

                {/* Voltar */}
                <Link
                    to="/servicos"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600 transition mb-6"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Voltar para serviços
                </Link>

                <article className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

                    {/* Imagem principal */}
                    {servico.imagem_url != null && (
                        <div className="relative w-full h-64 sm:h-80 md:h-[420px] bg-slate-100">
                                <img
                                    src={servico.imagem_url}
                                    alt={servico.titulo}
                                    className="w-full h-full object-cover"
                                />
                        </div>
                    )}

                    {/* Conteúdo */}
                    <div className="p-6 sm:p-8 md:p-10">
                        <div className="flex items-center justify-between mb-4">
                            <span className="inline-flex items-center gap-2 bg-white/95 text-emerald-700 border border-emerald-200 rounded-full px-3 py-1.5 text-xs font-bold shadow-sm">
                                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                                Disponível
                            </span>
                        </div>                        

                        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                            {Capitalize(servico.titulo)}
                        </h1>

                        <div className="w-16 h-1 bg-blue-600 rounded-full my-6" />

                        <section>
                            <h2 className="text-lg font-bold text-slate-900 mb-4">
                                Sobre o serviço
                            </h2>

                            <div className="text-slate-600 text-base leading-relaxed whitespace-pre-line break-words">
                                {Capitalize(servico.descricao)}
                            </div>
                        </section>

                        {/* Contato via WhatsApp */}
                        {whatsappLink && (
                            <div className="mt-8 pt-6 border-t border-slate-100">
                                <a
                                    href={whatsappLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 rounded-xl bg-green-600 hover:bg-green-700 text-white text-sm font-bold transition shadow-sm"
                                >
                                    <MessageCircle className="w-5 h-5" />
                                    Falar com anunciante pelo WhatsApp
                                </a>

                                <p className="text-xs text-slate-400 mt-3">
                                    Entre em contato diretamente com o responsável pelo serviço.
                                </p>
                            </div>
                        )}

                    </div>
                </article>

                {/* Rodapé */}
                <div className="mt-6 flex justify-center">
                    <Link
                        to="/servicos"
                        className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-blue-600 transition"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Voltar para a vitrine de serviços
                    </Link>
                </div>

            </div>
        </div>
    );
}
