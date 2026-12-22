
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";

export default function PagamentoSucessoVaga() {
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => {
            navigate("/meus-anuncios", { replace: true });
        }, 2000);

        return () => clearTimeout(timer);
    }, [navigate]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50/70 px-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="bg-white border border-slate-100 rounded-2xl shadow-xl shadow-slate-200/50 p-8 sm:p-10 text-center max-w-md w-full relative overflow-hidden"
            >
                <div className="absolute top-0 left-0 right-0 h-1 bg-slate-100">
                    <motion.div
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 2, ease: "linear" }}
                        className="h-full bg-emerald-500"
                    />
                </div>

                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{
                        type: "spring",
                        stiffness: 260,
                        damping: 20,
                        delay: 0.1
                    }}
                    className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-6 ring-8 ring-emerald-500/5"
                >
                    <CheckCircle2 className="w-8 h-8" />
                </motion.div>

                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full mb-3">
                    Confirmação de Pagamento
                </span>

                <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-2">
                    Pagamento aprovado!
                </h1>

                <p className="text-sm font-medium text-slate-500 leading-relaxed">
                    Seu anúncio será publicado assim que o pagamento for confirmado pelo sistema.
                </p>

                <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-center gap-2 text-xs font-semibold text-slate-400">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-600" />
                    <span>Redirecionando para seus anúncios...</span>
                </div>
            </motion.div>
        </div>
    );
}
