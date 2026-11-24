import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { User, CreditCard, Phone, UploadCloud, FileCheck, Save, Eye } from "lucide-react";
import api from "../services/api";
import Loading from "../components/Loading";
import { maskCpfCnpj, maskPhone, isValidCPF } from "../utils/masks";
import { useEmpresa } from "../context/EmpresaContext";

export default function CandidatoForm() {
  const navigate = useNavigate();
  const { empresa } = useEmpresa();

  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [telefone, setTelefone] = useState("");
  const [userUuid, setUserUuid] = useState("");
  const [curriculo, setCurriculo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  const [curriculoPath, setCurriculoPath] = useState(null);
  const [curriculoData, setCurriculoData] = useState(null);

  const cleanCPF = cpf?.replace(/\D/g, "");
  const cleanPhone = telefone?.replace(/\D/g, "");
  const returnTo = sessionStorage.getItem("returnTo");

  // 🔹 CARREGAR DADOS EXISTENTES
  useEffect(() => {
    const fetchCandidato = async () => {
      try {
        const { data } = await api.get("/candidatos/me");
      
        if (data) {
          setNome(data.nome);
          setCpf(data.cpf);
          setUserUuid(data.user_uuid);
          setTelefone(data.telefone);
          setCurriculoPath(data.curriculo_path || null);
          setCurriculoData(data.updated_at || data.created_at || null);
        }
      } catch {
        toast.error("Erro ao carregar seus dados");
      } finally {
        setLoadingData(false);
      }
    };

    fetchCandidato();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!curriculo && !curriculoPath) {
      toast.error("Por favor, selecione seu currículo antes de salvar.");
      return;
    }    

    if (!isValidCPF(cleanCPF)) {
      toast.error("O CPF informado é inválido");
      return;
    }

    const formData = new FormData();
    formData.append("nome", nome);
    formData.append("cpf", cleanCPF);
    formData.append("telefone", cleanPhone);

    if (curriculo) {
      formData.append("curriculo", curriculo);
    }

    try {
      setLoading(true);
      await api.post("/candidatos", formData);

      toast.success("Cadastro atualizado com sucesso!");
      
      if (returnTo) {
        sessionStorage.removeItem("returnTo");
        navigate(returnTo);
      } else {
        navigate("/vagas");
      }
    } catch (error) {    
      toast.error(
        error.response?.data?.errors?.curriculo?.[0] ||
        error.response?.data?.message
      );
      
      if (error.response?.status === 422) {
        const errors = error.response.data.errors;
        Object.values(errors).forEach((messages) => {
          messages.forEach((msg) => toast.error(msg));
        });
      } else if (error.response?.status === 401) {
        toast.error("Sua sessão expirou, faça login novamente.");
        if (returnTo) navigate(returnTo);
        else navigate("/vagas");
      } else {
        toast.error("Erro operacional ao salvar os dados.");
      }    
    } finally {
      setLoading(false);
    }
  };

  const formatarData = (iso) =>
    new Date(iso).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

  if (loadingData) {
    return <Loading />;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex justify-center items-center min-h-[80vh] py-10 px-4"
    >
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xl shadow-slate-100/50 w-full max-w-lg p-6 md:p-8">
        {/* CABEÇALHO */}
        <div className="mb-6 text-left border-b border-slate-100 pb-4">
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Meu Cadastro pessoal
          </h1>
          <p className="text-sm font-medium text-slate-500 mt-0.5">
            Mantenha suas informações e currículo sempre atualizados.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 text-left">
          
          {/* CAMPO: NOME */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Nome Completo
            </label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Seu Nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm font-medium text-slate-800 placeholder-slate-400 bg-slate-50/30 focus:bg-white focus:border-slate-300 focus:ring-0 transition"
                required
              />
            </div>
          </div>

          {/* GRID: CPF E TELEFONE */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* CAMPO: CPF */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                CPF
              </label>
              <div className="relative">
                <CreditCard className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="000.000.000-00"
                  value={maskCpfCnpj(cpf)}
                  onChange={(e) => setCpf(maskCpfCnpj(e.target.value))}
                  className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm font-medium text-slate-800 placeholder-slate-400 bg-slate-50/30 focus:bg-white focus:border-slate-300 focus:ring-0 transition"
                  required
                />
              </div>
            </div>

            {/* CAMPO: TELEFONE */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Celular / WhatsApp
              </label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="(00) 00000-0000"
                  value={maskPhone(telefone)}
                  onChange={(e) => setTelefone(maskPhone(e.target.value))}
                  className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm font-medium text-slate-800 placeholder-slate-400 bg-slate-50/30 focus:bg-white focus:border-slate-300 focus:ring-0 transition"
                  required
                />
              </div>
            </div>
          </div>

          {/* SEÇÃO CURRÍCULO ATUAL */}
          {curriculoPath && (
            <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2 bg-emerald-100 text-emerald-700 rounded-lg">
                  <FileCheck className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Currículo na plataforma
                  </p>
                  <p className="text-xs font-semibold text-slate-600 truncate mt-0.5">
                    Enviado em: {formatarData(curriculoData)}
                  </p>
                </div>
              </div>

              <a
                href={`${import.meta.env.VITE_API_URL}/curriculos/${userUuid}/view`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold border border-slate-200 rounded-lg text-slate-700 bg-white hover:bg-slate-50 transition flex-shrink-0"
              >
                <Eye className="w-3.5 h-3.5" />
                Visualizar
              </a>
            </div>
          )}

          {/* CAMPO DE FILE UPLOAD CUSTOMIZADO */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              {curriculoPath ? "Substituir documento de currículo" : "Anexar documento de currículo"}
            </label>
            
            <label className="relative border-2 border-dashed border-slate-200 hover:border-slate-300 rounded-xl p-5 flex flex-col items-center justify-center gap-2 cursor-pointer bg-slate-50/30 hover:bg-slate-50 transition group">
              <input
                type="file"
                accept=".pdf"
                onChange={(e) => setCurriculo(e.target.files[0])}
                className="sr-only"
              />
              
              <UploadCloud className="w-8 h-8 text-slate-400 group-hover:text-slate-500 transition" />
              
              <div className="text-center">
                <span className="text-sm font-bold text-slate-700 block">
                  {curriculo ? curriculo.name : "Clique para selecionar o arquivo"}
                </span>
                <span className="text-xs font-medium text-slate-400 mt-0.5 block">
                  Formatos aceitos: PDF{/* , DOC ou DOCX */}
                </span>
              </div>
            </label>
          </div>

          {/* BOTÃO PRINCIPAL */}
          <div className="pt-3">
            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 text-white font-bold py-3.5 rounded-xl text-sm transition shadow-md disabled:opacity-50 active:scale-[0.98]"
              style={{
                backgroundColor: empresa?.cor_primaria || "#2563eb",
                boxShadow: `0 4px 14px ${empresa?.cor_primaria || "#2563eb"}33`
              }}
            >
              <Save className="w-4 h-4" />
              {loading ? "Salvando dados..." : "Salvar Cadastro"}
            </button>
          </div>

        </form>
      </div>
    </motion.div>
  );
}