import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import api from "../../services/api";
import Capitalize from "../../utils/Capitalize";
import Loading from "../../components/Loading";
import { 
  Plus, X, Copy, Edit2, Trash2, EyeOff, Eye, 
  Briefcase, MapPin, Layers, DollarSign, FileText 
} from "lucide-react";

export default function CreateVaga() {
  const [vagas, setVagas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editando, setEditando] = useState(null);
  const [loadingBtn, setLoadingBtn] = useState(false);
  const [estados, setEstados] = useState([]);
  const [cidades, setCidades] = useState([]);
  const [baseUrl, setBaseUrl] = useState("");

  const vagasDisponiveis = vagas.filter((v) => v.status === "Disponível");
  const vagasIndisponiveis = vagas.filter((v) => v.status === "Indisponível");

  const [nova, setNova] = useState({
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
    beneficios: "",
    status: "Disponível",
  });

  const handle = (k, v) => setNova((n) => ({ ...n, [k]: v }));

  const buildVagaPayload = (vaga, overrides = {}) => {
    const source = { ...vaga, ...overrides };

    return {
      titulo: source.titulo || "",
      area: source.area || "",
      cidade_id: source.cidade_id || null,
      modalidade: source.modalidade || "Presencial",
      tipo: source.tipo || "CLT",
      senioridade: source.senioridade || "Júnior",
      descricao: source.descricao || "",
      competencias: source.competencias || "",
      salario: source.salario || "",
      beneficios: source.beneficios || "",
      status: source.status || "Disponível",
    };
  };

  const fetchVagas = async () => {
    try {
      const { data } = await api.get("/admin/vagas");
      const { data: baseUrlData } = await api.get("/base-url");
      setBaseUrl(`https://${baseUrlData.base_url}/vagas/`);
      setVagas(data);
    } catch {
      toast.error("Erro ao carregar vagas");
    } finally {
      loading && setLoading(false);
    }
  };

  const abrirModalParaCriar = () => {
    setEditando(null);
    setCidades([]); // Limpa as cidades anteriores
    setNova({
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
      beneficios: "",
      status: "Disponível",
    });
    setIsModalOpen(true);
  };
 
  const edit = async (vaga) => {
    try {
      setLoading(true);
      setEditando(vaga.uuid);

      const estadoId = vaga.cidade?.estado_id;

      if (estadoId) {
        const { data } = await api.get(
          `/estados/${estadoId}/cidades`
        );

        setCidades(data);
      }

      setNova({
        ...buildVagaPayload(vaga),
        estado_id: estadoId || "",
        cidade_id: vaga.cidade_id || "",
      });

      setIsModalOpen(true);

    } catch {
      toast.error(
        "Erro ao carregar dados de localização da vaga"
      );
    }finally{
      setLoading(false);
    }
  };

  const closeModel = () => {
    setIsModalOpen(false);
    setEditando(null);
    setCidades([]);
  };

  const add = async () => {
    if (!nova.titulo || !nova.descricao) {
      toast.error("Informe pelo menos título e descrição");
      return;
    }

    try {
      setLoadingBtn(true);
      await api.post("/admin/vagas", buildVagaPayload(nova));
      toast.success("Vaga criada com sucesso");
      closeModel();
      fetchVagas();
    } catch {
      toast.error("Erro ao salvar vaga");
    } finally {
      setLoadingBtn(false);
    }
  };

  const update = async () => {
    try {
      setLoadingBtn(true);
      await api.put(`/admin/vagas/${editando}`, buildVagaPayload(nova));
      toast.success("Vaga atualizada");
      closeModel();
      fetchVagas();
    } catch {
      toast.error("Erro ao atualizar vaga");
    } finally {
      setLoadingBtn(false);
    }
  };

  const remove = async (uuid) => {
    if (!confirm("Deseja remover esta vaga?")) return;
    try {
      await api.delete(`/admin/vagas/${uuid}`);
      toast.success("Vaga removida");
      fetchVagas();
    } catch {
      toast.error("Erro ao remover vaga");
    }
  };

  const toggleStatus = async (vaga) => {
    const novoStatus = vaga.status === "Disponível" ? "Indisponível" : "Disponível";
    try {
      setLoading(true);
      await api.put(
        `/admin/vagas/${vaga.uuid}`,
        buildVagaPayload(vaga, { status: novoStatus })
      );
      toast.success("Status atualizado");
      fetchVagas();
    } catch {
      toast.error("Erro ao alterar status");
    }finally{
      setLoading(false);
    }
  };

  const copiarVagasDisponiveis = async () => {
    if (vagasDisponiveis.length === 0) {
      toast.error("Não há vagas disponíveis para copiar");
      return;
    }
    
    const texto = vagasDisponiveis
      .map((v) => `📣 ${Capitalize(v.titulo)}\n➡ ${baseUrl}${v.uuid}/\n`)
      .join("\n");

    try {
      await navigator.clipboard.writeText(texto);
      toast.success("Links das vagas copiados!");
    } catch {
      toast.error("Erro ao copiar links");
    }
  };

  const carregarCidades = async (estadoId) => {
    handle("estado_id", estadoId);
    handle("cidade_id", "");

    if (!estadoId) {
      setCidades([]);
      return;
    }

    try {
      const { data } = await api.get(`/estados/${estadoId}/cidades`);
      setCidades(data);
    } catch {
      toast.error("Erro ao buscar cidades");
    }
  };

  useEffect(() => {
    fetchVagas();
    api.get("/estados")
      .then(({ data }) => {
        setEstados(data);
      });
  }, []);

  if (loading) return <Loading />;

  return (
    <div className="min-h-screen bg-slate-50/50 p-6 sm:p-8 space-y-8">
      {/* HEADER DA PÁGINA */}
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
            onClick={abrirModalParaCriar}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg shadow-sm transition"
          >
            <Plus className="h-4 w-4" />
            Nova Vaga
          </button>
        </div>
      </div>

      {/* SEÇÃO DE LISTAGENS */}
      <div className="space-y-8">
        {/* DISPONÍVEIS */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-emerald-700 font-semibold text-lg">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <h2>Vagas Disponíveis ({vagasDisponiveis.length})</h2>
          </div>
          <div className="grid gap-3">
            {vagasDisponiveis.length === 0 ? (
              <p className="text-sm text-slate-400 italic bg-white border rounded-xl p-4 text-center">Nenhuma vaga ativa no momento.</p>
            ) : (
              vagasDisponiveis.map((v) => (
                <VagaRow key={v.uuid} v={v} onEdit={edit} onToggle={toggleStatus} onRemove={remove} />
              ))
            )}
          </div>
        </div>

        {/* INDISPONÍVEIS */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-rose-700 font-semibold text-lg">
            <span className="w-2 h-2 rounded-full bg-rose-400"></span>
            <h2>Vagas Indisponíveis ({vagasIndisponiveis.length})</h2>
          </div>
          <div className="grid gap-3">
            {vagasIndisponiveis.length === 0 ? (
              <p className="text-sm text-slate-400 italic bg-white border rounded-xl p-4 text-center">Nenhuma vaga inativa.</p>
            ) : (
              vagasIndisponiveis.map((v) => (
                <VagaRow key={v.uuid} v={v} onEdit={edit} onToggle={toggleStatus} onRemove={remove} />
              ))
            )}
          </div>
        </div>
      </div>

      {/* MODAL ANIMADO */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModel}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-2xl bg-white rounded-xl shadow-xl border border-slate-200 flex flex-col max-h-[90vh]"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    {editando ? "Editar Vaga" : "Cadastrar Nova Vaga"}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">Preencha os dados abaixo detalhadamente.</p>
                </div>
                <button 
                  onClick={closeModel} 
                  className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto space-y-4 grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-3">
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Título da Vaga *</label>
                  <input className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:outline-blue-500" placeholder="Ex: Desenvolvedor Fullstack" value={nova.titulo} onChange={(e) => handle("titulo", e.target.value)} />
                </div>                 
                
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Estado</label>
                  <select
                    className="w-full border border-slate-200 rounded-lg p-2 text-sm"
                    value={nova.estado_id}
                    onChange={(e) => carregarCidades(e.target.value)}
                  >
                    <option value="">Selecione</option>
                    {estados.map((estado) => (
                      <option key={estado.id} value={estado.id}>
                        {estado.uf}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Cidade</label>
                  <select
                    className="w-full border border-slate-200 rounded-lg p-2 text-sm"
                    value={nova.cidade_id}
                    onChange={(e) => handle("cidade_id", e.target.value)}
                    disabled={!nova.estado_id}
                  >
                    <option value="">Selecione</option>
                    {cidades.map((cidade) => (
                      <option key={cidade.id} value={cidade.id}>
                        {cidade.nome}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Área</label>
                  <input className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:outline-blue-500" placeholder="Ex: Tecnologia, RH" value={nova.area} onChange={(e) => handle("area", e.target.value)} />
                </div>                

                <div className="md:col-span-2 grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Modalidade</label>
                    <select className="w-full border border-slate-200 rounded-lg p-2 text-sm bg-white focus:outline-blue-500" value={nova.modalidade} onChange={(e) => handle("modalidade", e.target.value)}>
                      <option>Presencial</option>
                      <option>Híbrido</option>
                      <option>Remoto</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Contrato</label>
                    <select className="w-full border border-slate-200 rounded-lg p-2 text-sm bg-white focus:outline-blue-500" value={nova.tipo} onChange={(e) => handle("tipo", e.target.value)}>
                      <option>CLT</option>
                      <option>PJ</option>
                      <option>Estágio</option>
                      <option>Temporário</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Nível</label>
                    <select className="w-full border border-slate-200 rounded-lg p-2 text-sm bg-white focus:outline-blue-500" value={nova.senioridade} onChange={(e) => handle("senioridade", e.target.value)}>
                      <option>Júnior</option>
                      <option>Pleno</option>
                      <option>Sênior</option>
                      <option>Liderança</option>
                    </select>
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Descrição Detalhada *</label>
                  <textarea className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:outline-blue-500" placeholder="Atividades e escopo da vaga..." rows="3" value={nova.descricao} onChange={(e) => handle("descricao", e.target.value)} />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Competências Necessárias</label>
                  <input className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:outline-blue-500" placeholder="Separadas por vírgula (Ex: React, Node, Git)" value={nova.competencias} onChange={(e) => handle("competencias", e.target.value)} />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Salário / Faixa Salarial</label>
                  <input className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:outline-blue-500" placeholder="Ex: R$ 5.000,00 ou A Combinar" value={nova.salario} onChange={(e) => handle("salario", e.target.value)} />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Benefícios</label>
                  <input className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:outline-blue-500" placeholder="Ex: VA, VR, Plano de Saúde" value={nova.beneficios} onChange={(e) => handle("beneficios", e.target.value)} />
                </div>
              </div>

              <div className="p-4 border-t border-slate-100 flex items-center justify-end gap-2 bg-slate-50 rounded-b-xl">
                <button
                  type="button"
                  onClick={closeModel}
                  className="px-4 py-2 border border-slate-200 rounded-lg bg-white text-sm font-medium text-slate-700 hover:bg-slate-100 transition"
                >
                  Cancelar
                </button>
                <button
                  onClick={editando ? update : add}
                  disabled={loadingBtn}
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg shadow-sm transition disabled:opacity-50 min-w-[120px]"
                >
                  {loadingBtn ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    </div>
                  ) : editando ? (
                    "Salvar Alterações"
                  ) : (
                    "Publicar Vaga"
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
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
          <span className={`px-2 py-0.5 rounded text-[10px] font-semibold tracking-wide uppercase ${
            v.status === 'Disponível' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-600'
          }`}>
            {v.status}
          </span>
        </div>
        
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
          <span className="flex items-center gap-1"><Briefcase className="h-3.5 w-3.5 text-slate-400" />{v.area || "Geral"}</span>
          {/* CORREÇÃO: Ajustada a interpolação de string para evitar o erro de subtração de objetos */}
          <span className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-slate-400" />
            {v.cidade ? `${v.cidade.nome} - ${v.cidade.estado?.uf || ''}` : "Não informado"}
          </span>
          <span className="flex items-center gap-1"><Layers className="h-3.5 w-3.5 text-slate-400" />{v.modalidade} • {v.tipo}</span>
          {v.salario && <span className="flex items-center gap-1 text-slate-600 font-medium"><DollarSign className="h-3.5 w-3.5 text-slate-400" />{v.salario}</span>}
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
          title="Editar Vaga"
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
          title={v.status === "Disponível" ? "Desativar vaga" : "Ativar vaga"}
        >
          {v.status === "Disponível" ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>

        <button
          onClick={() => onRemove(v.uuid)}
          className="p-1.5 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 transition"
          title="Excluir Vaga"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
