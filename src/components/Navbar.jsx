import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEmpresa } from "../context/EmpresaContext";
import { Menu, X, User, Briefcase, Settings, LogOut, LayoutDashboard, ShieldCheck } from "lucide-react";
import {
  UserRound,
  FileText,
  BriefcaseBusiness,
  Megaphone
} from "lucide-react";

const linkCls = (active) =>
  `px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
    active 
      ? "bg-white/20 text-white shadow-sm font-semibold" 
      : "text-white/80 hover:bg-white/10 hover:text-white"
  }`;

export default function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const userRaw = localStorage.getItem("user");
  const user = userRaw ? JSON.parse(userRaw) : null;
  const isAdmin = user?.tipo === 'admin';
  const isSuperAdmin = user?.tipo === 'superadmin';
  const isCandidato = user?.tipo === "candidato";
  
  const [mobileOpen, setMobileOpen] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const { empresa } = useEmpresa();
  
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setOpen(false);
    setMobileOpen(false);
    navigate("/login");
  };
  
  // Fecha menus ao clicar fora do escopo
  useEffect(() => {    
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Sincroniza fechamento de menus na mudança de rota
  useEffect(() => {
    setMobileOpen(false);
    setOpen(false);
  }, [pathname]);

  return (
    <nav
      className="sticky top-0 z-50 backdrop-blur-md shadow-lg transition-all"
      style={{
        background: `linear-gradient(135deg, ${empresa?.cor_primaria || "#2563eb"}e6, ${empresa?.cor_secundaria || "#1e40af"}f2)`
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* BRAND / LOGO */}
          <Link to="/" className="flex items-center space-x-3 flex-shrink-0">
            {empresa?.logo ? (
              <img
                src={empresa.logo}
                alt={empresa.nome_fantasia || "Logo"}
                className="h-9 w-auto object-contain max-w-[160px]"
              />
            ) : (
              <span className="font-extrabold text-lg text-white tracking-tight">
                {empresa?.nome_fantasia || "Smart RH"}
              </span>
            )}
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden md:flex items-center gap-1">
            {isSuperAdmin ? (
              <Link to="/superadmin/parceiros" className={linkCls(pathname.startsWith("/superadmin"))}>
                Parceiros
              </Link>
            ) : (
              <>
                <Link to="/" className={linkCls(pathname === "/")}>Início</Link>
                <Link to="/vagas" className={linkCls(pathname.startsWith("/vagas"))}>Vagas</Link>
                <Link to="/servicos" className={linkCls(pathname.startsWith("/servicos"))}>Serviços</Link>
                <Link to="/sobre" className={linkCls(pathname === "/sobre")}>Quem Somos</Link>
                <Link to="/contato" className={linkCls(pathname === "/contato")}>Contato</Link>
              </>
            )}

            {/* AREA DE AUTENTICAÇÃO (DESKTOP) */}
            {!token ? (
              <Link
                to="/login"
                className="ml-4 px-5 py-2 rounded-xl bg-white text-slate-900 font-semibold text-sm hover:bg-slate-50 transition shadow-sm active:scale-[0.98]"
              >
                Login
              </Link>
            ) : (
              <div className="relative ml-4" ref={menuRef}>
                <button
                  onClick={() => setOpen((o) => !o)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-sm font-medium transition"
                >
                  <User className="w-4 h-4 opacity-80" />
                  <span>Olá, {user?.name?.split(" ")[0] || "Usuário"}</span>
                </button>

                {open && (
                  <div className="absolute right-0 mt-2 w-56 bg-white text-slate-800 rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50 py-1.5 transform origin-top-right transition-all">
                    
                    <div className="px-4 py-2 border-b border-slate-100 mb-1">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Conta conectada</p>
                      <p className="text-sm font-bold text-slate-700 truncate">{user?.email}</p>
                    </div>

                  {isCandidato ? (
                    <>
                      <Link to="/candidato" className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors">
                        <UserRound className="w-4 h-4 text-slate-400" />
                        Meus dados
                      </Link>

                      <Link to="/candidaturas" className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors">
                        <FileText className="w-4 h-4 text-slate-400" />
                        Minhas candidaturas
                      </Link>

                      <Link to="/meus-servicos" className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors">
                        <BriefcaseBusiness className="w-4 h-4 text-slate-400" />
                        Meus serviços
                      </Link>

                      <Link to="/meus-anuncios" className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors">
                        <Megaphone className="w-4 h-4 text-slate-400" />
                        Minhas vagas
                      </Link>
                    </>
                  ) : isAdmin ? (
                    <>
                      <Link to="/admin" className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900">
                        <LayoutDashboard className="w-4 h-4 text-slate-400" /> Dashboard
                      </Link>

                      <Link to="/admin/vagas" className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900">
                        <Briefcase className="w-4 h-4 text-slate-400" /> Gerenciar Vagas
                      </Link>

                      <Link to="/admin/candidaturas" className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900">
                        <ShieldCheck className="w-4 h-4 text-slate-400" /> Candidaturas
                      </Link>

                      <Link to="/admin/configuracoes" className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900">
                        <Settings className="w-4 h-4 text-slate-400" /> Configurações
                      </Link>
                    </>
                  ) : null}                    
                    <div className="border-t border-slate-100 mt-1.5 pt-1">
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2.5 w-full text-left px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50/60"
                      >
                        <LogOut className="w-4 h-4" /> Sair da conta
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* BOTÃO DISPARADOR MOBILE */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-xl text-white/90 hover:bg-white/10 transition"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* MENU MOBILE EXPANSIVO */}
      {mobileOpen && (
        <div className="md:hidden bg-slate-900/90 border-t border-white/10 px-4 pt-2 pb-6 space-y-1 animate-fadeIn">
          {isSuperAdmin ? (
            <Link to="/superadmin/parceiros" className="block py-2.5 px-3 rounded-xl text-white/90 font-medium hover:bg-white/10">
              Parceiros
            </Link>
          ) : (
            <>
              <Link to="/" className="block py-2.5 px-3 rounded-xl text-white/90 font-medium hover:bg-white/10">Início</Link>
              <Link to="/vagas" className="block py-2.5 px-3 rounded-xl text-white/90 font-medium hover:bg-white/10">Vagas</Link>
              <Link to="/sobre" className="block py-2.5 px-3 rounded-xl text-white/90 font-medium hover:bg-white/10">Quem Somos</Link>
              <Link to="/contato" className="block py-2.5 px-3 rounded-xl text-white/90 font-medium hover:bg-white/10">Contato</Link>
            </>
          )}

          {!token ? (
            <div className="pt-4 px-3">
              <Link
                to="/login"
                className="block w-full bg-white text-slate-900 text-center font-bold py-3 rounded-xl shadow"
              >
                Login / Entrar
              </Link>
            </div>
          ) : (
            <div className="pt-4 border-t border-white/10 mt-3 space-y-1">
              <div className="px-3 py-1.5 text-xs font-bold text-white/40 uppercase tracking-wider">
                Logado como: {user?.name || user?.email}
              </div>

              {isAdmin ? (
                <>
                  <Link to="/admin" className="block py-2.5 px-3 rounded-xl text-white/80 hover:bg-white/10 text-sm">Dashboard</Link>
                  <Link to="/admin/vagas" className="block py-2.5 px-3 rounded-xl text-white/80 hover:bg-white/10 text-sm">Gerenciar Vagas</Link>
                  <Link to="/admin/candidaturas" className="block py-2.5 px-3 rounded-xl text-white/80 hover:bg-white/10 text-sm">Candidaturas</Link>
                  <Link to="/admin/configuracoes" className="block py-2.5 px-3 rounded-xl text-white/80 hover:bg-white/10 text-sm">Configurações</Link>
                </>
              ) : isCandidato ? (
                <>
                  <Link to="/candidato" className="block py-2.5 px-3 rounded-xl text-white/80 hover:bg-white/10 text-sm">Meus Dados</Link>
                  <Link to="/candidaturas" className="block py-2.5 px-3 rounded-xl text-white/80 hover:bg-white/10 text-sm">Minhas Candidaturas</Link>
                  <Link to="/meus-anuncios" className="block py-2.5 px-3 rounded-xl text-white/80 hover:bg-white/10 text-sm">Meus anúncios</Link>
                </>
              ) : null}

              <button
                onClick={handleLogout}
                className="block w-full text-left py-2.5 px-3 rounded-xl text-red-400 font-semibold text-sm hover:bg-red-500/10 mt-2"
              >
                Sair da conta
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}