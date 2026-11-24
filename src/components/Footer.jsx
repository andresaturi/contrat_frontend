import React from "react";
import Capitalize from "../utils/Capitalize";
import { useEmpresa } from "../context/EmpresaContext";
  
export default function Footer() {

  const { empresa } = useEmpresa();

  return (
    <footer
        className="text-white text-center p-6 mt-8"
        style={{
          background: `linear-gradient(
            to right,
            ${empresa?.cor_primaria || "#2563eb"},
            ${empresa?.cor_secundaria || "#1e40af"}
          )`
        }}
      >
      <p>© {new Date().getFullYear()} - {Capitalize(empresa?.nome_fantasia)} - Todos os direitos reservados.</p>
      <p className="mt-2 text-sm text-gray-400">
        Desenvolvido por{" "}
        <a href="https://smartdevs.com.br" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-300">
          Smart Devs
        </a>
      </p>
    </footer>
  );
}
