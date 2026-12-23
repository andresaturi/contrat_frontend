import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { 
  ArrowLeft, Share2, Copy, MessageSquare, CheckCircle, 
  MapPin, Briefcase, DollarSign, Award, Gift, Calendar 
} from "lucide-react";
import api from "../services/api";
import Loading from "../components/Loading";
import Capitalize from "../utils/Capitalize";
import ModalCandidatura from "../components/ModalCandidatura";
import { useEmpresa } from "../context/EmpresaContext";

export default function VagaDetalhe() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [vaga, setVaga] = useState(null);
  const [loading, setLoading] = useState(true);  
  const [modalOpen, setModalOpen] = useState(false);
  const [loadingDados, setLoadingDados] = useState(false);
  const [enviando, setEnviando] = useState(false);  
  const [whatsappLink, setWhatsAppLink] = useState("");
  const [candidato, setCandidato] = useState({
    nome: "",
    cpf: "",
    telefone: "",
    curriculoData: null,
  });
  
  const { empresa } = useEmpresa();

  const urlDaVaga = useMemo(() => {
    return `${window.location.origin}/vagas/${id}`;
  }, [id]);

  const fetchVaga = async () => {
      try {
        setLoading(true);        
        const { data } = await api.get(`/vagas/${id}`);
        setVaga(data);
        sessionStorage.setItem("returnTo", `/vagas/${id}`);        
       
        const mensagemWhatsapp = encodeURIComponent(
          `Olá, tenho interesse na vaga ${Capitalize(data?.titulo)}. Link: ${window.location.origin}/vagas/${id}`
        ); 

        if (empresa?.telefone) {
          setWhatsAppLink(`https://wa.me/${empresa.telefone.replace(/\D/g, "")}?text=${mensagemWhatsapp}`);
        }
        countviews(id);

      } catch (error) {
        toast.error("Erro ao carregar a vaga");
        console.error(error);
        navigate("/vagas");
      } finally {        
        setLoading(false);
      }
  };
  
  useEffect(() => {
    if (!empresa?.uuid) return;

    fetchVaga();
  }, [id, empresa?.uuid]);

  const copiarVaga = async () => {
    if (!vaga) return;

    const texto = `
  📣 Vaga: ${vaga?.titulo || "-"}
  - Modalidade: ${vaga?.modalidade || "-"}
  - Tipo: ${vaga?.tipo || "-"}
  - Local: ${vaga?.cidade?.nome} - ${vaga?.cidade?.estado?.uf}
  - Área: ${vaga?.area || "-"}
  - Descrição: ${vaga?.descricao || "-"}
  - Competências: ${vaga?.competencias || "-"}
  - Salário: ${vaga?.salario || "A combinar"}
  - Benefícios: ${vaga?.beneficios || "-"}
  - Link: ${urlDaVaga}
  `.trim();

    try {
      await navigator.clipboard.writeText(texto);
      toast.success("Texto informativo da vaga copiado!");
    } catch {
      toast.error("Não foi possível copiar o texto.");
    }
  };

  const countviews = async (id) => {
    const key = `vaga_view_${id}`;

    if (sessionStorage.getItem(key)) {
      return;
    }

    try {
      await api.post(`/vagas/${id}/view`);
      sessionStorage.setItem(key, "1");
    } catch (error) {
      console.error("Erro ao contar visualização:", error);
    }
  };

  const compartilhar = async () => {
    if (!vaga) return;

    const titulo = vaga?.titulo ? Capitalize(vaga.titulo) : "Vaga";
    const texto = `Olha essa vaga: ${titulo}`;

    try {
      if (navigator.share) {
        await navigator.share({ title: titulo, text: texto, url: urlDaVaga });
      } else {
        await navigator.clipboard.writeText(urlDaVaga);
        toast.success("Link da vaga copiado com sucesso!");
      }
    } catch {
      // Compartilhamento cancelado pelo usuário
    }
  };

  const abrirModal = async () => {
    const token = localStorage.getItem("token");
    setLoadingDados(true);

    if (!token) {
      toast.info("Faça login para se candidatar");
      navigate("/login");
      setLoadingDados(false);
      return;
    }

    try {
      setModalOpen(true);
      const { data } = await api.get("/candidatos/me");

      if (!data?.cpf) {
        toast.warning("Antes de se candidatar, complete seus dados e envie seu currículo");
        navigate("/candidato");
        return;
      }

      setCandidato({
        nome: data.nome,
        cpf: data.cpf,
        telefone: data.telefone,
        curriculoData: data.updated_at || data.created_at,
      });      
      
    } catch {
      toast.warning("Antes de se candidatar, complete seus dados e envie seu currículo");
      navigate("/candidato");
    } finally {
      setLoadingDados(false);
    }
  };

  const enviarCandidatura = async () => {
    if (!vaga?.id) return;

    try {
      setEnviando(true);
      await api.post("/candidaturas", { vaga_id: vaga.uuid });
      setModalOpen(false);
      toast.success("Sua candidatura foi enviada com sucesso!");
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

  const formatarData = (iso) => (iso ? new Date(iso).toLocaleDateString("pt-BR") : "");

  if (loading || !empresa) return <Loading />;
  if (!vaga) return null;

  const isDisponivel = vaga.status === "Disponível";
  const vagaVisitante = vaga.origem === "visitante";
  const vagaAdmin = vaga.origem === "admin";

  const whatsappAnunciante = vaga.whatsapp
      ? vaga.whatsapp.replace(/\D/g, "")
      : "";

  const whatsappVisitanteLink =
      vagaVisitante && whatsappAnunciante
          ? `https://wa.me/55${whatsappAnunciante}?text=${encodeURIComponent(
              `Olá, tenho interesse na vaga ${Capitalize(vaga.titulo)}.`
          )}`
          : "";

  return (
    <motion.div 
      initial={{ opacity: 0, y: 12 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="max-w-4xl mx-auto py-10 px-4 sm:px-6 lg:px-8"
    >
      {/* BOTÃO VOLTAR & TOPO */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 text-left">
        <div className="space-y-1">
          <Link
            to="/vagas"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-500 hover:text-slate-800 transition mb-2"
          >
            <ArrowLeft className="w-4 h-4" /> Voltar para listagem
          </Link>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight lg:text-4xl">
            {vaga?.titulo ? Capitalize(vaga.titulo) : "Vaga"}
          </h1>
          
          {/* BADGES METADADOS DE SUBTÍTULO */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-1 text-sm font-medium text-slate-500">
            {vaga?.area && <span className="flex items-center gap-1"><Briefcase className="w-3.5 h-3.5 text-slate-400" /> {vaga.area}</span>}
            <span className="text-slate-300 hidden sm:inline">•</span>
            {vaga?.cidade?.nome && (
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" /> {vaga.cidade.nome} - {vaga.cidade.estado?.uf}
              </span>
            )}
            <span className="text-slate-300 hidden sm:inline">•</span>
            {vaga?.modalidade && <span className="bg-slate-100 px-2 py-0.5 rounded text-xs text-slate-700 font-semibold">{vaga.modalidade}</span>}
            {vaga?.tipo && <span className="bg-slate-100 px-2 py-0.5 rounded text-xs text-slate-700 font-semibold">{vaga.tipo}</span>}
          </div>
        </div>
      </div>

      {/* PAINEL CENTRAL DETALHADO */}
      <div className="rounded-2xl border border-slate-100 bg-white p-6 md:p-8 shadow-sm space-y-6 text-left">
        
        {/* REPLICADOR DE STATUS E SALÁRIO */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 pb-5">
          <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${
            isDisponivel
              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border-rose-200 bg-rose-50 text-rose-700"
          }`}>
            {vaga.status}
          </span>

          <span className="inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full border border-slate-200 bg-slate-50 text-slate-700">
          <DollarSign className="w-3.5 h-3.5 text-slate-500" />

          Salário: {
            vaga.salario_a_combinar || vaga.salario == null
              ? "A combinar"
              : Number(vaga.salario).toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL"
                })
          }
        </span>
          {vaga?.senioridade && (
            <span className="text-xs font-bold px-3 py-1 rounded-full border border-slate-200 bg-slate-50 text-slate-600">
              Nível: {vaga.senioridade}
            </span>
          )}
        </div>

        {/* DETALHES GERAIS */}
        <div className="space-y-6 text-slate-700 leading-relaxed">
          <div>            
            <p className="whitespace-pre-line text-slate-600 font-medium text-sm md:text-base">
              {vaga?.descricao ? Capitalize(vaga.descricao) : "Nenhuma descrição fornecida."}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 pt-2">
            {vaga?.competencias && (
              <div className="bg-slate-50/50 p-4 border border-slate-100 rounded-xl">
                <h3 className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 mb-2">
                  <Award className="w-4 h-4 text-slate-500" /> Competências desejadas
                </h3>
                <p className="text-sm text-slate-600 font-medium whitespace-pre-line">
                  {Capitalize(vaga.competencias)}
                </p>
              </div>
            )}
            
            {vaga?.beneficios && (
              <div className="bg-slate-50/50 p-4 border border-slate-100 rounded-xl">
                <h3 className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 mb-2">
                  <Gift className="w-4 h-4 text-slate-500" /> Benefícios oferecidos
                </h3>
                <p className="text-sm text-slate-600 font-medium whitespace-pre-line">
                  {Capitalize(vaga.beneficios)}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* BOTÕES E RECURSOS DE AÇÃO */}
        <div className="pt-6 border-t border-slate-100 space-y-4">
          <div className="flex flex-wrap gap-3 items-center">            

            {/* WHATSAPP DO ANUNCIANTE */}
            {vagaVisitante && whatsappVisitanteLink && (
                <a
                    href={whatsappVisitanteLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-3 rounded-xl transition shadow-md shadow-emerald-100 active:scale-[0.98]"
                >
                    <MessageSquare className="w-4 h-4" />
                    Falar com anunciante
                </a>
            )}

            {/* WHATSAPP DA EMPRESA */}
            {vagaAdmin && empresa.candidatura_whats && whatsappLink && (
              <>
              <button
                  onClick={abrirModal}
                  disabled={!isDisponivel}
                  className="inline-flex items-center gap-2 text-white font-bold px-6 py-3 rounded-xl transition shadow-md disabled:opacity-50 active:scale-[0.98]"
                  style={{
                    backgroundColor: empresa?.cor_primaria || "#2563eb",
                    boxShadow: isDisponivel ? `0 4px 14px ${empresa?.cor_primaria || "#2563eb"}33` : "none"
                  }}
                >
                  <CheckCircle className="w-4 h-4" />
                  Candidatar
                </button>
                <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-3 rounded-xl transition shadow-md shadow-emerald-100 active:scale-[0.98]"
                >
                    <MessageSquare className="w-4 h-4" />
                    Candidatar pelo WhatsApp
                </a>
              </>
            )}

            <div className="flex items-center gap-1.5 ml-0 sm:ml-auto">
              <button
                onClick={compartilhar}
                className="p-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 transition hover:text-slate-900"
                title="Compartilhar Link"
                aria-label="Compartilhar vaga"
              >
                <Share2 className="w-4 h-4" />
              </button>

              <button
                onClick={copiarVaga}
                className="p-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 transition hover:text-slate-900"
                title="Copiar dados da vaga"
                aria-label="Copiar texto da vaga"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="text-xs font-medium text-slate-400 bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-slate-400 flex-shrink-0" />
            <span className="truncate">Link da Vaga: <strong className="text-slate-600 break-all">{urlDaVaga}</strong></span>
          </div>
        </div>
      </div>

      {/* MODAL CONTEXTUALIZADO */}
      <ModalCandidatura
        modalOpen={modalOpen}
        setModalOpen={setModalOpen}
        vaga={vaga}
        loadingDados={loadingDados}
        candidato={candidato}
        formatarData={formatarData}
        navigate={navigate}
        enviarCandidatura={enviarCandidatura}
        enviando={enviando}
        empresa={empresa}
        whatsappLink={whatsappLink}
      />
    </motion.div>
  );
}