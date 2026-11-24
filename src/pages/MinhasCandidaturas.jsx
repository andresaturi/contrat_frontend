import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "sonner";
import { Briefcase, Calendar, MapPin, DollarSign, ArrowRight, Info } from "lucide-react";
import api from "../services/api";
import Loading from "../components/Loading";
import Capitalize from "../utils/Capitalize";

export default function MinhasCandidaturas() {
  const navigate = useNavigate();
  const [candidaturas, setCandidaturas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    const fetchCandidaturas = async () => {
      try {
        const { data } = await api.get("/candidaturas/me");
        setCandidaturas(Array.isArray(data) ? data : []);
      } catch (error) {
        if (error.response?.status === 401) {
          toast.error("Sessão expirada. Faça login novamente.");
          navigate("/login");
        } else {
          toast.error("Erro ao carregar candidaturas");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchCandidaturas();
  }, [navigate]);

  // Função auxiliar para renderizar badges de status modernas
  const renderStatusBadge = (status) => {
    const s = status?.toLowerCase();
    if (s === "disponível" || s === "aberta" || s === "ativo") {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Em Andamento
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-200">
        Processo Encerrado
      </span>
    );
  };

  if (loading) {
    return <Loading />;
  }

  // Variantes para animações sequenciais organizadas
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <div className="min-h-[80vh] bg-slate-50/50 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Header da Página */}
        <div className="mb-8 text-left">
          <span className="text-xs font-bold text-slate-400 tracking-wider uppercase">
            Área do Candidato
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 mt-1">
            Minhas <span className="text-[var(--brand,blue-600)]">Candidaturas</span>
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Acompanhe em tempo real o status das vagas às quais você se aplicou.
          </p>
        </div>

        {candidaturas.length === 0 ? (
          /* Empty State Moderno */
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white border border-slate-100 rounded-2xl p-12 text-center shadow-sm flex flex-col items-center justify-center max-w-xl mx-auto mt-8"
          >
            <div className="p-4 bg-slate-50 text-slate-400 rounded-full mb-4">
              <Briefcase className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-800">Nenhuma candidatura encontrada</h3>
            <p className="text-slate-500 text-sm mt-1 max-w-xs leading-relaxed">
              Você ainda não se candidatou a nenhuma oportunidade. Que tal começar a buscar agora?
            </p>
            <Link
              to="/vagas"
              className="mt-6 inline-flex items-center gap-2 bg-slate-950 hover:bg-slate-800 text-white font-medium text-sm px-5 py-2.5 rounded-xl transition-all shadow-sm"
            >
              Explorar Vagas Abertas
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        ) : (
          /* Lista de Cards Dinâmica */
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-4"
          >
            {candidaturas.map((c) => (
              <motion.div
                key={c.id}
                variants={cardVariants}
                whileHover={{ y: -2 }}
                className="bg-white border border-slate-100/80 rounded-2xl p-5 md:p-6 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden"
              >
                {/* Detalhes Principais */}
                <div className="space-y-3 flex-1 text-left">
                  <div>
                    <div>
                      <h2 className="text-lg font-bold text-slate-900 tracking-tight hover:text-[var(--brand)] transition-colors">
                        {Capitalize(c.vaga.titulo)}
                      </h2>
                      <a href={`/vagas/${c.vaga.uuid}`} className="absolute inset-0" aria-label={`Ver detalhes da vaga ${c.vaga.titulo}`} />
                    </div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 mt-0.5 font-medium">
                    
                      {c.vaga.area && <span>{Capitalize(c.vaga.area)}</span>}
                      {c.vaga.area && <span className="text-slate-300">•</span>}
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        {Capitalize(c.vaga.local) || "Remoto"}
                      </span>
                    </div>
                  </div>

                  {/* Grid de Atributos Secundários */}
                  <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs md:text-sm text-slate-600 pt-1">
                    <span className="bg-slate-100 px-2.5 py-1 rounded-lg font-medium text-slate-700">
                      {Capitalize(c.vaga.modalidade)}
                    </span>
                    {c.vaga.tipo && (
                      <span className="text-slate-400 font-light">
                        Tipo: <span className="font-medium text-slate-700">{c.vaga.tipo}</span>
                      </span>
                    )}
                    <span className="inline-flex items-center gap-0.5 text-slate-500 font-light">
                      <DollarSign className="w-3.5 h-3.5 text-slate-400 -mt-0.5" />
                      {c.vaga.salario || "A combinar"}
                    </span>
                  </div>
                </div>

                {/* Status, Data de Cadastro e Ações Laterais */}
                <div className="flex md:flex-col justify-between md:justify-center items-end gap-3 w-full md:w-auto pt-3 md:pt-0 border-t md:border-t-0 border-slate-100">
                  <div className="text-left md:text-right">
                    {renderStatusBadge(c.vaga.status)}
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium tracking-wide">
                    <Calendar className="w-3 h-3 text-slate-300" />
                    <span>
                      Aplicado em {new Date(c.created_at).toLocaleDateString("pt-BR")}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}