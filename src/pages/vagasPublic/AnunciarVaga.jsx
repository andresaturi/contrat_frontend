
import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Briefcase, ArrowLeft, ArrowRight } from "lucide-react";

import api from "../../services/api";
import VagaForm from "../../components/VagaForm";
import Loading from "../../components/Loading";

const initialState = {
    titulo: "",
    area: "",
    estado_id: "",
    cidade_id: "",
    modalidade: "Presencial",
    tipo: "CLT",
    senioridade: "Júnior",
    descricao: "",
    competencias: "",
    salario: "",
    salario_a_combinar: false,
    beneficios: "",
};

export default function AnunciarVaga() {
    const navigate = useNavigate();
    const vagaFormRef = useRef(null);
    const [nova, setNova] = useState(initialState);
    const [estados, setEstados] = useState([]);
    const [cidades, setCidades] = useState([]);
    const [loading, setLoading] = useState(true);
    const [salvando, setSalvando] = useState(false);

    const handle = (campo, valor) => {
        setNova((anterior) => ({
            ...anterior,
            [campo]: valor,
        }));
    };

    const carregarCidades = async (estadoId) => {
        setNova((anterior) => ({
            ...anterior,
            estado_id: estadoId,
            cidade_id: "",
        }));

        setCidades([]);

        if (!estadoId) return;

        try {
            const { data } = await api.get(
                `/estados/${estadoId}/cidades`
            );

            setCidades(data);
        } catch (error) {
            console.error(error);
            toast.error("Erro ao carregar cidades.");
        }
    };

    useEffect(() => {
        const carregarEstados = async () => {
            try {
                const { data } = await api.get("/estados");
                setEstados(data);
            } catch (error) {
                console.error(error);
                toast.error("Erro ao carregar estados.");
            } finally {
                setLoading(false);
            }
        };

        carregarEstados();
    }, []);

    const salvarVaga = async (e) => {
        e.preventDefault();

        // Valida os campos do componente compartilhado
        if (!vagaFormRef.current?.validar()) {
            return;
        }

        try {
            setSalvando(true);

            const salarioACombinar = Boolean(nova.salario_a_combinar);

            const payload = {
                titulo: nova.titulo.trim(),
                area: nova.area.trim(),
                cidade_id: nova.cidade_id || null,
                modalidade: nova.modalidade,
                tipo: nova.tipo,
                senioridade: nova.senioridade,
                descricao: nova.descricao.trim(),
                competencias: nova.competencias,
                salario: salarioACombinar
                    ? null
                    : Number(nova.salario),
                salario_a_combinar: salarioACombinar,
                beneficios: nova.beneficios,
            };

            const { data } = await api.post(
                "/minhas-vagas",
                payload
            );

            const uuid = data.vaga?.uuid || data.uuid;

            if (!uuid) {
                toast.error(
                    "Vaga cadastrada, mas não foi possível identificar seu código."
                );
                return;
            }

            toast.success("Vaga cadastrada! Agora escolha seu plano.");

            navigate(`/anunciar-vaga/${uuid}/planos`);

        } catch (error) {
            console.error(error);

            const mensagem =
                error.response?.data?.message ||
                "Não foi possível cadastrar a vaga.";

            toast.error(mensagem);
        } finally {
            setSalvando(false);
        }
    };

    if (loading) return <Loading />;

    return (
        <div className="min-h-screen bg-slate-50/50 py-10 px-4">

            <div className="max-w-3xl mx-auto">

                <button
                    type="button"
                    onClick={() => navigate("/vagas")}
                    className="flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600 mb-6"
                >
                    <ArrowLeft size={16} />
                    Voltar para vagas
                </button>

                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

                    <div className="p-6 sm:p-8 text-gray-800">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-3 bg-white/10 rounded-xl">
                                <Briefcase size={24} />
                            </div>
                            
                        </div>

                        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
                            Anuncie sua vaga
                        </h1>

                        <p className="text-slate-300 text-sm mt-2">
                            Preencha as informações da oportunidade.
                            Na próxima etapa, você poderá escolher o
                            período de divulgação.
                        </p>
                    </div>

                    <form onSubmit={salvarVaga}>

                        <div className="p-6 sm:p-8 space-y-6">

                            <VagaForm
                                ref={vagaFormRef}
                                value={nova}
                                onChange={handle}
                                estados={estados}
                                cidades={cidades}
                                onEstadoChange={carregarCidades}
                                disabled={salvando}
                                loading={salvando}
                            />

                            <div className="border-t border-slate-100 pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                                <p className="text-xs text-slate-500">
                                    Sua vaga será publicada após a confirmação do pagamento.
                                </p>

                                <button
                                    type="submit"
                                    disabled={salvando}
                                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold transition disabled:opacity-50"
                                >
                                    {salvando
                                        ? "Salvando..."
                                        : "Continuar"}

                                    {!salvando && (
                                        <ArrowRight size={17} />
                                    )}
                                </button>

                            </div>

                        </div>
                    </form>

                </div>
            </div>
        </div>
    );
}
