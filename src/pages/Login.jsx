import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Toaster, toast } from "sonner";
import { motion } from "framer-motion";
import axios from "axios";
import api from "../services/api";

const ROLE_ROUTES = {
  admin: "/admin",
  candidato: "/candidaturas",
  superadmin: "/superadmin/parceiros",
};

export default function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [loadingLogin, setLoadingLogin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const togglePassword = () => setShowPassword((prev) => !prev);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (loadingLogin) return;

    try {
      setLoadingLogin(true);

      const response = await api.post("/login", {
        email: email.trim(),
        password: pass,
      });

      const { token, user } = response.data || {};

      if (token) {
        localStorage.setItem("token", token);
        axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      }

      if (user) {
        localStorage.setItem("user", JSON.stringify(user));
      }

      toast.success("Login realizado com sucesso!");
      navigate(ROLE_ROUTES[user?.tipo] ?? "/", { replace: true });
    } catch (error) {
      const status = error?.response?.status;
      if (status === 401 || status === 422) {
        toast.error("Usuário ou senha inválidos.");
      } else {
        toast.error("Não foi possível conectar ao servidor. Tente novamente.");
      }
    } finally {
      setLoadingLogin(false);
    }
  };

  return (
    <>
      <Toaster richColors position="top-right" />

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="flex min-h-[70vh] items-center justify-center px-4 py-8"
      >
        <div className="w-full max-w-sm rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-sm">
          <div className="mb-6 text-center">
            <h1 className="text-xl font-semibold tracking-tight text-slate-900">
              Acessar conta
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Informe seu e-mail e senha para continuar
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-xs font-medium text-slate-700"
              >
                E-mail
              </label>
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                placeholder="voce@exemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-xs font-medium text-slate-700"
              >
                Senha
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={pass}
                  onChange={(e) => setPass(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-3.5 pr-11 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                />

                <button
                  type="button"
                  onClick={togglePassword}
                  aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                  aria-pressed={showPassword}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                >
                  {showPassword ? <FaEyeSlash className="h-4 w-4" /> : <FaEye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-0.5 text-xs">
              <span className="text-slate-500">Não tem conta?</span>
              <Link
                to="/register"
                className="font-medium text-slate-800 underline-offset-4 hover:underline"
              >
                Registre-se
              </Link>
            </div>

            <button
              type="submit"
              disabled={loadingLogin}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-empresa px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-slate-900/20 disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              {loadingLogin && (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              )}
              {loadingLogin ? "Acessando..." : "Entrar"}
            </button>
          </form>
        </div>
      </motion.div>
    </>
  );
}