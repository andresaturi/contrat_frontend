import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useEmpresa } from "../context/EmpresaContext";
import Loading from "../components/Loading";
import Capitalize from "../utils/Capitalize";
import { Users, Briefcase, Target, Building2, UserCheck, ArrowRight } from "lucide-react";

export default function Home() {
  const { empresa } = useEmpresa();

  if (!empresa) {
    return <Loading />;
  }

  // Configuração simples para animações em cascata nos cards
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="space-y-24 pb-16 bg-slate-50/30"
    >
      {/* 1. HERO SECTION - Ajustado posicionamento e contraste */}
      <section className="relative w-screen left-1/2 -translate-x-1/2 overflow-hidden h-[75vh] md:h-[85vh]">
        <img
          src={empresa?.capa}
          alt={Capitalize(empresa?.nome_fantasia)}
          className="w-full h-full object-cover"
        />

        {/* Gradiente escuro cobrindo o fundo para garantir a leitura do texto em qualquer imagem */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/40 to-transparent">
          <div className="mx-auto max-w-7xl h-full px-6 flex items-center md:items-end pb-12 md:pb-20">
            <div className="max-w-3xl space-y-6 backdrop-blur-md bg-slate-900/40 p-6 md:p-10 rounded-3xl border border-white/10 shadow-2xl">
              
              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight"
              >
                {Capitalize(empresa?.nome_fantasia)}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-lg md:text-xl text-slate-100 font-light"
              >
                Conectando talentos às melhores oportunidades do mercado com agilidade e humanização.
              </motion.p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to="/vagas"
                  className="inline-flex items-center gap-2 bg-[var(--cor-primaria,blue-600)] hover:opacity-95 text-white px-6 py-3.5 rounded-xl font-semibold shadow-lg transition-all duration-300 active:scale-[0.98]"
                >
                  Buscar Vagas
                  <ArrowRight className="w-5 h-5" />
                </Link>

                <Link
                  to="/contato"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3.5 rounded-xl border border-white/20 font-medium transition-colors backdrop-blur-sm"
                >
                  Falar com um especialista
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS SECTION - Entrega autoridade imediata */}
      <section className="mx-auto max-w-7xl px-6 -mt-12 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 bg-white p-6 md:p-8 rounded-2xl shadow-xl border border-slate-100 text-center">
          {[
            { value: "+500", label: "Candidatos Alocados" },
            { value: "94%", label: "Assertividade em Seleção" },
            { value: "+120", label: "Empresas Parceiras" },
            { value: "", label: "Vagas Atualizadas Diariamente", highlight: true },
          ].map((stat, idx) => (
            <div key={idx} className="space-y-1 border-r last:border-none border-slate-100 px-2 last:border-r-0">
              <span className={`text-2xl md:text-4xl font-extrabold block ${stat.highlight ? "text-[var(--cor-primaria)]" : "text-slate-800"}`}>
                {stat.value}
              </span>
              <span className="text-xs md:text-sm font-medium text-slate-500 block uppercase tracking-wider">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. DUAL PATHWAYS - Segmentação de Público (Empresa vs Candidato) */}
      <section className="mx-auto max-w-7xl px-6 space-y-8">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Como podemos ajudar você hoje?</h2>
          <p className="text-slate-500 text-sm mt-2">Escolha o seu perfil abaixo para direcionarmos o seu atendimento.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Card Candidato */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="p-8 bg-gradient-to-br from-white to-slate-50 border border-slate-100 rounded-3xl shadow-sm flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="p-3 bg-blue-50 text-[var(--cor-primaria)] w-fit rounded-2xl">
                <UserCheck className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800">Para Candidatos</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Está à procura de recolocação ou do próximo passo na sua carreira? Cadastre seu currículo gratuitamente e candidate-se às vagas alinhadas com o seu perfil profissional.
              </p>
            </div>
            <div className="pt-6">
              <Link to="/vagas" className="inline-flex items-center gap-2 font-semibold text-[var(--cor-primaria)] hover:underline text-sm group">
                Encontrar Oportunidades 
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>

          {/* Card Empresa */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="p-8 bg-gradient-to-br from-white to-slate-50 border border-slate-100 rounded-3xl shadow-sm flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="p-3 bg-slate-900 text-white w-fit rounded-2xl">
                <Building2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800">Para Empresas</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Sua empresa precisa de novos talentos ou terceirização de processos de RH? Reduza o turnover com processos modernos de hunting e gestão de departamento pessoal de ponta.
              </p>
            </div>
            <div className="pt-6">
              <Link to="/contato" className="inline-flex items-center gap-2 font-semibold text-slate-900 hover:underline text-sm group">
                Contratar Soluções 
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. DIFERENCIAIS - Adicionado Ícones e Grid Refinado */}
      <section className="mx-auto max-w-7xl px-6 bg-white py-16 rounded-3xl border border-slate-100/80 shadow-sm">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-[var(--cor-primaria)] tracking-widest uppercase">Nossos Valores</span>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-1">
            Por que escolher a {empresa?.nome_fantasia}?
          </h2>
          <p className="text-slate-500 mt-2 text-sm md:text-base">
            Combinamos infraestrutura de ponta, processos eficientes e sensibilidade humana.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-8"
        >
          {[
            {
              icon: <Users className="w-6 h-6 text-blue-600" />,
              bg: "bg-blue-50",
              t: "Atendimento próximo",
              d: "Unidade física totalmente estruturada para entrevistas, dinâmicas de grupo e treinamentos de capacitação presenciais.",
            },
            {
              icon: <Briefcase className="w-6 h-6 text-purple-600" />,
              bg: "bg-purple-50",
              t: "Especialistas em RH",
              d: "Nossa equipe é altamente focada e segmentada entre Recrutamento & Seleção (R&S) estratégico e Departamento Pessoal regulatório.",
            },
            {
              icon: <Target className="w-6 h-6 text-emerald-600" />,
              bg: "bg-emerald-50",
              t: "Foco em resultados",
              d: "Conectamos empresas e pessoas certas através de processos baseados em dados, sem perder a empatia e a humanização.",
            },
          ].map((b, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              className="rounded-2xl bg-slate-50/50 border border-slate-100/60 p-6 transition-all hover:bg-white hover:shadow-xl"
            >
              <div className={`p-3 ${b.bg} w-fit rounded-xl mb-4`}>
                {b.icon}
              </div>
              <h3 className="font-bold text-lg text-slate-800">
                {b.t}
              </h3>
              <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                {b.d}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </motion.div>
  );
}