import React, { useEffect, useState } from "react";
import {
  Briefcase,
  MapPin,
  DollarSign,
  Award,
  Gift,
  X,
  CheckCircle2,
  PlusCircle
} from "lucide-react";
import { toast } from "sonner";
import { useNavigate, useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import api from "../services/api";
import Loading from "../components/Loading";
import Capitalize from "../utils/Capitalize";


export default function Vagas() {
  const [vagas, setVagas] = useState([]);
  const [loading, setLoading] = useState(true);
  const whatsappNumber = "5516993185309";
  const [whatsappLink, setWhatsAppLink] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [vagaSelecionada, setVagaSelecionada] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const abertas = Array.isArray(vagas)  
  ? vagas.filter((v) => v.status === "Disponível")
  : [];
  const [loadingDados, setLoadingDados] = useState(false);

  const navigate = useNavigate();

  const [candidato, setCandidato] = useState({
    nome: "",
    cpf: "",
    telefone: "",
    curriculoData: null,
  });

  useEffect(() => {
    const fetchVagas = async () => {
      try {
        setLoading(true);
        const response = await api.get("/vagas");

        const lista = Array.isArray(response.data)
          ? response.data
          : response.data?.data ?? response.data?.vagas ?? [];

        setVagas(lista);

      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchVagas();
  }, []);


  const abrirModal = async (vaga) => {
    const token = localStorage.getItem("token");
    setLoadingDados(true);

    if (!token) {      
      setLoadingDados(false);
      return;
    }

    try {
      setModalOpen(true);

      const { data } = await api.get("/candidatos/me");

      if (!data?.cpf) {
        toast.warning(
          "Antes de se candidatar, complete seus dados e envie seu currículo"
        );
        navigate("/candidato");
        return;
      }

      setCandidato({
        nome: data.nome,
        cpf: data.cpf,
        telefone: data.telefone,
        curriculoData: data.updated_at || data.created_at,
      });

      // ✅ define a vaga
      setVagaSelecionada(vaga);

      // ✅ usa a vaga DIRETAMENTE
      const mensagemWhatsapp = encodeURIComponent(
        `Olá, tenho interesse na vaga ${Capitalize(vaga.titulo)}`
      );

      setWhatsAppLink(
        `https://wa.me/${whatsappNumber}?text=${mensagemWhatsapp}`
      );

    } catch (error) {
      toast.warning(
        "Antes de se candidatar, complete seus dados e envie seu currículo"
      );
      navigate("/candidato");
    } finally {
      setLoadingDados(false);
    }
  };

  const copiarVaga = async (vaga) => {
    const texto = `
    *Vaga:* ${vaga?.titulo || "-"}
    *Modalidade:* ${vaga?.modalidade || "-"}
    *Tipo:* ${vaga?.tipo || "-"}
    *Local:* ${vaga?.cidade?.nome || "-"}
    *Descrição:* ${vaga?.descricao || "-"}
    *Competências:* ${vaga?.competencias || "-"}
    *Salário:* ${vaga?.salario || "A combinar"}
    *Benefícios:* ${vaga?.beneficios || "-"}
    `.trim();

      await navigator.clipboard.writeText(texto);
      toast.success("Texto da vaga copiado");
  };

  const enviarCandidatura = async () => {
    if (!vagaSelecionada) return;

    try {
      setEnviando(true);

      await api.post("/candidaturas", {
        vaga_id: vagaSelecionada.uuid,
      });

      setModalOpen(false);
      toast.success("Candidatura enviada com sucesso");

    } catch (error) {
      if (error.response?.status === 409) {
        toast.warning("Você já se candidatou a esta vaga");
      } else if (error.response?.status === 401) {
        toast.error("Faça login para se candidatar");
        navigate("/login");
      } else {
        toast.error("Erro ao enviar candidatura");
      }
    } finally {
      setEnviando(false);
    }
  };

  const shareVaga = async (vaga) => {
    const titulo = vaga?.titulo ? Capitalize(vaga.titulo) : "Vaga";
    const texto = `Encontrei essa vaga : ${titulo}`;
    const url = `${window.location.origin}/vagas`; 

    try {
      if (navigator.share) {
        await navigator.share({ title: titulo, text: texto, url });
        toast.success("Compartilhado");
      } else {
        await navigator.clipboard.writeText(url);
        toast.success("Link copiado");
      }
    } catch {
      // usuário pode cancelar o share, não trate como erro grave
    }
  };

  const formatarData = (iso) => {
    if (!iso) return null;
    return new Date(iso).toLocaleDateString("pt-BR");
  };

  if (loading) {
    return <Loading/>
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full max-w-6xl mx-auto px-4 py-8 min-h-[70vh]"
    >
      {/* TÍTULO DA PÁGINA */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="text-left">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            <span className="w-2 h-8 bg-[var(--brand)] rounded-full inline-block" />
            Vagas disponíveis
          </h1>

          <p className="text-sm font-medium text-slate-500 mt-1 pl-5">
            Encontre a oportunidade ideal para o seu perfil profissional.
          </p>
        </div>

        <button
          onClick={() => navigate("/anunciar-vaga")}
          className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition shadow-sm shadow-blue-600/20 active:scale-[0.98] w-full sm:w-auto"
        >
          <PlusCircle className="w-5 h-5" />
          Anuncie sua vaga no portal
        </button>
      </div>

      {/* LISTAGEM DE VAGAS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {abertas.map((v) => (
          <motion.div
            key={v.id}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm shadow-slate-100/40 hover:shadow-md hover:border-slate-200/80 transition flex flex-col h-full text-left relative overflow-hidden group"
          >
            <Link to={`/vagas/${v.uuid}`} className="flex flex-col h-full justify-between">
              <div>
                {/* CABEÇALHO CARD */}
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-xl font-bold text-slate-800 tracking-tight group-hover:text-[var(--brand)] transition">
                    {Capitalize(v.titulo)}
                  </h2>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-slate-50 border border-slate-100 text-slate-500 whitespace-nowrap">
                    {v.modalidade} {v.tipo ? `• ${v.tipo}` : ""}
                  </span>
                </div>

                {/* DESCRIÇÃO */}
                <p className="text-slate-600 text-sm font-medium leading-relaxed mt-3 line-clamp-3">
                  {Capitalize(v.descricao)}
                </p>

                {/* GRID DE DETALHES TÉCNICOS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-xs font-semibold text-slate-500 mt-5 pt-4 border-t border-slate-50">
                  {v.cidade?.nome && (
                    <div className="flex items-center gap-2 min-w-0">
                      <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0" />
                      <span className="truncate text-slate-700">
                        {Capitalize(v.cidade.nome)} - {v.cidade?.estado?.uf}
                      </span>
                    </div>
                  )}
                  
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-slate-400 flex-shrink-0" />
                    <span className="text-slate-700 truncate">
                      {v.salario || "A combinar"}
                    </span>
                  </div>

                  {v.competencias && (
                    <div className="flex items-center gap-2 col-span-1 sm:col-span-2 min-w-0">
                      <Award className="w-4 h-4 text-slate-400 flex-shrink-0" />
                      <span className="truncate text-slate-600">
                        <strong className="text-slate-800 font-bold">Requisitos:</strong> {Capitalize(v.competencias)}
                      </span>
                    </div>
                  )}

                  {v.beneficios && (
                    <div className="flex items-center gap-2 col-span-1 sm:col-span-2 min-w-0">
                      <Gift className="w-4 h-4 text-slate-400 flex-shrink-0" />
                      <span className="truncate text-slate-600">
                        <strong className="text-slate-800 font-bold">Benefícios:</strong> {Capitalize(v.beneficios)}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* BOTÃO INTERESSE */}
              <div className="pt-5 mt-auto">
                <span className="w-full inline-flex items-center justify-center bg-empresa text-white group-hover:text-white font-bold py-2.5 rounded-xl text-sm border border-slate-100 group-hover:border-transparent transition-all shadow-sm">
                  Tenho interesse
                </span>
              </div>
            </Link>
          </motion.div>
        ))}

        {/* ESTADO VAZIO */}
        {abertas.length === 0 && !loadingDados && (
          <div className="col-span-full border-2 border-dashed border-slate-100 rounded-2xl p-12 text-center bg-slate-50/20">
            <Briefcase className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-sm font-bold text-slate-700">Nenhuma vaga aberta no momento</p>
            <p className="text-xs font-medium text-slate-400 mt-0.5">Volte mais tarde para conferir novas oportunidades.</p>
          </div>
        )}
      </div>

      {/* SEÇÃO LOADING GLOBAL */}
      {loadingDados && (
        <div className="col-span-full flex justify-center py-12">
          <Loading />
        </div>
      )}

      {/* MODAL DE CANDIDATURA */}
      <AnimatePresence>
        {modalOpen && !loadingDados && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.96, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 10 }}
              className="bg-white rounded-2xl border border-slate-100 shadow-2xl w-full max-w-md p-6 relative overflow-hidden text-left"
            >
              {/* BOTÃO FECHAR MODAL */}
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition"
              >
                <X className="w-4 h-4" />
              </button>

              {/* HEAD MODAL */}
              <div className="mb-5 pr-8">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--brand)] mb-1 block">
                  Confirmar inscrição
                </span>
                <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
                  {Capitalize(vagaSelecionada?.titulo)}
                </h2>
              </div>

              {/* INFO DO CANDIDATO */}
              <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-4 space-y-2.5 text-sm font-semibold text-slate-600">
                <div className="flex justify-between items-center py-1 border-b border-slate-100/60">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Nome</span>
                  <span className="text-slate-800 text-right truncate max-w-[200px]">
                    {Capitalize(candidato.nome) || "-"}
                  </span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-slate-100/60">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">CPF</span>
                  <span className="text-slate-800 font-mono">{candidato.cpf || "-"}</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Telefone</span>
                  <span className="text-slate-800">{candidato.telefone || "-"}</span>
                </div>
              </div>

              {/* INFO DO CURRÍCULO */}
              {candidato.curriculoData && (
                <div className="mt-4 flex items-center gap-2 px-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  <p className="text-xs font-medium text-slate-500">
                    Currículo atualizado em <strong className="text-slate-700 font-bold">{formatarData(candidato.curriculoData)}</strong>
                  </p>
                </div>
              )}

              {/* BOTÕES DE AÇÃO */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
                <button
                  onClick={() => navigate("/candidato")}
                  className="w-full text-center px-4 py-3 text-xs font-bold border border-slate-200 rounded-xl text-slate-700 bg-white hover:bg-slate-50 active:scale-[0.98] transition"
                >
                  Editar Currículo
                </button>

                <button
                  onClick={enviarCandidatura}
                  disabled={enviando}
                  className="w-full inline-flex items-center justify-center bg-[var(--brand)] hover:bg-opacity-90 text-white text-xs font-bold py-3 rounded-xl transition disabled:opacity-50 active:scale-[0.98] shadow-md shadow-blue-900/10"
                >
                  {enviando ? "Enviando..." : "Enviar Candidatura"}
                </button>
              </div>

              {/* WHATSAPP */}
              <div className="mt-3">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-3 rounded-xl transition active:scale-[0.98] shadow-sm shadow-emerald-600/10"
                >
                  Enviar pelo WhatsApp
                </a>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
