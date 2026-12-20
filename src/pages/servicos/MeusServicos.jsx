
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import servicoService from "../../services/servicoService";
import ServicoModal from "../../components/ServicoModal";
import {
  Plus,
  Briefcase,
  Calendar,
  Clock,
  Rocket,
  Pencil,
  Trash2,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

export default function MeusServicos() {
  const navigate = useNavigate();

  const [servicos, setServicos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");

  const [modalAberto, setModalAberto] = useState(false);
  const [servicoSelecionado, setServicoSelecionado] = useState(null);

  const carregarServicos = async () => {
    try {
      setLoading(true);
      setErro("");

      const response = await servicoService.meusServicos();

      setServicos(response.data || []);
    } catch (error) {
      console.error("Erro ao carregar serviços:", error);
      setErro("Não foi possível carregar seus serviços.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregarServicos();
  }, []);

  const abrirNovoServico = () => {
    setServicoSelecionado(null);
    setModalAberto(true);
  };

  const abrirEdicao = (servico) => {
    setServicoSelecionado(servico);
    setModalAberto(true);
  };

  const fecharModal = () => {
    setModalAberto(false);
    setServicoSelecionado(null);
  };

  const excluirServico = async (uuid) => {
    const confirmar = window.confirm(
      "Deseja realmente excluir este serviço?"
    );

    if (!confirmar) return;

    try {
      await servicoService.excluir(uuid);

      setServicos((prev) =>
        prev.filter((servico) => servico.uuid !== uuid)
      );
    } catch (error) {
      console.error("Erro ao excluir serviço:", error);
      alert("Não foi possível excluir o serviço.");
    }
  };

  const statusClasses = {
    rascunho: "bg-amber-50 text-amber-700 border-amber-200/80",
    publicado: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    expirado: "bg-slate-100 text-slate-600 border-slate-200/80",
  };

  const statusDotClasses = {
    rascunho: "bg-amber-500",
    publicado: "bg-emerald-500",
    expirado: "bg-slate-400",
  };

  const formatarData = (data) => {
    if (!data) return "-";

    return new Date(data).toLocaleDateString("pt-BR");
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 md:py-10 text-left">

      {/* Cabeçalho */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 mb-8 border-b border-slate-200/80">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            <span className="w-2 h-7 bg-blue-600 rounded-full inline-block" />
            Meus Serviços
          </h1>

          <p className="text-sm font-medium text-slate-500 mt-1 pl-5">
            Gerencie, publique e acompanhe seus serviços divulgados.
          </p>
        </div>

        <button
          type="button"
          onClick={abrirNovoServico}
          className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition shadow-sm shadow-blue-600/20 active:scale-[0.98] w-full sm:w-auto"
        >
          <Plus className="w-4 h-4" />
          Novo serviço
        </button>
      </div>

      {/* Conteúdo */}
      {loading ? (
        <div className="bg-white border border-slate-100 rounded-2xl p-14 flex flex-col items-center justify-center gap-3 shadow-sm">
          <div className="w-7 h-7 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm font-medium text-slate-500">
            Carregando seus serviços...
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
            onClick={carregarServicos}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-rose-200 text-xs font-bold text-rose-700 hover:bg-rose-50 transition shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Tentar novamente
          </button>
        </div>
      ) : servicos.length === 0 ? (
        <div className="bg-white border-2 border-dashed border-slate-200 rounded-2xl p-12 text-center">
          <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center mx-auto mb-4">
            <Briefcase className="w-6 h-6 text-slate-400" />
          </div>

          <h2 className="text-lg font-bold text-slate-900">
            Você ainda não possui serviços
          </h2>

          <p className="text-sm font-medium text-slate-500 mt-1 max-w-md mx-auto">
            Divulgue seus serviços e alcance novos clientes.
          </p>

          <button
            type="button"
            onClick={abrirNovoServico}
            className="mt-6 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition shadow-sm shadow-blue-600/20 active:scale-[0.98]"
          >
            <Plus className="w-4 h-4" />
            Criar meu primeiro serviço
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {servicos.map((servico) => (
            <div
              key={servico.uuid}
              className="group bg-white border border-slate-200/80 hover:border-slate-300 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-200"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">

                {/* Informações */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="text-lg font-bold text-slate-900 tracking-tight group-hover:text-blue-600 transition-colors">
                      {servico.titulo}
                    </h2>

                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-0.5 rounded-full border capitalize ${
                        statusClasses[servico.status] ||
                        "bg-slate-100 text-slate-600 border-slate-200"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          statusDotClasses[servico.status] || "bg-slate-400"
                        }`}
                      />
                      {servico.status}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed mt-2.5 whitespace-pre-line line-clamp-3">
                    {servico.descricao}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-400 mt-4 pt-3.5 border-t border-slate-100">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      Criado em:{" "}
                      <strong className="font-semibold text-slate-600">
                        {formatarData(servico.created_at)}
                      </strong>
                    </span>

                    {servico.expira_em && (
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        Expira em:{" "}
                        <strong className="font-semibold text-slate-600">
                          {formatarData(servico.expira_em)}
                        </strong>
                      </span>
                    )}
                  </div>
                </div>

                {/* Ações */}
                <div className="flex flex-wrap items-center gap-2 shrink-0 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                  {servico.status === "rascunho" && (
                    <button
                      type="button"
                      onClick={() =>
                        navigate(`/servicos/${servico.uuid}/planos`)
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition shadow-sm shadow-blue-600/15 active:scale-[0.98]"
                    >
                      <Rocket className="w-3.5 h-3.5" />
                      Publicar
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => abrirEdicao(servico)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-bold hover:bg-slate-50 hover:border-slate-300 transition active:scale-[0.98]"
                  >
                    <Pencil className="w-3.5 h-3.5 text-slate-400" />
                    Editar
                  </button>

                  <button
                    type="button"
                    onClick={() => excluirServico(servico.uuid)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-50/80 border border-rose-100 text-rose-600 text-xs font-bold hover:bg-rose-100 transition active:scale-[0.98]"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Excluir
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal de criação e edição */}
      {modalAberto && (
        <ServicoModal
            servico={servicoSelecionado}
            onClose={fecharModal}
            onSuccess={carregarServicos}
        />
      )}
    </div>
  );
}
