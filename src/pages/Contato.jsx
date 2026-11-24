import React from "react";
import { motion } from "framer-motion";
import { useEmpresa } from "../context/EmpresaContext";
import Loading from "../components/Loading";
import Capitalize from "../utils/Capitalize";
import { MapPin, Mail, Phone, MessageSquare } from "lucide-react";

export default function Contato() {
  const { empresa } = useEmpresa();

  const mensagemWhatsapp = encodeURIComponent("Olá, vim através do site.");

  const whatsappLink = `https://wa.me/${
    empresa?.telefone?.replace(/\D/g, "")
  }?text=${mensagemWhatsapp}`;

  if (!empresa) {
    return <Loading />;
  }

  // Variantes de animação para efeito de cascata (stagger) nos elementos
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-slate-50/50">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-5xl grid md:grid-cols-12 gap-8 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden"
      >
        {/* COLUNA ESQUERDA: Informações de Contato */}
        <div className="md:col-span-7 p-8 md:p-12 flex flex-col justify-center">
          <motion.div variants={itemVariants} className="mb-8 text-left">
            <span className="text-xs font-bold tracking-wider text-slate-400 uppercase">
              Fale Conosco
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-1">
              Canais de <span className="text-[var(--cor-primaria)]">Contato</span>
            </h1>
            <p className="text-slate-500 mt-2">
              Estamos prontos para atender você. Escolha o canal de sua preferência.
            </p>
          </motion.div>

          <div className="space-y-6">
            {/* ENDEREÇO */}
            <motion.div variants={itemVariants} className="flex items-start gap-4 group">
              <div className="p-3 bg-slate-100 group-hover:bg-blue-50 text-slate-600 group-hover:text-[var(--cor-primaria)] rounded-xl transition-colors">
                <MapPin className="w-6 h-6" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-slate-800">Nosso Endereço</h3>
                <p className="text-sm text-slate-600 mt-0.5">
                  {empresa?.logradouro}, {empresa?.numero}{" "}
                  {empresa?.complemento && `• ${empresa.complemento}`}
                </p>
                <p className="text-sm text-slate-500">
                  {empresa?.bairro} — {empresa?.cidade} / {empresa?.estado}
                </p>
              </div>
            </motion.div>

            {/* E-MAIL */}
            <motion.div variants={itemVariants} className="flex items-start gap-4 group">
              <div className="p-3 bg-slate-100 group-hover:bg-blue-50 text-slate-600 group-hover:text-[var(--cor-primaria)] rounded-xl transition-colors">
                <Mail className="w-6 h-6" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-slate-800">E-mail Corporativo</h3>
                <a 
                  href={`mailto:${empresa?.email}`} 
                  className="text-sm text-slate-600 hover:text-[var(--cor-primaria)] transition-colors mt-0.5 block"
                >
                  {empresa?.email}
                </a>
              </div>
            </motion.div>

            {/* TELEFONE */}
            <motion.div variants={itemVariants} className="flex items-start gap-4 group">
              <div className="p-3 bg-slate-100 group-hover:bg-blue-50 text-slate-600 group-hover:text-[var(--cor-primaria)] rounded-xl transition-colors">
                <Phone className="w-6 h-6" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-slate-800">Telefone / Fixo</h3>
                <p className="text-sm text-slate-600 mt-0.5">{empresa?.telefone}</p>
              </div>
            </motion.div>
          </div>

          {/* BOTÃO WHATSAPP */}
          <motion.div variants={itemVariants} className="mt-10 text-left">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3.5 rounded-xl transition-all shadow-md hover:shadow-lg shadow-green-600/20 active:scale-[0.98]"
            >
              <MessageSquare className="w-5 h-5 fill-current" />
              Chamar no WhatsApp
            </a>
          </motion.div>
        </div>

        {/* COLUNA DIREITA: Imagem de Capa */}
        <div className="md:col-span-5 relative min-h-[300px] md:min-h-full bg-slate-900">
          {empresa?.capa_url ? (
            <img
              src={empresa.capa_url}
              alt={empresa.nome_fantasia || "Imagem de Capa"}
              className="absolute inset-0 w-full h-full object-cover opacity-80 md:opacity-100 transition-opacity"
            />
          ) : (
            // Fallback caso a empresa não tenha capa cadastrada
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-tr from-[var(--cor-primaria)] to-slate-900 p-8 text-center">
              <p className="text-white/60 text-sm font-medium">
                {Capitalize(empresa?.nome_fantasia)}
              </p>
            </div>
          )}
          {/* Gradiente sutil por cima da imagem no mobile para garantir contraste de borda */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent md:hidden" />
        </div>
      </motion.div>
    </div>
  );
}