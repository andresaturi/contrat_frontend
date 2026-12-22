
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import servicoService from "../services/servicoService";

export default function ServicoModal({
    servico,
    onClose,
    onSuccess,
}) {
    const [titulo, setTitulo] = useState("");
    const [descricao, setDescricao] = useState("");
    const [imagem, setImagem] = useState(null);
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);
    const [erro, setErro] = useState("");

    const navigate = useNavigate();
    const editando = Boolean(servico);

    useEffect(() => {
        if (servico) {
            setTitulo(servico.titulo || "");
            setDescricao(servico.descricao || "");
            setPreview(servico.imagem_url || null);
        } else {
            setTitulo("");
            setDescricao("");
            setPreview(null);
        }

        setImagem(null);
        setErro("");
    }, [servico]);

    // Gerencia a prévia da nova imagem selecionada.
    useEffect(() => {
        if (!imagem) return;

        const url = URL.createObjectURL(imagem);
        setPreview(url);

        return () => URL.revokeObjectURL(url);
    }, [imagem]);

    const handleImagemChange = (e) => {
        const arquivo = e.target.files?.[0];

        if (!arquivo) return;

        const formatosPermitidos = [
            "image/jpeg",
            "image/png",
            "image/webp",
        ];

        if (!formatosPermitidos.includes(arquivo.type)) {
            setErro("Selecione uma imagem JPG, PNG ou WebP.");
            e.target.value = "";
            return;
        }

        if (arquivo.size > 10 * 1024 * 1024) {
            setErro("A imagem deve ter no máximo 10 MB.");
            e.target.value = "";
            return;
        }

        setErro("");
        setImagem(arquivo);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setErro("");
        setLoading(true);

        try {
            const dados = new FormData();

            dados.append("titulo", titulo);
            dados.append("descricao", descricao);

            if (imagem) {
                dados.append("imagem", imagem);
            }

            if (editando) {
                await servicoService.atualizar(servico.uuid, dados);

                onSuccess();
                onClose();
            } else {
                const resposta = await servicoService.criar(dados);

                const uuid = resposta.servico?.uuid;

                if (!uuid) {
                    throw new Error(
                        "A API não retornou o UUID do serviço."
                    );
                }

                onClose();
                navigate(`/servicos/${uuid}/planos`);
            }
        } catch (error) {
    console.error("Erro ao salvar serviço:", error);

    console.log("Status:", error.response?.status);
    console.log("Resposta da API:", error.response?.data);
    console.log("Erros de validação:", error.response?.data?.errors);

    const erros = error.response?.data?.errors;

    if (erros) {
        const mensagens = Object.values(erros).flat();
        setErro(mensagens.join(" "));
    } else {
        setErro(
            error.response?.data?.message ||
            "Não foi possível salvar o serviço."
        );
    }

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl p-6 max-h-[90vh] overflow-y-auto">

                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-gray-900">
                        {editando ? "Editar serviço" : "Novo serviço"}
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
                            Título do serviço
                        </label>

                        <input
                            type="text"
                            value={titulo}
                            onChange={(e) => setTitulo(e.target.value)}
                            maxLength={255}
                            required
                            placeholder="Ex.: Consultoria em Recursos Humanos"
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
                            placeholder="Descreva o serviço, informações relevantes e formas de contato..."
                            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-y"
                        />
                    </div>

                    {/* Imagem do serviço */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Imagem do serviço
                        </label>

                        <label className="flex flex-col items-center justify-center w-full min-h-32 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-blue-500 hover:bg-blue-50/30 transition p-4">
                            <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={handleImagemChange}
                                className="hidden"
                            />

                            <span className="text-sm font-medium text-gray-700">
                                Clique para selecionar uma imagem
                            </span>

                            <span className="text-xs text-gray-500 mt-1">
                                JPG, PNG ou WebP — máximo 10 MB
                            </span>
                        </label>

                        {preview && (
                            <div className="mt-4">
                                <p className="text-sm font-medium text-gray-700 mb-2">
                                    Pré-visualização
                                </p>

                                <div className="relative w-full h-48 bg-gray-100 rounded-xl overflow-hidden">
                                    <img
                                        src={preview}
                                        alt="Prévia da imagem do serviço"
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setImagem(null);
                                        setPreview(null);
                                    }}
                                    className="mt-2 text-sm text-red-600 hover:text-red-700"
                                >
                                    Remover imagem
                                </button>
                            </div>
                        )}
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
                                    : "Cadastrar serviço"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
