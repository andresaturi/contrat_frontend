import React, { useEffect, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { ArrowLeft, Briefcase } from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";
import Loading from "../../components/Loading";
import VagaForm from "../../components/VagaForm";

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
    whatsapp: "",
    status: "Disponível",
};

export default function VagaFormPage({ modo = "admin" }) {
    const navigate = useNavigate();
    const location = useLocation();
    const { uuid } = useParams();

    const vagaEdicao = location.state?.vaga;
    const editando = Boolean(uuid);
    const visitante = modo === "visitante";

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

    const buildPayload = () => {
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
            salario: salarioACombinar ? null : Number(nova.salario),
            salario_a_combinar: salarioACombinar,
            beneficios: nova.beneficios,
        };
        if (visitante) {
            payload.whatsapp = nova.whatsapp;
        }

        if (!visitante) {
            payload.status = nova.status;
        }

        return payload;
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
        const inicializar = async () => {
            try {
                const { data: estadosData } = await api.get("/estados");
                setEstados(estadosData);

                if (editando && !visitante) {
                    const vaga = vagaEdicao;

                    if (!vaga) {
                        toast.error("Não foi possível carregar a vaga.");
                        navigate("/admin/vagas");
                        return;
                    }

                    const estadoId = vaga.cidade?.estado_id || "";

                    if (estadoId) {
                        const { data } = await api.get(
                            `/estados/${estadoId}/cidades`
                        );
                        setCidades(data);
                    }

                    setNova({
                        ...initialState,
                        ...vaga,
                        estado_id: estadoId,
                        cidade_id: vaga.cidade_id || "",
                        salario: vaga.salario ?? "",
                        salario_a_combinar: Boolean(vaga.salario_a_combinar),
                    });
                }
            } catch (error) {
                console.error(error);
                toast.error("Erro ao carregar os dados.");
            } finally {
                setLoading(false);
            }
        };

        inicializar();
    }, [uuid, vagaEdicao, navigate, editando, visitante]);

    const salvarVaga = async () => {
        try {
            setSalvando(true);

            const payload = buildPayload();

            if (visitante) {
                const { data } = await api.post(
                    "/minhas-vagas",
                    payload
                );

                const novoUuid = data.vaga?.uuid || data.uuid;

                if (!novoUuid) {
                    toast.error(
                        "Não foi possível identificar a vaga cadastrada."
                    );
                    return;
                }

                toast.success("Vaga cadastrada!");

                navigate(`/anunciar-vaga/${novoUuid}/planos`);
                return;
            }

            if (editando) {
                await api.put(`/admin/vagas/${uuid}`, payload);
                toast.success("Vaga atualizada com sucesso.");
            } else {
                await api.post("/admin/vagas", payload);
                toast.success("Vaga criada com sucesso.");
            }

            navigate("/admin/vagas");
        } catch (error) {
            console.error(error.response?.data);

            toast.error(
                error.response?.data?.message ||
                "Não foi possível salvar a vaga."
            );
        } finally {
            setSalvando(false);
        }
    };

    if (loading) return <Loading />;

    return (
        <div className="min-h-screen bg-slate-50/50 p-6 sm:p-8">
            <div className="max-w-4xl mx-auto">

                <button
                    type="button"
                    onClick={() =>
                        navigate(
                            visitante ? "/vagas" : "/admin/vagas"
                        )
                    }
                    className="flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600 mb-6"
                >
                    <ArrowLeft size={16} />
                    Voltar
                </button>

                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

                    <div className="p-6 sm:p-8 text-gray-400">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-3 bg-white/10 rounded-xl">
                                <Briefcase size={24} />
                            </div>                            
                        </div>

                        <h1 className="text-2xl sm:text-3xl font-bold text-gray-600">
                            {visitante
                                ? "Anuncie sua vaga"
                                : editando
                                    ? "Editar vaga"
                                    : "Cadastrar vaga"}
                        </h1>

                        <p className="text-slate-400 text-sm mt-2">
                            Preencha as informações da oportunidade.
                        </p>
                    </div>

                    <div className="p-6 sm:p-8">
                        <VagaForm
                            value={nova}
                            onChange={handle}
                            estados={estados}
                            cidades={cidades}
                            onEstadoChange={carregarCidades}
                            origem={visitante ? "visitante" : "admin"}
                            onSubmit={salvarVaga}
                            loading={salvando}
                            submitLabel={
                                visitante ? "Continuar" : "Salvar vaga"
                            }
                        />                       
                      
                    </div>
                </div>
            </div>
        </div>
    );
}
