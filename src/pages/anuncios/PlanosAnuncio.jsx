
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import anuncioVagaService from "../../services/anuncioVagaService";

const planos = [
    {
        dias: 3,
        nome: "Básico",
        preco: 25,
        descricao: "Ideal para uma divulgação rápida.",
    },
    {
        dias: 7,
        nome: "Intermediário",
        preco: 50,
        descricao: "Mais tempo para encontrar candidatos.",
    },
    {
        dias: 20,
        nome: "Avançado",
        preco: 100,
        descricao: "Amplie o alcance da sua oportunidade.",
    },
    {
        dias: 60,
        nome: "Premium",
        preco: 200,
        descricao: "Máximo período de divulgação.",
        destaque: true,
    },
];

export default function PlanosAnuncio() {
    const { uuid } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(null);
    const [erro, setErro] = useState("");

    const contratarPlano = async (plano) => {
        setLoading(plano.dias);
        setErro("");

        try {
            const resposta = await anuncioVagaService.checkout(
                uuid,
                plano.dias
            );

            window.location.href = resposta.checkout_url;
        } catch (error) {
            console.error("Erro ao iniciar pagamento:", error);

            setErro(
                error.response?.data?.message ||
                "Não foi possível iniciar o pagamento. Tente novamente."
            );

            setLoading(null);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-12">
            <div className="mx-auto max-w-5xl">

                <div className="mb-10 text-center">
                    <button
                        onClick={() => navigate("/meus-anuncios")}
                        className="mb-6 text-sm text-gray-500 hover:text-gray-800"
                    >
                        ← Voltar para meus anúncios
                    </button>

                    <h1 className="text-3xl font-bold text-gray-900">
                        Escolha seu plano de publicação
                    </h1>

                    <p className="mt-3 text-gray-600">
                        Selecione o período ideal para divulgar sua oportunidade.
                    </p>
                </div>

                {erro && (
                    <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                        {erro}
                    </div>
                )}

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {planos.map((plano) => (
                        <div
                            key={plano.dias}
                            className={`relative flex flex-col rounded-2xl border bg-white p-6 shadow-sm ${
                                plano.destaque
                                    ? "border-blue-600 ring-2 ring-blue-100"
                                    : "border-gray-200"
                            }`}
                        >
                            {plano.destaque && (
                                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
                                    Maior duração
                                </span>
                            )}

                            <h2 className="text-lg font-semibold text-gray-900">
                                {plano.nome}
                            </h2>

                            <div className="mt-5">
                                <span className="text-sm text-gray-500">R$</span>

                                <span className="ml-1 text-4xl font-bold text-gray-900">
                                    {plano.preco}
                                </span>
                            </div>

                            <p className="mt-2 text-sm text-gray-500">
                                {plano.descricao}
                            </p>

                            <div className="my-6 border-t border-gray-100" />

                            <div className="mb-6">
                                <p className="text-2xl font-bold text-gray-900">
                                    {plano.dias} dias
                                </p>

                                <p className="text-sm text-gray-500">
                                    de publicação
                                </p>
                            </div>

                            <button
                                onClick={() => contratarPlano(plano)}
                                disabled={loading !== null}
                                className={`mt-auto w-full rounded-lg px-4 py-3 text-sm font-semibold transition ${
                                    plano.destaque
                                        ? "bg-blue-600 text-white hover:bg-blue-700"
                                        : "bg-gray-900 text-white hover:bg-gray-800"
                                } disabled:cursor-not-allowed disabled:opacity-50`}
                            >
                                {loading === plano.dias
                                    ? "Redirecionando..."
                                    : "Escolher plano"}
                            </button>
                        </div>
                    ))}
                </div>

                <div className="mt-10 text-center text-sm text-gray-500">
                    <p>
                        Pagamento seguro processado pelo Mercado Pago.
                    </p>
                    <p className="mt-1">
                        Seu anúncio será publicado após a confirmação do pagamento.
                    </p>
                </div>

            </div>
        </div>
    );
}
