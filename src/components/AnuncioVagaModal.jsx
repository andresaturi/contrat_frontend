
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import anuncioVagaService from "../services/anuncioVagaService";

export default function AnuncioVagaModal({
    anuncio,
    onClose,
    onSuccess,
}) {
    const [titulo, setTitulo] = useState("");
    const [descricao, setDescricao] = useState("");
    const [loading, setLoading] = useState(false);
    const [erro, setErro] = useState("");
    const navigate = useNavigate();
 

    const editando = Boolean(anuncio);

    useEffect(() => {
        if (anuncio) {
            setTitulo(anuncio.titulo || "");
            setDescricao(anuncio.descricao || "");
        } else {
            setTitulo("");
            setDescricao("");
        }
    }, [anuncio]);

   const handleSubmit = async (e) => {
    e.preventDefault();

    setErro("");
    setLoading(true);

    try {
        const dados = { titulo, descricao };

        if (editando) {
            await anuncioVagaService.atualizar(anuncio.uuid, dados);

            onSuccess();
            onClose();
        } else {
            const resposta = await anuncioVagaService.criar(dados);

            onClose();

            navigate(`/anuncios/${resposta.anuncio.uuid}/planos`);
        }

    } catch (error) {
        console.error("Erro ao salvar anúncio:", error);

        const mensagem = error.response?.data?.message;

        setErro(mensagem || "Não foi possível salvar o anúncio.");

    } finally {
        setLoading(false);
    }
};

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl p-6">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-gray-900">
                        {editando ? "Editar anúncio" : "Novo anúncio"}
                    </h2>

                    <button
                        type="button"
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-700 text-2xl"
                    >
                        &times;
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Título do anúncio
                        </label>

                        <input
                            type="text"
                            value={titulo}
                            onChange={(e) => setTitulo(e.target.value)}
                            maxLength={255}
                            required
                            placeholder="Ex.: Vaga para Auxiliar Administrativo"
                            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Descrição e informações de contato
                        </label>

                        <textarea
                            value={descricao}
                            onChange={(e) => setDescricao(e.target.value)}
                            required
                            rows={8}
                            placeholder="Descreva a oportunidade, requisitos, localização e formas de contato..."
                            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-y"
                        />
                    </div>

                    {erro && (
                        <p className="text-sm text-red-600">{erro}</p>
                    )}

                    <div className="flex justify-end gap-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={loading}
                            className="px-5 py-3 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50"
                        >
                            Cancelar
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className="px-5 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-50"
                        >
                            {loading
                                ? "Salvando..."
                                : editando
                                    ? "Salvar alterações"
                                    : "Cadastrar anúncio"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
