import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, User, CreditCard, Phone, FileText, CheckCircle, MessageSquare } from "lucide-react";
import Capitalize from "../utils/Capitalize";

export default function ModalCandidatura({
  modalOpen,
  setModalOpen,
  vaga,
  loadingDados,
  candidato,
  formatarData,
  navigate,
  enviarCandidatura,
  enviando,
  empresa,
  whatsappLink
}) {
  return (
    <div className="min-h-[1px]">
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 px-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 relative border border-slate-100 overflow-hidden"
            >
              {/* BOTÃO DE FECHAR */}
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition"
              >
                <X className="w-5 h-5" />
              </button>

              {/* CABEÇALHO DO MODAL */}
              <div className="mb-5 text-left pr-8">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">
                  Confirmação de Inscrição
                </span>
                <h2 className="text-xl font-extrabold text-slate-800 tracking-tight leading-snug">
                  {vaga?.titulo ? Capitalize(vaga.titulo) : "Vaga"}
                </h2>
              </div>

              {loadingDados ? (
                <div className="py-12 flex justify-center items-center">
                  {/* Se você tiver um componente <Loading />, ele entra aqui */}
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-800"></div>
                </div>
              ) : (
                <>
                  {/* CARD DE REVISÃO DE DADOS */}
                  <div className="bg-slate-50/80 rounded-2xl p-4 border border-slate-100 space-y-3 text-left">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                      Revise seus dados cadastrais
                    </p>
                    
                    <div className="flex items-center gap-2.5 text-sm text-slate-700">
                      <User className="w-4 h-4 text-slate-400 flex-shrink-0" />
                      <span className="font-medium text-slate-500 w-16">Nome:</span>
                      <span className="font-semibold text-slate-800 truncate">
                        {candidato?.nome ? Capitalize(candidato.nome) : "-"}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5 text-sm text-slate-700">
                      <CreditCard className="w-4 h-4 text-slate-400 flex-shrink-0" />
                      <span className="font-medium text-slate-500 w-16">CPF:</span>
                      <span className="font-medium text-slate-800">{candidato?.cpf || "-"}</span>
                    </div>

                    <div className="flex items-center gap-2.5 text-sm text-slate-700">
                      <Phone className="w-4 h-4 text-slate-400 flex-shrink-0" />
                      <span className="font-medium text-slate-500 w-16">Telefone:</span>
                      <span className="font-medium text-slate-800">{candidato?.telefone || "-"}</span>
                    </div>

                    {candidato?.curriculoData && (
                      <div className="flex items-center gap-2.5 text-xs text-slate-500 pt-2 border-t border-slate-200/60 mt-1">
                        <FileText className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                        <span>
                          Currículo atualizado em: <strong className="text-slate-700">{formatarData(candidato.curriculoData)}</strong>
                        </span>
                      </div>
                    )}
                  </div>

                  {/* BOTÕES DE AÇÃO */}
                  <div className="flex flex-col sm:flex-row gap-2.5 mt-6">
                    <button
                      onClick={() => navigate("/candidato")}
                      className="flex-1 order-2 sm:order-1 border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold py-3 rounded-xl text-sm transition active:scale-[0.99]"
                    >
                      Editar currículo
                    </button>

                    <button
                      onClick={enviarCandidatura}
                      disabled={enviando}
                      className="flex-1 order-1 sm:order-2 inline-flex items-center justify-center gap-2 text-white font-bold py-3 rounded-xl text-sm shadow-md transition disabled:opacity-50 active:scale-[0.99]"
                      style={{
                        backgroundColor: empresa?.cor_primaria || "#2563eb",
                        boxShadow: `0 4px 12px ${empresa?.cor_primaria || "#2563eb"}33`
                      }}
                    >
                      <CheckCircle className="w-4 h-4" />
                      {enviando ? "Enviando..." : "Enviar candidatura"}
                    </button>
                  </div>

                  {/* CANAL ADICIONAL (WHATSAPP) */}
                  {empresa?.candidatura_whats && (
                    <div className="mt-3 pt-3 border-t border-slate-100">
                      <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl text-sm transition shadow-sm shadow-emerald-100 active:scale-[0.99]"
                      >
                        <MessageSquare className="w-4 h-4" />
                        Enviar pelo WhatsApp
                      </a>
                    </div>
                  )}
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}