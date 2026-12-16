import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa"; 
import { Toaster, toast } from "sonner";
import { motion } from "framer-motion";
import axios from "axios";
import api from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const navigate = useNavigate();
  const [loadingLogin, setLoadingLogin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    try {
      if (loadingLogin) return;
      setLoadingLogin(true);
      const response = await api.post("/login", {
        email,
        password: pass,
      });

      const { token, user } = response.data;

      // ✅ salvar corretamente
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      // opcional (se ainda usa axios direto)
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      if (user.tipo === "admin") {
          navigate("/admin");
      } else if (user.tipo === "candidato") {
          navigate("/candidaturas");
      } else if (user.tipo === "superadmin") {
          navigate("/superadmin/parceiros");
      } else {
          navigate("/");
      }
    } catch (error) {
        toast.error("Usuário ou senha inválidos");
    }finally {
      setLoadingLogin(false);
    }
  };

  const togglePassword = () => {
    setShowPassword(prev => !prev);
  };
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex justify-center items-center min-h-[60vh]"
    >
      <div className="p-6 border rounded-xl shadow w-full max-w-sm bg-white">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-2 mb-2 rounded"
        />

        <div className="relative mb-4">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Senha"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            className="w-full border p-2 pr-12 rounded"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>

        <p className="py-2">
          Não tem conta? <a href="/register" className="text-blue-600">Registre-se</a>
        </p>
       
        <button
          onClick={handleLogin}
          disabled={loadingLogin}
          className="w-full bg-empresa text-white py-2 rounded disabled:bg-gray-400 flex items-center justify-center gap-2"
        >
          {loadingLogin && (
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          )}

          {loadingLogin ? "Acessando..." : "Entrar"}
        </button>        

      </div>
    </motion.div>
  );
}
