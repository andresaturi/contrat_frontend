import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

import api from "../../services/api";
import Capitalize from "../../utils/Capitalize";
import Loading from "../../components/Loading";

import {
    Plus,
    Copy,
    Edit2,
    Trash2,
    EyeOff,
    Eye,
    Briefcase,
    MapPin,
    Layers,
    DollarSign,
    FileText,
} from "lucide-react";

export default function CreateVaga() {
    const navigate = useNavigate();

    const [vagas, setVagas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [baseUrl, setBaseUrl] = useState("");

    const vagasDisponiveis = vagas.filter(
        (v) => v.status === "Disponível"
    );

    const vagasIndisponiveis = vagas.filter(
        (v) => v.status === "Indisponível"
    );

    const fetchVagas = async () => {
        try {
            const { data } = await api.get("/admin/vagas");
            const { data: baseUrlData } = await api.get("/base-url");

            setBaseUrl(`https://${baseUrlData.base_url}/vagas/`);
            setVagas(data);
        } catch (error) {
            console.error(error);
            toast.error("Erro ao carregar vagas.");
        } finally {
            setLoading(false);
        }
    };

    const remove = async (uuid) => {
        if (!confirm("Deseja remover esta vaga?")) return;

        try {
            await api.delete(`/admin/vagas/${uuid}`);

            toast.success("Vaga removida.");
            fetchVagas();
        } catch (error) {
            console.error(error);
            toast.error("Erro ao remover vaga.");
        }
    };

    const toggleStatus = async (vaga) => {
        const novoStatus =
            vaga.status === "Disponível"
                ? "Indisponível"
                : "Disponível";

        try {
            setLoading(true);

            await api.put(`/admin/vagas/${vaga.uuid}`, {
                status: novoStatus,
            });

            toast.success("Status atualizado.");
            await fetchVagas();
        } catch (error) {
            console.error(error);
            toast.error("Erro ao alterar status.");
        } finally {
            setLoading(false);
        }
    };

    const copiarVagasDisponiveis = async () => {
        if (vagasDisponiveis.length === 0) {
            toast.error("Não há vagas disponíveis para copiar.");
            return;
        }

        const texto = vagasDisponiveis
            .map(
                (v) =>
                    `📣 ${Capitalize(v.titulo)}\n➡ ${baseUrl}${v.uuid}/\n`
            )
            .join("\n");

        try {
            await navigator.clipboard.writeText(texto);
            toast.success("Links das vagas copiados!");
        } catch (error) {
            console.error(error);
            toast.error("Erro ao copiar links.");
        }
    };

    useEffect(() => {
        fetchVagas();
    }, []);

    if (loading) return <Loading />;

    return (
        <div className="min-h-screen bg-slate-50/50 p-6 sm:p-8 space-y-8">

            {/* HEADER */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-200 pb-5">

                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-950">
                        Painel de Vagas
                    </h1>

                    <p className="text-sm text-slate-500 mt-1">
                        Gerencie as oportunidades e acompanhe os processos de recrutamento.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">

                    <button
                        onClick={copiarVagasDisponiveis}
                        className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg bg-white shadow-sm hover:bg-slate-50 text-sm font-medium text-slate-700 transition"
                    >
                        <Copy className="h-4 w-4 text-slate-500" />
                        Copiar Vagas
                    </button>

                    <button
                        onClick={() => navigate("/admin/vagas/criar")}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg shadow-sm transition"
                    >
                        <Plus className="h-4 w-4" />
                        Nova Vaga
                    </button>

                </div>
            </div>

            {/* LISTAGENS */}
            <div className="space-y-8">

                {/* DISPONÍVEIS */}
                <div className="space-y-3">

                    <div className="flex items-center gap-2 text-emerald-700 font-semibold text-lg">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>

                        <h2>
                            Vagas Disponíveis ({vagasDisponiveis.length})
                        </h2>
                    </div>

                    <div className="grid gap-3">

                        {vagasDisponiveis.length === 0 ? (
                            <p className="text-sm text-slate-400 italic bg-white border rounded-xl p-4 text-center">
                                Nenhuma vaga ativa no momento.
                            </p>
                        ) : (
                            vagasDisponiveis.map((v) => (
                                <VagaRow
                                    key={v.uuid}
                                    v={v}
                                    onEdit={(vaga) =>
                                        navigate(
                                            `/admin/vagas/${vaga.uuid}/editar`,
                                            { state: { vaga } }
                                        )
                                    }
                                    onToggle={toggleStatus}
                                    onRemove={remove}
                                />
                            ))
                        )}

                    </div>
                </div>

                {/* INDISPONÍVEIS */}
                <div className="space-y-3">

                    <div className="flex items-center gap-2 text-rose-700 font-semibold text-lg">
                        <span className="w-2 h-2 rounded-full bg-rose-400"></span>

                        <h2>
                            Vagas Indisponíveis ({vagasIndisponiveis.length})
                        </h2>
                    </div>

                    <div className="grid gap-3">

                        {vagasIndisponiveis.length === 0 ? (
                            <p className="text-sm text-slate-400 italic bg-white border rounded-xl p-4 text-center">
                                Nenhuma vaga inativa.
                            </p>
                        ) : (
                            vagasIndisponiveis.map((v) => (
                                <VagaRow
                                    key={v.uuid}
                                    v={v}
                                    onEdit={(vaga) =>
                                        navigate(
                                            `/admin/vagas/${vaga.uuid}/editar`,
                                            { state: { vaga } }
                                        )
                                    }
                                    onToggle={toggleStatus}
                                    onRemove={remove}
                                />
                            ))
                        )}

                    </div>
                </div>

            </div>
        </div>
    );
}

function VagaRow({ v, onEdit, onToggle, onRemove }) {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition hover:shadow-sm hover:border-slate-300">

            <div className="space-y-1.5">

                <div className="flex flex-wrap items-center gap-2">

                    <h3 className="font-semibold text-slate-900 text-base">
                        {Capitalize(v.titulo)}
                    </h3>

                    <span
                        className={`px-2 py-0.5 rounded text-[10px] font-semibold tracking-wide uppercase ${
                            v.status === "Disponível"
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                : "bg-slate-100 text-slate-600"
                        }`}
                    >
                        {v.status}
                    </span>

                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">

                    <span className="flex items-center gap-1">
                        <Briefcase className="h-3.5 w-3.5 text-slate-400" />
                        {v.area || "Geral"}
                    </span>

                    <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-slate-400" />

                        {v.cidade
                            ? `${v.cidade.nome} - ${v.cidade.estado?.uf || ""}`
                            : "Não informado"}
                    </span>

                    <span className="flex items-center gap-1">
                        <Layers className="h-3.5 w-3.5 text-slate-400" />
                        {v.modalidade} • {v.tipo}
                    </span>

                    {v.salario_a_combinar ? (
                        <span className="flex items-center gap-1 text-slate-600 font-medium">
                            A combinar
                        </span>
                    ) : v.salario !== null && v.salario !== undefined ? (
                        <span className="flex items-center gap-1 text-slate-600 font-medium">
                            <DollarSign className="h-3.5 w-3.5 text-slate-400" />

                            {Number(v.salario).toLocaleString("pt-BR", {
                                style: "currency",
                                currency: "BRL",
                                maximumFractionDigits: 0,
                            })}
                        </span>
                    ) : null}

                </div>
            </div>

            <div className="flex items-center gap-1.5 sm:self-center self-end">

                <Link
                    to={`/admin/vagas/${v.uuid}/candidaturas`}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-medium transition"
                >
                    <FileText className="h-3.5 w-3.5" />
                    Candidaturas
                </Link>

                <button
                    onClick={() => onEdit(v)}
                    className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 transition"
                    title="Editar vaga"
                >
                    <Edit2 className="h-4 w-4" />
                </button>

                <button
                    onClick={() => onToggle(v)}
                    className={`p-1.5 rounded-lg border transition ${
                        v.status === "Disponível"
                            ? "border-amber-200 text-amber-700 hover:bg-amber-50"
                            : "border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                    }`}
                    title={
                        v.status === "Disponível"
                            ? "Desativar vaga"
                            : "Ativar vaga"
                    }
                >
                    {v.status === "Disponível"
                        ? <EyeOff className="h-4 w-4" />
                        : <Eye className="h-4 w-4" />}
                </button>

                <button
                    onClick={() => onRemove(v.uuid)}
                    className="p-1.5 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 transition"
                    title="Excluir vaga"
                >
                    <Trash2 className="h-4 w-4" />
                </button>

            </div>
        </div>
    );
}
