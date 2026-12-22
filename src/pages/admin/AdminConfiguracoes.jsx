import { useEffect, useState } from "react";
import ReactQuill from "react-quill";
import { 
  Building2, 
  FileText, 
  Phone, 
  MapPin, 
  Image as ImageIcon, 
  Upload, 
  Save, 
  Globe,
  Palette,
  Info
} from "lucide-react";

import api from "../../services/api";
import { Toaster, toast } from "sonner";
import Loading from "../../components/Loading";
import { buscarCep } from "../../services/cepService";
import { maskCEP, maskPhone, maskCpfCnpj } from "../../utils/masks";

export default function ConfiguracoesEmpresa() {
  const [loading, setLoading] = useState(true);
  const [loadingBtn, setLoadingBtn] = useState(false);
  
  const [razaoSocial, setRazaoSocial] = useState("");
  const [nomeFantasia, setNomeFantasia] = useState("");
  const [telefone, setTelefone] = useState("");
  const [dominio, setDominio] = useState("");
  const [cep, setCep] = useState("");
  const [logradouro, setLogradouro] = useState("");
  const [numero, setNumero] = useState("");
  const [bairro, setBairro] = useState("");
  const [cidade, setCidade] = useState("");
  const [cidade_id, setCidadeId] = useState("");
  const [estado, setEstado] = useState("");
  const [complemento, setComplemento] = useState("");
  const [candidaturaWhats, setCandidaturaWhats] = useState("");
  const [sobre, setSobre] = useState("");
  const [documento, setDocumento] = useState("");

  const [accessToken, setAccessToken] = useState("");
  const [publicKey, setPublicKey] = useState("");
  const [webhookSecret, setWebhookSecret] = useState("");

  const [integracaoConfigurada, setIntegracaoConfigurada] = useState(false);
  const [webhookSecretConfigurado, setWebhookSecretConfigurado] = useState(false);

  const [integracaoAtiva, setIntegracaoAtiva] = useState(true);
  const [mostrarToken, setMostrarToken] = useState(false);
  const [mostrarWebhookSecret, setMostrarWebhookSecret] = useState(false);
  const [salvandoIntegracao, setSalvandoIntegracao] = useState(false);
  
  const [openAIToken, setOpenAIToken] = useState("");
  const [openAIConfigurada, setOpenAIConfigurada] = useState(false);
  const [openAIAtiva, setOpenAIAtiva] = useState(true);
  const [openAIPrompt, setOpenAIPrompt] = useState("");
  const [mostrarOpenAIToken, setMostrarOpenAIToken] = useState(false);
  const [salvandoOpenAI, setSalvandoOpenAI] = useState(false);

  const [corPrimaria, setCorPrimaria] = useState("#2563eb");
  const [corSecundaria, setCorSecundaria] = useState("#1e40af");

  const [logo, setLogo] = useState(null);
  const [capa, setCapa] = useState(null);

  const loadEmpresa = async () => {
    try {
      const { data } = await api.get("/admin/empresa");

      setRazaoSocial(data.razao_social || "");
      setNomeFantasia(data.nome_fantasia || "");
      setTelefone(maskPhone(data.telefone) || "");
      setDominio(data.dominio || "");
      setLogradouro(data.logradouro || "");
      setCep(maskCEP(data.cep) || "");
      setNumero(data.numero || "");
      setComplemento(data.complemento || "");
      setBairro(data.bairro || "");
      setCidadeId(data.cidade_id || "");
      setCidade(data.cidade.nome || "");
      setEstado(data.cidade.estado.uf || "");
      setCandidaturaWhats(data.candidatura_whats ? 1 : 0);  
      setSobre(data.sobre || "");    
      setDocumento(maskCpfCnpj(data.documento) || "");  
        

      setCorPrimaria(data.cor_primaria || "#2563eb");
      setCorSecundaria(data.cor_secundaria || "#1e40af");

      const { data: integracao } = await api.get(
          "/admin/empresa/integracao-mercadopago"
      );      

      setIntegracaoConfigurada(integracao.configurado);
      setWebhookSecretConfigurado(
          integracao.webhook_secret_configurado || false
      );
      setPublicKey(integracao.public_key || "");
      setIntegracaoAtiva(integracao.ativo);

      const { data: openAI } = await api.get(
          "/admin/empresa/integracao-openai"
      );

      setOpenAIConfigurada(openAI.configurado);
      setOpenAIAtiva(openAI.ativo);
      setOpenAIPrompt(openAI.prompt || "");

    } catch (error) {
      toast.error("Complete os dados da empresa para acessar as configurações");
    }finally{
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmpresa();
  }, []);

  const salvar = async () => {
    try {
      if (logo && logo.size > 8 * 1024 * 1024 || capa && capa.size > 8 * 1024 * 1024) {
        toast.error("As imagens devem ter no máximo 8 MB.");
        return;
      }
      setLoadingBtn(true);

      const formData = new FormData();

      formData.append("razao_social", razaoSocial);
      formData.append("nome_fantasia", nomeFantasia);
      formData.append("telefone", telefone);
      formData.append("dominio", dominio);
      formData.append("cep", cep);
      formData.append("logradouro", logradouro);
      formData.append("numero", numero);
      formData.append("bairro", bairro);
      formData.append("cidade_id", cidade_id);
      formData.append("estado", estado);
      formData.append("complemento", complemento);
      formData.append("documento", documento);
      formData.append(
        "candidatura_whats",
        candidaturaWhats ? 1 : 0
      );

      formData.append("cor_primaria", corPrimaria);
      formData.append("cor_secundaria", corSecundaria);

      if (logo) {
        formData.append("logo", logo);
      }

      if (capa) {
        formData.append("capa", capa);
      }
      formData.append("sobre", sobre);
    
      await api.post("/admin/empresa?_method=PUT", formData);

      toast.success("Configurações salvas");
    } catch (error) {
       if (error.response?.status === 413) {
        toast.error(
          error.response.data.message
        )
      }
      else if (error.response?.status === 422) {        
        toast.error(
          error.response.data.message
        );       
       
      }else{
        console.log(error.response?.status=== 422)
        toast.error("Erro ao salvar configurações");
      }

    } finally {
      setLoadingBtn(false);
    }
  }; 
  
  const salvarIntegracao = async () => {
    if (!integracaoConfigurada && !accessToken.trim()) {
        toast.error("Informe o Access Token do Mercado Pago.");
        return;
    }

    try {
        setSalvandoIntegracao(true);

        const dados = {
            public_key: publicKey,
            ativo: integracaoAtiva,
        };

        // Envia o Access Token somente quando informado.
        if (accessToken.trim()) {
            dados.access_token = accessToken.trim();
        }

        // Envia o Webhook Secret somente quando informado.
        if (webhookSecret.trim()) {
            dados.webhook_secret = webhookSecret.trim();
        }

        await api.put(
            "/admin/empresa/integracao-mercadopago",
            dados
        );

        setAccessToken("");
        setWebhookSecret("");

        if (accessToken.trim()) {
            setIntegracaoConfigurada(true);
        }

        if (webhookSecret.trim()) {
            setWebhookSecretConfigurado(true);
        }

        toast.success("Integração Mercado Pago salva com sucesso.");

    } catch (error) {
        if (error.response?.status === 422) {
            const erros = error.response.data.errors;

            if (erros) {
                Object.values(erros).flat().forEach(mensagem => {
                    toast.error(mensagem);
                });
            } else {
                toast.error(error.response.data.message);
            }
        } else {
            toast.error(
                error.response?.data?.message ||
                "Erro ao salvar integração Mercado Pago."
            );
        }
    } finally {
        setSalvandoIntegracao(false);
    }
  };

  const salvarIntegracaoOpenAI = async () => {
      if (!openAIConfigurada && !openAIToken.trim()) {
          toast.error("Informe sua API Key da OpenAI.");
          return;
      }

      try {
          setSalvandoOpenAI(true);

          const dados = {
              prompt: openAIPrompt,
              ativo: openAIAtiva,
          };

          // Só envia uma nova chave quando o usuário informar uma.
          if (openAIToken.trim()) {
              dados.access_token = openAIToken.trim();
          }

          await api.put(
              "/admin/empresa/integracao-openai",
              dados
          );

          setOpenAIToken("");
          setOpenAIConfigurada(true);

          toast.success("Integração OpenAI salva com sucesso.");
      } catch (error) {
          toast.error(
              error.response?.data?.message ||
              "Erro ao salvar integração OpenAI."
          );
      } finally {
          setSalvandoOpenAI(false);
      }
  };

  const handleCepChange = async (e) => {

    const valor = e.target.value;

    setCep(valor);

    const cepLimpo = valor.replace(/\D/g, "");

    if (cepLimpo.length !== 8) {
      return;
    }

    try {
      setLoading(true);
      const endereco = await buscarCep(cepLimpo);     
      setLogradouro(endereco.logradouro);
      setBairro(endereco.bairro);
      setCidade(endereco.cidade);
      setEstado(endereco.estado);
      setCidadeId(endereco.cidade_id);

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Erro ao buscar CEP"
      );

    }finally{
      setLoading(false);
    }
  };

  if (loading) {
    return <Loading/>
  }
  

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 text-left">
      {/* CABEÇALHO DA TELA */}
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
          <Building2 className="w-6 h-6 text-slate-700" />
          Configurações da Empresa
        </h1>
        <p className="text-sm font-medium text-slate-500 mt-0.5">
          Gerencie os dados institucionais, localização e a identidade visual da sua plataforma de vagas.
        </p>
      </div>

      <div className="space-y-6">
        
        {/* SEÇÃO 1: DADOS PRINCIPAIS */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-5">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-50">
            <FileText className="w-4 h-4 text-slate-400" />
            <h2 className="font-bold text-base text-slate-800">Dados Principais</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Razão Social</label>
              <div className="relative">
                <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  value={razaoSocial}
                  onChange={(e) => setRazaoSocial(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm font-medium text-slate-800 placeholder-slate-400 bg-slate-50/30 focus:bg-white focus:border-slate-300 focus:ring-0 transition"
                  placeholder="Razão Social da Empresa"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Nome Fantasia</label>
              <div className="relative">
                <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  value={nomeFantasia}
                  onChange={(e) => setNomeFantasia(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm font-medium text-slate-800 placeholder-slate-400 bg-slate-50/30 focus:bg-white focus:border-slate-300 focus:ring-0 transition"
                  placeholder="Nome comercial"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Documento (CNPJ ou CPF)</label>
              <div className="relative">
                <FileText className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  value={documento}
                  onChange={(e) => setDocumento(maskCpfCnpj(e.target.value))}
                  className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm font-medium text-slate-800 placeholder-slate-400 bg-slate-50/30 focus:bg-white focus:border-slate-300 focus:ring-0 transition"
                  placeholder="00.000.000/0000-00"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Telefone corporativo</label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  value={telefone}
                  onChange={(e) => setTelefone(maskPhone(e.target.value))}
                  className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm font-medium text-slate-800 placeholder-slate-400 bg-slate-50/30 focus:bg-white focus:border-slate-300 focus:ring-0 transition"
                  placeholder="(00) 00000-0000"
                />
              </div>
            </div>

            {/* CONFIGURAÇÃO WHATSAPP INTEGRADA NO GRID */}
            <div className="md:col-span-2 bg-slate-50/60 rounded-xl border border-slate-100 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-0.5">
                <label className="text-sm font-bold text-slate-800">
                  Permitir candidatura via WhatsApp
                </label>
                <p className="text-xs font-medium text-slate-400">
                  {candidaturaWhats
                    ? "Ativo: Os candidatos poderão optar por enviar currículos diretamente para o WhatsApp."
                    : "Inativo: As candidaturas ocorrerão exclusivamente através do formulário do site."}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setCandidaturaWhats(!candidaturaWhats)}
                className={`relative inline-flex h-6 w-11 flex-shrink-0 items-center rounded-full transition-colors focus:outline-none ${
                  candidaturaWhats ? "bg-emerald-500" : "bg-slate-200"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    candidaturaWhats ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* SEÇÃO 2: ENDEREÇO */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-5">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-50">
            <MapPin className="w-4 h-4 text-slate-400" />
            <h2 className="font-bold text-base text-slate-800">Endereço da Sede</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="space-y-1.5 sm:col-span-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">CEP</label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  value={maskCEP(cep)}
                  onChange={handleCepChange}
                  className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm font-medium text-slate-800 placeholder-slate-400 bg-slate-50/30 focus:bg-white focus:border-slate-300 focus:ring-0 transition"
                  placeholder="00000-000"
                />
              </div>
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Logradouro</label>
              <input
                value={logradouro}
                onChange={(e) => setLogradouro(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-800 placeholder-slate-400 bg-slate-50/30 focus:bg-white focus:border-slate-300 focus:ring-0 transition"
                placeholder="Rua, Avenida, etc."
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Número</label>
              <input
                value={numero}
                onChange={(e) => setNumero(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-800 placeholder-slate-400 bg-slate-50/30 focus:bg-white focus:border-slate-300 focus:ring-0 transition"
                placeholder="123"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Complemento</label>
              <input
                value={complemento}
                onChange={(e) => setComplemento(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-800 placeholder-slate-400 bg-slate-50/30 focus:bg-white focus:border-slate-300 focus:ring-0 transition"
                placeholder="Sala, Bloco, etc."
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Bairro</label>
              <input
                value={bairro}
                onChange={(e) => setBairro(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-800 placeholder-slate-400 bg-slate-50/30 focus:bg-white focus:border-slate-300 focus:ring-0 transition"
                placeholder="Centro"
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Cidade</label>
              <input
                value={cidade}
                readOnly
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-500 bg-slate-50 cursor-not-allowed select-none"
              />
            </div>

            <div className="space-y-1.5 sm:col-span-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Estado (UF)</label>
              <input
                value={estado}
                readOnly
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-500 bg-slate-50 cursor-not-allowed select-none"
              />
            </div>
          </div>
        </div>

        {/* SEÇÃO: INTEGRAÇÕES */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-5">
            <div className="flex items-center justify-between pb-2 border-b border-slate-50">
                <div>
                    <h2 className="font-bold text-base text-slate-800">
                        Integrações
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">
                        Configure os serviços externos utilizados pela plataforma.
                    </p>
                </div>

                <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                    integracaoConfigurada
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-700"
                }`}>
                    {integracaoConfigurada ? "Configurado" : "Não configurado"}
                </span>
            </div>

            <div className="space-y-4">
                <div>
                    <h3 className="font-bold text-sm text-slate-800">
                        Mercado Pago
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                        Configure suas credenciais para receber pagamentos dos anúncios de vagas diretamente na sua conta.
                    </p>
                </div>

                <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase">
                        Public Key
                    </label>

                    <input
                        type="text"
                        value={publicKey}
                        onChange={(e) => setPublicKey(e.target.value)}
                        placeholder="APP_USR-..."
                        className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm bg-slate-50/30 focus:bg-white focus:border-slate-300"
                    />
                </div>

                <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase">
                        Access Token
                    </label>

                    <div className="flex gap-2">
                        <input
                            type={mostrarToken ? "text" : "password"}
                            value={accessToken}
                            onChange={(e) => setAccessToken(e.target.value)}
                            placeholder={
                                integracaoConfigurada
                                    ? "Informe um novo token para substituir o atual"
                                    : "APP_USR-..."
                            }
                            autoComplete="new-password"
                            className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm bg-slate-50/30 focus:bg-white focus:border-slate-300"
                        />

                        <button
                            type="button"
                            onClick={() => setMostrarToken(!mostrarToken)}
                            className="px-4 rounded-xl border border-slate-200 text-sm font-medium text-slate-600"
                        >
                            {mostrarToken ? "Ocultar" : "Mostrar"}
                        </button>
                    </div>

                    <p className="text-xs text-slate-400">
                        Por segurança, o token salvo nunca será exibido novamente.
                    </p>
                </div>                

                <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                        <label className="text-xs font-bold text-slate-500 uppercase">
                            Webhook Secret
                        </label>

                        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                            webhookSecretConfigurado
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-amber-50 text-amber-700"
                        }`}>
                            {webhookSecretConfigurado ? "Configurado" : "Não configurado"}
                        </span>
                    </div>

                    <div className="flex gap-2">
                        <input
                            type={mostrarWebhookSecret ? "text" : "password"}
                            value={webhookSecret}
                            onChange={(e) => setWebhookSecret(e.target.value)}
                            placeholder={
                                webhookSecretConfigurado
                                    ? "Informe um novo segredo para substituir o atual"
                                    : "Informe o Webhook Secret"
                            }
                            autoComplete="new-password"
                            className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm bg-slate-50/30 focus:bg-white focus:border-slate-300"
                        />

                        <button
                            type="button"
                            onClick={() => setMostrarWebhookSecret(!mostrarWebhookSecret)}
                            className="px-4 rounded-xl border border-slate-200 text-sm font-medium text-slate-600"
                        >
                            {mostrarWebhookSecret ? "Ocultar" : "Mostrar"}
                        </button>
                    </div>

                    <p className="text-xs text-slate-400">
                        Utilizado para validar a autenticidade das notificações do Mercado Pago.
                        O segredo é armazenado criptografado e nunca será exibido novamente.
                    </p>
                </div>

                <label className="flex items-center justify-between gap-4 p-4 bg-slate-50 rounded-xl">
                    <div>
                        <span className="text-sm font-bold text-slate-800">
                            Integração ativa
                        </span>
                        <p className="text-xs text-slate-500">
                            Permitir a utilização do Mercado Pago nos pagamentos.
                        </p>
                    </div>

                    <input
                        type="checkbox"
                        checked={integracaoAtiva}
                        onChange={(e) => setIntegracaoAtiva(e.target.checked)}
                        className="w-5 h-5 accent-emerald-600"
                    />
                </label>

                <div className="flex justify-end">
                    <button
                        type="button"
                        onClick={salvarIntegracao}
                        disabled={salvandoIntegracao}
                        className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold disabled:opacity-50"
                    >
                        {salvandoIntegracao
                            ? "Salvando..."
                            : "Salvar integração"}
                    </button>
                </div>
            </div>
        </div>

        {/* INTEGRAÇÃO OPENAI */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-5">

            <div className="flex items-center justify-between gap-3">
                <div>
                    <h3 className="font-bold text-sm text-slate-800">
                        OpenAI — Inteligência Artificial
                    </h3>

                    <p className="text-xs text-slate-500 mt-1">
                        Configure a inteligência artificial utilizada
                        nas análises de compatibilidade dos candidatos.
                    </p>
                </div>

                <span className={`text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap ${
                    openAIConfigurada
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-700"
                }`}>
                    {openAIConfigurada ? "Configurada" : "Não configurada"}
                </span>
            </div>

            {/* API KEY */}
            <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase">
                    API Key
                </label>

                <div className="flex gap-2">
                    <input
                        type={mostrarOpenAIToken ? "text" : "password"}
                        value={openAIToken}
                        onChange={(e) => setOpenAIToken(e.target.value)}
                        placeholder={
                            openAIConfigurada
                                ? "Informe uma nova chave para substituir a atual"
                                : "sk-proj-..."
                        }
                        autoComplete="new-password"
                        className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm bg-slate-50/30 focus:bg-white focus:border-slate-300"
                    />

                    <button
                        type="button"
                        onClick={() => setMostrarOpenAIToken(!mostrarOpenAIToken)}
                        className="px-4 rounded-xl border border-slate-200 text-sm font-medium text-slate-600"
                    >
                        {mostrarOpenAIToken ? "Ocultar" : "Mostrar"}
                    </button>
                </div>

                <p className="text-xs text-slate-400">
                    A chave é armazenada de forma criptografada e nunca
                    será exibida novamente.
                </p>
            </div>

            {/* PROMPT PERSONALIZADO */}
            <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">
                        Instruções de avaliação (Prompt)
                    </label>

                    <button
                        type="button"
                        onClick={() => setOpenAIPrompt("")}
                        className="text-xs font-semibold text-blue-600 hover:text-blue-800"
                    >
                        Restaurar padrão
                    </button>
                </div>

                <textarea
                    value={openAIPrompt}
                    onChange={(e) => setOpenAIPrompt(e.target.value)}
                    rows={9}
                    maxLength={15000}
                    placeholder={`Você é um especialista em recrutamento e seleção.

        Analise a compatibilidade entre a vaga e o currículo.

        Dê mais importância para:
        - Experiência profissional
        - Competências técnicas
        - Formação
        - Certificações

        Seja criterioso, imparcial e justifique sua avaliação.`}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-700 bg-slate-50/30 focus:bg-white focus:border-slate-300 resize-y"
                />

                <div className="flex justify-between gap-2">
                    <p className="text-xs text-slate-400">
                        Deixe vazio para utilizar o prompt padrão do Recruta AI.
                    </p>

                    <span className="text-xs text-slate-400 whitespace-nowrap">
                        {openAIPrompt.length}/15000
                    </span>
                </div>

                <div className="bg-blue-50 border border-blue-100 rounded-xl p-3">
                    <p className="text-xs text-blue-800">
                        Personalize os critérios de avaliação dos candidatos.
                        O formato do parecer e os critérios de segurança
                        continuam sendo controlados pelo Recruta AI.
                    </p>
                </div>
            </div>

            {/* ATIVAR/DESATIVAR */}
            <label className="flex items-center justify-between gap-4 p-4 bg-slate-50 rounded-xl">
                <div>
                    <span className="text-sm font-bold text-slate-800">
                        Integração ativa
                    </span>

                    <p className="text-xs text-slate-500">
                        Permitir que a plataforma utilize a OpenAI
                        nas análises de candidatos.
                    </p>
                </div>

                <input
                    type="checkbox"
                    checked={openAIAtiva}
                    onChange={(e) => setOpenAIAtiva(e.target.checked)}
                    className="w-5 h-5 accent-emerald-600"
                />
            </label>

            {/* SALVAR */}
            <div className="flex justify-end">
                <button
                    type="button"
                    onClick={salvarIntegracaoOpenAI}
                    disabled={salvandoOpenAI}
                    className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold disabled:opacity-50"
                >
                    {salvandoOpenAI
                        ? "Salvando..."
                        : "Salvar integração OpenAI"}
                </button>
            </div>

        </div>


        {/* SEÇÃO 3: IDENTIDADE VISUAL E QUEM SOMOS */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-6">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-50">
            <Palette className="w-4 h-4 text-slate-400" />
            <h2 className="font-bold text-base text-slate-800">Identidade e Conteúdo</h2>
          </div>

          {/* CORES */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Cor Primária</label>
              <div className="flex items-center gap-2 border border-slate-200 rounded-xl p-2 bg-slate-50/30">
                <input
                  type="color"
                  value={corPrimaria}
                  onChange={(e) => setCorPrimaria(e.target.value)}
                  className="w-10 h-10 border-0 rounded-lg cursor-pointer bg-transparent"
                />
                <span className="text-xs font-mono font-bold text-slate-600 uppercase">{corPrimaria}</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Cor Secundária</label>
              <div className="flex items-center gap-2 border border-slate-200 rounded-xl p-2 bg-slate-50/30">
                <input
                  type="color"
                  value={corSecundaria}
                  onChange={(e) => setCorSecundaria(e.target.value)}
                  className="w-10 h-10 border-0 rounded-lg cursor-pointer bg-transparent"
                />
                <span className="text-xs font-mono font-bold text-slate-600 uppercase">{corSecundaria}</span>
              </div>
            </div>
          </div>

          {/* FILE UPLOADS CUSTOMIZADOS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Logo da Empresa (Máx 8MB)</label>
              <label className="border-2 border-dashed border-slate-200 hover:border-slate-300 rounded-xl p-4 flex flex-col items-center justify-center gap-1.5 cursor-pointer bg-slate-50/20 hover:bg-slate-50 transition group min-h-[110px]">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setLogo(e.target.files[0])}
                  className="sr-only"
                />
                <Upload className="w-5 h-5 text-slate-400 group-hover:text-slate-500 transition" />
                <span className="text-xs font-bold text-slate-700 block text-center max-w-[200px] truncate">
                  {logo ? logo.name : "Selecionar Logomarca"}
                </span>
              </label>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Imagem de Capa (Máx 8MB)</label>
              <label className="border-2 border-dashed border-slate-200 hover:border-slate-300 rounded-xl p-4 flex flex-col items-center justify-center gap-1.5 cursor-pointer bg-slate-50/20 hover:bg-slate-50 transition group min-h-[110px]">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setCapa(e.target.files[0])}
                  className="sr-only"
                />
                <ImageIcon className="w-5 h-5 text-slate-400 group-hover:text-slate-500 transition" />
                <span className="text-xs font-bold text-slate-700 block text-center max-w-[200px] truncate">
                  {capa ? capa.name : "Selecionar Capa"}
                </span>
              </label>
            </div>
          </div>

          {/* TEXT EDITOR (QUEM SOMOS) */}
          <div className="space-y-1.5 pt-2">
            <div className="flex items-center gap-1">
              <Info className="w-3.5 h-3.5 text-slate-400" />
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Quem Somos / Descrição Institucional</label>
            </div>
            <div className="rounded-xl border border-slate-200 overflow-hidden shadow-inner bg-white">
              <ReactQuill
                theme="snow"
                value={sobre}
                onChange={setSobre}
                className="border-0"
              />
            </div>
          </div>
        </div>

        {/* BOTÃO DE SALVAR GLOBAL */}
        <div className="flex justify-end pt-2">
          <button
            onClick={salvar}
            disabled={loadingBtn}
            className="inline-flex items-center justify-center gap-2 text-white font-bold px-8 py-3 rounded-xl text-sm transition disabled:opacity-50 active:scale-[0.98] shadow-md bg-slate-900 hover:bg-slate-800 shadow-slate-900/10 min-w-[140px]"
            style={{
              backgroundColor: corPrimaria || undefined,
              boxShadow: corPrimaria ? `0 4px 14px ${corPrimaria}33` : undefined
            }}
          >
            {loadingBtn ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Save className="w-4 h-4" />
                Salvar Alterações
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
}