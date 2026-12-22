import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Check, Clock, ArrowLeft, Loader2 } from "lucide-react";
import api from "../../services/api";

const planos = [
    {
        dias: 3,
        valor: 25,
        nome: "Básico",
        descricao: "Ideal para uma divulgação rápida.",
    },
    {
        dias: 7,
        valor: 50,
        nome: "Essencial",
        descricao: "Mais tempo para encontrar candidatos.",
    },
    {
        dias: 20,
        valor: 100,
        nome: "Profissional",
        descricao: "Mais oportunidades de receber candidaturas.",
        destaque: true,
    },
    {
        dias: 60,
        valor: 200,
        nome: "Premium",
        descricao: "Divulgação por um período prolongado.",
    },
];

export default function PlanosAnuncio() {
    const { uuid } = useParams();
    const navigate = useNavigate();

    const [planoSelecionado, setPlanoSelecionado] = useState(null);
    const [carregando, setCarregando] = useState(false);

    const contratarPlano = async (plano) => {
        if (carregando) return;

        try {
            setPlanoSelecionado(plano.dias);
            setCarregando(true);

            const { data } = await api.post(
                `/minhas-vagas/${uuid}/checkout`,
                {
                    plano_dias: plano.dias,
                }
            );

            const checkoutUrl = data.checkout_url;

            if (!checkoutUrl) {
                console.error("Resposta do checkout:", data);

                toast.error(
                    "O pagamento foi criado, mas a URL de checkout não foi retornada."
                );

                setCarregando(false);
                setPlanoSelecionado(null);
                return;
            }

            // Mantém o carregamento ativo durante o redirecionamento.
            window.location.href = checkoutUrl;

        } catch (error) {
            console.error("Erro ao iniciar pagamento:", error);

            const mensagem =
                error.response?.data?.message ||
                "Não foi possível iniciar o pagamento.";

            toast.error(mensagem);

            setCarregando(false);
            setPlanoSelecionado(null);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4">
            <div className="max-w-6xl mx-auto">
                <button
                    onClick={() => navigate("/anunciar-vaga")}
                    className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8"
                >
                    <ArrowLeft size={18} />
                    Voltar
                </button>

                <div className="text-center mb-12">
                    <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
                        Divulgação de vaga
                    </span>

                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
                        Escolha seu plano
                    </h1>

                    <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
                        Selecione por quanto tempo sua vaga ficará disponível
                        para os candidatos.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {planos.map((plano) => {
                        const selecionando =
                            carregando && planoSelecionado === plano.dias;

                        return (
                            <div
                                key={plano.dias}
                                className={`relative bg-white rounded-2xl border p-6 flex flex-col ${
                                    plano.destaque
                                        ? "border-blue-500 shadow-lg ring-1 ring-blue-500"
                                        : "border-gray-200 shadow-sm"
                                }`}
                            >
                                {plano.destaque && (
                                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-semibold px-4 py-1 rounded-full whitespace-nowrap">
                                        Mais escolhido
                                    </span>
                                )}

                                <div className="mb-5">
                                    <h2 className="text-xl font-bold text-gray-900">
                                        {plano.nome}
                                    </h2>

                                    <p className="text-sm text-gray-500 mt-2 min-h-10">
                                        {plano.descricao}
                                    </p>
                                </div>

                                <div className="mb-6">
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-sm text-gray-500">
                                            R$
                                        </span>
                                        <span className="text-4xl font-bold text-gray-900">
                                            {plano.valor.toFixed(2).replace(".", ",")}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-2 text-sm text-gray-500 mt-3">
                                        <Clock size={16} />
                                        {plano.dias} dias de divulgação
                                    </div>
                                </div>

                                <div className="space-y-3 mb-8 flex-1">
                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                        <Check size={17} className="text-green-600" />
                                        Publicação após pagamento
                                    </div>

                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                        <Check size={17} className="text-green-600" />
                                        Exibição na vitrine de vagas
                                    </div>

                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                        <Check size={17} className="text-green-600" />
                                        Recebimento de candidaturas
                                    </div>
                                </div>

                                <button
                                    onClick={() => contratarPlano(plano)}
                                    disabled={carregando}
                                    className={`w-full rounded-xl py-3 px-4 font-semibold flex items-center justify-center gap-2 transition ${
                                        plano.destaque
                                            ? "bg-blue-600 hover:bg-blue-700 text-white"
                                            : "bg-gray-900 hover:bg-gray-800 text-white"
                                    } disabled:opacity-60 disabled:cursor-not-allowed`}
                                >
                                    {selecionando ? (
                                        <>
                                            <Loader2 size={18} className="animate-spin" />
                                            Aguarde...
                                        </>
                                    ) : (
                                        "Escolher plano"
                                    )}
                                </button>
                            </div>
                        );
                    })}
                </div>

                <p className="text-center text-sm text-gray-500 mt-8">
                    Pagamento processado com segurança pelo Mercado Pago.
                </p>
            </div>
        </div>
    );
}
