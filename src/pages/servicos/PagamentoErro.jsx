import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { XCircle, ArrowLeft } from "lucide-react";

export default function PagamentoErro() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50/70 px-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="bg-white border border-slate-100 rounded-2xl shadow-xl shadow-slate-200/50 p-8 sm:p-10 text-center max-w-md w-full"
            >
                <div className="w-16 h-16 rounded-2xl bg-red-50 border border-red-100 text-red-600 flex items-center justify-center mx-auto mb-6">
                    <XCircle className="w-8 h-8" />
                </div>

                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-red-600 bg-red-50 px-3 py-1 rounded-full mb-3">
                    Pagamento não concluído
                </span>

                <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-2">
                    Não foi possível concluir o pagamento
                </h1>

                <p className="text-sm font-medium text-slate-500 leading-relaxed">
                    O pagamento do seu serviço não foi concluído.
                    Você pode tentar novamente escolhendo um plano.
                </p>

                <button
                    onClick={() => navigate("/servicos")}
                    className="mt-8 w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 px-5 rounded-xl transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Voltar para serviços
                </button>
            </motion.div>
        </div>
    );
}
