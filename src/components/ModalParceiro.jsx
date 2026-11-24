import { useState } from "react";
import api from "../services/api";
import { Toaster, toast } from "sonner";
import { maskCpfCnpj, maskPhone } from "../utils/masks";
import { X, User, Lock, Mail, Building2, Globe, Phone, FileText } from "lucide-react";

export default function ModalParceiro({ onClose }) {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    razao_social: "",
    nome_fantasia: "",
    tipo_documento: "cnpj",
    documento: "",
    telefone: "",
    dominio: "",
  });

  const save = async () => {
    if (!form.name || !form.email || !form.password || !form.razao_social) {
      toast.error("Por favor, preencha os campos obrigatórios.");
      return;
    }

    try {
      setLoading(true);
      await api.post("/register/parceiro", form);
      toast.success("Parceiro cadastrado com sucesso!");
      onClose();
      window.location.href = "/login";
    } catch {
      toast.error("Erro ao cadastrar parceiro");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 text-left">
      <div className="bg-white rounded-2xl border border-slate-100 shadow-2xl w-full max-w-2xl relative overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* BOTÃO FECHAR */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition"
        >
          <X className="w-4 h-4" />
        </button>

        {/* CABEÇALHO */}
        <div className="p-6 border-b border-slate-50">
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Building2 className="w-5 h-5 text-slate-500" />
            Novo Parceiro
          </h2>
          <p className="text-xs font-medium text-slate-400 mt-0.5">
            Cadastre uma nova empresa parceira e configure as credenciais de acesso do administrador.
          </p>
        </div>

        {/* CORPO DO FORMULÁRIO COM SCROLL SE NECESSÁRIO */}
        <div className="p-6 overflow-y-auto space-y-6 progress-bar">
          
          {/* SEÇÃO: DADOS DE ACESSO */}
          <div className="space-y-4">
            <div className="flex items-center gap-1.5 pb-1 border-b border-slate-50">
              <User className="w-4 h-4 text-slate-400" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Dados de Acesso (Administrador)</h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500">Nome do Usuário</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    placeholder="Ex: João Silva"
                    className="w-full border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-sm font-medium text-slate-800 bg-slate-50/30 focus:bg-white focus:border-slate-300 focus:ring-0 transition"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500">E-mail de Login</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    placeholder="admin@empresa.com"
                    className="w-full border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-sm font-medium text-slate-800 bg-slate-50/30 focus:bg-white focus:border-slate-300 focus:ring-0 transition"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-semibold text-slate-500">Senha</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-sm font-medium text-slate-800 bg-slate-50/30 focus:bg-white focus:border-slate-300 focus:ring-0 transition"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* SEÇÃO: DADOS CORPORATIVOS */}
          <div className="space-y-4">
            <div className="flex items-center gap-1.5 pb-1 border-b border-slate-50">
              <Building2 className="w-4 h-4 text-slate-400" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Informações da Empresa</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500">Razão Social</label>
                <input
                  placeholder="Empresa LTDA"
                  className="w-full border border-slate-200 rounded-xl px-4 py-2 text-sm font-medium text-slate-800 bg-slate-50/30 focus:bg-white focus:border-slate-300 focus:ring-0 transition"
                  value={form.razao_social}
                  onChange={(e) => setForm({ ...form, razao_social: e.target.value })}
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500">Nome Fantasia</label>
                <input
                  placeholder="Nome Comercial"
                  className="w-full border border-slate-200 rounded-xl px-4 py-2 text-sm font-medium text-slate-800 bg-slate-50/30 focus:bg-white focus:border-slate-300 focus:ring-0 transition"
                  value={form.nome_fantasia}
                  onChange={(e) => setForm({ ...form, nome_fantasia: e.target.value })}
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500">CPF ou CNPJ</label>
                <div className="relative">
                  <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    placeholder="00.000.000/0000-00"
                    className="w-full border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-sm font-medium text-slate-800 bg-slate-50/30 focus:bg-white focus:border-slate-300 focus:ring-0 transition"
                    value={form.documento}
                    onChange={(e) => setForm({ ...form, documento: maskCpfCnpj(e.target.value) })}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500">Telefone Contato</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    placeholder="(00) 00000-0000"
                    className="w-full border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-sm font-medium text-slate-800 bg-slate-50/30 focus:bg-white focus:border-slate-300 focus:ring-0 transition"
                    value={form.telefone}
                    onChange={(e) => setForm({ ...form, telefone: maskPhone(e.target.value) })}
                  />
                </div>
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-semibold text-slate-500">Domínio Personalizado</label>
                <div className="relative">
                  <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    placeholder="parceiro.suaplataforma.com.br"
                    className="w-full border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-sm font-mono text-slate-700 bg-slate-50/30 focus:bg-white focus:border-slate-300 focus:ring-0 transition"
                    value={form.dominio}
                    onChange={(e) => setForm({ ...form, dominio: e.target.value })}
                  />
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* RODAPÉ DE AÇÕES */}
        <div className="p-4 bg-slate-50/50 border-t border-slate-100 flex justify-end gap-3">
          <button
            onClick={onClose}
            disabled={loading}
            className="px-4 py-2.5 text-xs font-bold border border-slate-200 rounded-xl text-slate-600 bg-white hover:bg-slate-50 transition active:scale-[0.98] disabled:opacity-50"
          >
            Cancelar
          </button>

          <button
            onClick={save}
            disabled={loading}
            className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-6 py-2.5 rounded-xl transition disabled:opacity-50 active:scale-[0.98] shadow-md shadow-blue-600/10 min-w-[100px]"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              "Cadastrar"
            )}
          </button>
        </div>

      </div>
    </div>
  );
}