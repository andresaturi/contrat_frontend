import React from "react";
import { motion } from "framer-motion";
import { useEmpresa } from "../context/EmpresaContext";

export default function Sobre() {
  const { empresa } = useEmpresa();
  return (
    <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.6 }} className="space-y-6 py-6">
      <div
        className="
          prose
          max-w-none
          prose-h1:text-[var(--brand)]
          prose-h2:text-[var(--brand)]
        "
        dangerouslySetInnerHTML={{
          __html: empresa?.sobre || ""
        }}
      />
    </motion.div>
  );
}
