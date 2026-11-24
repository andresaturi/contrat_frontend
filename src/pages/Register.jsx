import React, { useState } from "react";
import { Toaster, toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa"; 
import { motion } from "framer-motion";
import api from "../services/api";

export default function CreateUser() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async () => {
  try {
    setLoading(true);
    await api.post("/users", { name, email, password });

    toast.success("Usuário cadastrado");
    navigate("/login");

  } catch (error) {
    if (error.response?.status === 422) {
      const errors = error.response.data.errors;
      const primeiraMensagem = Object.values(errors)[0][0];

      toast.error(primeiraMensagem);          
    } else {
      toast.error("Erro ao cadastrar usuário");
    }
  }finally {
    setLoading(false);
  }
  };

  const togglePassword = () => {
    setShowPassword(prev => !prev);
  };

  return (
    <motion.div className="flex justify-center items-center min-h-[60vh]">
      <div className="p-6 border rounded-xl shadow w-full max-w-sm bg-white">
        <h1 className="text-xl font-bold mb-4">Cadastrar Usuário</h1>

        <input
          type="text"
          placeholder="Nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border p-2 mb-2 rounded"
        />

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
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border p-2 pr-10 rounded"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
        
        <p className="py-2">Já tem uma conta? <a href="/login">acesse aqui</a></p>
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-empresa text-white py-2 rounded disabled:bg-gray-400 flex justify-center items-center gap-2"
        >
          {loading && (
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          )}

          {loading ? "Cadastrando..." : "Cadastrar"}
        </button>
      </div>
    </motion.div>
  );
}
