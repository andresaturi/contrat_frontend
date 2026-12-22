
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Plus,
    Briefcase,
    Calendar,
    Clock,
    Rocket,
    Trash2,
    AlertCircle,
    RefreshCw,
    MapPin,
} from "lucide-react";
import { toast } from "sonner";
import api from "../../services/api";
import { capitalize } from "../../utils/Capitalize";

export default function MeusAnuncios() {
    const navigate = useNavigate();

    const [vagas, setVagas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [erro, setErro] = useState("");

    const carregarVagas = async () => {
        try {
            setLoading(true);
            setErro("");

            const response = await api.get("/minhas-vagas");

            const dados = response.data?.data ?? response.data;
            setVagas(Array.isArray(dados) ? dados : []);
        } catch (error) {
            console.error("Erro ao carregar vagas:", error);
            setErro(
                error.response?.data?.message ||
                "Não foi possível carregar seus anúncios."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        carregarVagas();
    }, []);

    const excluirVaga = async (uuid) => {
        const confirmar = window.confirm(
            "Deseja realmente excluir esta vaga?"
        );

        if (!confirmar) return;

        try {
            await api.delete(`/minhas-vagas/${uuid}`);

            setVagas((prev) =>
                prev.filter((vaga) => vaga.uuid !== uuid)
            );

            toast.success("Vaga excluída com sucesso.");
        } catch (error) {
            console.error("Erro ao excluir vaga:", error);

            toast.error(
                error.response?.data?.message ||
                "Não foi possível excluir esta vaga."
            );
        }
    };

    const formatarData = (data) => {
        if (!data) return "-";

        return new Date(data).toLocaleDateString("pt-BR");
    };

    const normalizarStatus = (status) =>
        String(status || "").toLowerCase();

    const statusClasses = {
        pendente: "bg-amber-50 text-amber-700 border-amber-200",
        disponível: "bg-emerald-50 text-emerald-700 border-emerald-200",
        disponivel: "bg-emerald-50 text-emerald-700 border-emerald-200",
        expirada: "bg-slate-100 text-slate-600 border-slate-200",
        expirado: "bg-slate-100 text-slate-600 border-slate-200",
    };

    const statusDotClasses = {
        pendente: "bg-amber-500",
        disponível: "bg-emerald-500",
        disponivel: "bg-emerald-500",
        expirada: "bg-slate-400",
        expirado: "bg-slate-400",
    };

    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 md:py-10 text-left">

            {/* Cabeçalho */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 mb-8 border-b border-slate-200/80">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
                        <span className="w-2 h-7 bg-blue-600 rounded-full inline-block" />
                        Meus Anúncios
                    </h1>

                    <p className="text-sm font-medium text-slate-500 mt-1 pl-5">
                        Gerencie suas vagas e acompanhe suas publicações.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => navigate("/anunciar-vaga")}
                    className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition shadow-sm shadow-blue-600/20 active:scale-[0.98] w-full sm:w-auto"
                >
                    <Plus className="w-4 h-4" />
                    Nova vaga
                </button>
            </div>

            {/* Conteúdo */}
            {loading ? (
                <div className="bg-white border border-slate-100 rounded-2xl p-14 flex flex-col items-center justify-center gap-3 shadow-sm">
                    <div className="w-7 h-7 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                    <p className="text-sm font-medium text-slate-500">
                        Carregando seus anúncios...
                    </p>
                </div>
            ) : erro ? (
                <div className="bg-rose-50/70 border border-rose-200 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />

                        <div>
                            <h3 className="text-sm font-bold text-rose-900">
                                Ops! Algo deu errado
                            </h3>
                            <p className="text-xs font-medium text-rose-700 mt-0.5">
                                {erro}
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={carregarVagas}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-rose-200 text-xs font-bold text-rose-700 hover:bg-rose-50 transition shrink-0"
                    >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Tentar novamente
                    </button>
                </div>
            ) : vagas.length === 0 ? (
                <div className="bg-white border-2 border-dashed border-slate-200 rounded-2xl p-12 text-center">
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center mx-auto mb-4">
                        <Briefcase className="w-6 h-6 text-slate-400" />
                    </div>

                    <h2 className="text-lg font-bold text-slate-900">
                        Você ainda não possui anúncios
                    </h2>

                    <p className="text-sm font-medium text-slate-500 mt-1 max-w-md mx-auto">
                        Publique uma oportunidade e encontre profissionais
                        para sua empresa.
                    </p>

                    <button
                        type="button"
                        onClick={() => navigate("/anunciar-vaga")}
                        className="mt-6 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition"
                    >
                        <Plus className="w-4 h-4" />
                        Anunciar minha primeira vaga
                    </button>
                </div>
            ) : (
                <div className="space-y-4">
                    {vagas.map((vaga) => {
                        const status = normalizarStatus(vaga.status);
                        const possuiPagamento =
                            Array.isArray(vaga.pagamentos) &&
                            vaga.pagamentos.length > 0;

                        const podeExcluir =
                            status === "pendente" && !possuiPagamento;

                        return (
                            <div
                                key={vaga.uuid}
                                className="group bg-white border border-slate-200/80 hover:border-slate-300 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-200"
                            >
                                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">

                                    {/* Informações */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex flex-wrap items-center gap-2.5">
                                            <h2 className="text-lg font-bold text-slate-900 tracking-tight group-hover:text-blue-600 transition-colors">
                                                {capitalize(vaga.titulo)}
                                            </h2>

                                            <span
                                                className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-0.5 rounded-full border capitalize ${
                                                    statusClasses[status] ||
                                                    "bg-slate-100 text-slate-600 border-slate-200"
                                                }`}
                                            >
                                                <span
                                                    className={`w-1.5 h-1.5 rounded-full ${
                                                        statusDotClasses[status] ||
                                                        "bg-slate-400"
                                                    }`}
                                                />
                                                {vaga.status}
                                            </span>
                                        </div>

                                        <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-500 mt-3">
                                            {vaga.area && (
                                                <span className="inline-flex items-center gap-1.5">
                                                    <Briefcase className="w-3.5 h-3.5" />
                                                    {vaga.area}
                                                </span>
                                            )}

                                            {vaga.cidade && (
                                                <span className="inline-flex items-center gap-1.5">
                                                    <MapPin className="w-3.5 h-3.5" />
                                                    {vaga.cidade.nome}
                                                    {vaga.cidade.estado?.uf
                                                        ? ` - ${vaga.cidade.estado.uf}`
                                                        : ""}
                                                </span>
                                            )}
                                        </div>

                                        <p className="text-sm text-slate-600 leading-relaxed mt-3 whitespace-pre-line line-clamp-3">
                                            {vaga.descricao}
                                        </p>

                                        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-400 mt-4 pt-3.5 border-t border-slate-100">
                                            <span className="inline-flex items-center gap-1.5">
                                                <Calendar className="w-3.5 h-3.5" />
                                                Criada em:
                                                <strong className="font-semibold text-slate-600">
                                                    {formatarData(vaga.created_at)}
                                                </strong>
                                            </span>

                                            {vaga.expira_em && (
                                                <span className="inline-flex items-center gap-1.5">
                                                    <Clock className="w-3.5 h-3.5" />
                                                    Expira em:
                                                    <strong className="font-semibold text-slate-600">
                                                        {formatarData(vaga.expira_em)}
                                                    </strong>
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Ações */}
                                    <div className="flex flex-wrap items-center gap-2 shrink-0 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                                        {status === "pendente" && (
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    navigate(`/anunciar-vaga/${vaga.uuid}/planos`)
                                                }
                                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition shadow-sm"
                                            >
                                                <Rocket className="w-3.5 h-3.5" />
                                                Escolher plano
                                            </button>
                                        )}

                                        {podeExcluir && (
                                            <button
                                                type="button"
                                                onClick={() => excluirVaga(vaga.uuid)}
                                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-50/80 border border-rose-100 text-rose-600 text-xs font-bold hover:bg-rose-100 transition"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" />
                                                Excluir
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
