import React, { useEffect, useMemo, useState } from "react";
import { Toaster } from "sonner";
import { Routes, Route } from "react-router-dom";
import { useEmpresa } from "./context/EmpresaContext";
import SuperAdminRoute from "./routes/SuperAdminRoute";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Sobre from "./pages/Sobre";
import Vagas from "./pages/Vagas";
import Contato from "./pages/Contato";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreateVaga from "./pages/admin/CreateVaga";
import CandidatoForm from "./pages/CandidatoForm";
import MinhasCandidaturas from "./pages/MinhasCandidaturas";
import AdminRoute from "./routes/AdminRoute";
import AdminCandidaturas from "./pages/admin/AdminCandidaturas";
import VagaDetalhe from "./pages/VagaDetalhe";
import AdminVagaCandidaturas from "./pages/admin/AdminVagaCandidaturas";
import Parceiros from "./pages/superadmin/Parceiros";
import ConfiguracoesEmpresa from "./pages/admin/AdminConfiguracoes";
import api from "./services/api.jsx";
import Dashboard from "./pages/admin/Dashboard.jsx";
import ParceiroRegister from "./pages/ParceiroRegister.jsx";
import CandidatoRoute from "./routes/CandidatoRoute";
import MeusServicos from "./pages/servicos/MeusServicos";
import ServicosPublicos from "./pages/servicos/ServicosPublicos";
import PlanosServico from "./pages/servicos/PlanosServico";
import PagamentoSucesso from "./pages/servicos/PagamentoSucesso";
import PlanosAnuncio from "./pages/vagasPublic/PlanosAnuncio";
import MeusAnuncios from "./pages/vagasPublic/MeusAnuncios";
import PagamentoErro from "./pages/servicos/PagamentoErro";
import PagamentoSucessoVaga from "./pages/vagasPublic/PagamentoSucesso";
import PagamentoErroVaga from "./pages/vagasPublic/PagamentoErro";
import ServicoDetalhes from "./pages/servicos/ServicoDetalhes";
import VagaFormPage from "./pages/vagas/VagaFormPage";


export const VagasContext = React.createContext();

export default function App() {
  
  const [vagas, setVagas] = useState([]);
  const { setEmpresa } = useEmpresa();

  useEffect(() => {
    api.get("/empresa")
      .then(({ data }) => {
        setEmpresa(data);

        document.documentElement.style.setProperty(
          "--cor-primaria",
          data.cor_primaria
        );

        document.documentElement.style.setProperty(
          "--cor-secundaria",
          data.cor_secundaria
        );

        localStorage.setItem(
          "empresa",
          JSON.stringify(data)
        );
      })
      .catch(console.error);

  }, []);

  const ctx = useMemo(() => ({ vagas, setVagas }), [vagas]);
  
  return (
    <VagasContext.Provider value={ctx}>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow container mx-auto px-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sobre" element={<Sobre />} />
            <Route path="/vagas" element={<Vagas />} />
            <Route path="/contato" element={<Contato />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />            
            <Route path="/candidato" element={<CandidatoForm />} />
            <Route path="/candidaturas" element={<MinhasCandidaturas />} />           
            <Route path="/vagas/:id" element={<VagaDetalhe />} />  
            <Route path="/parceiro/register" element={<ParceiroRegister />} />  

            <Route
              path="/admin/vagas/:uuid/candidaturas"
              element={
                <AdminRoute>
                    <AdminVagaCandidaturas />
                </AdminRoute>}
            />
            <Route
              path="/admin"
              element={
                <AdminRoute>
                  <Dashboard />                  
                </AdminRoute>
              }
            />
            <Route
              path="/admin/configuracoes"
              element={
                <AdminRoute>
                  <ConfiguracoesEmpresa />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/candidaturas"
              element={
                <AdminRoute>
                  <AdminCandidaturas />
                </AdminRoute>
              }
            />

            <Route
              path="/admin/vagas"
              element={
                <AdminRoute>
                  <CreateVaga />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/vagas/criar"
              element={
                <AdminRoute>
                  <VagaFormPage modo="admin" />
                </AdminRoute>
              }
            />

            <Route
              path="/admin/vagas/:uuid/editar"
              element={
                <AdminRoute>
                  <VagaFormPage modo="admin" />
                </AdminRoute>
              }
            />
          <Route
            path="/superadmin/parceiros"
            element={
              <SuperAdminRoute>
                <Parceiros />
              </SuperAdminRoute>
            }
          />
          <Route
                path="/servicos"
                element={<ServicosPublicos />}
            />

            <Route
                path="/meus-servicos"
                element={
                    <CandidatoRoute>
                        <MeusServicos />
                    </CandidatoRoute>
                }
            />

            <Route
                path="/servicos/:uuid/planos"
                element={<PlanosServico />}
            />

            {/* Retorno de pagamentos de serviços */}
              <Route
                path="/pagamento/servicos/sucesso"
                element={<PagamentoSucesso />}
              />
              <Route
                path="/pagamento/servicos/erro"
                element={<PagamentoErro />}
              />
              
              <Route
                path="/pagamento/vagas/sucesso"
                element={<PagamentoSucessoVaga />}
              />
              <Route
                path="/pagamento/vagas/erro"
                element={<PagamentoErroVaga />}
              />
              
            <Route
              path="/anunciar-vaga"
              element={
                <CandidatoRoute>
                  <VagaFormPage modo="visitante" />
                </CandidatoRoute>
              }
            />
            <Route
              path="/anunciar-vaga/:uuid/planos"
              element={
                  <CandidatoRoute>
                      <PlanosAnuncio />
                  </CandidatoRoute>
              }
            /> 

            <Route
              path="/meus-anuncios"
              element={
                  <CandidatoRoute>
                      <MeusAnuncios />
                  </CandidatoRoute>
              }
            />  
            <Route
                path="/servicos/:uuid"
                element={<ServicoDetalhes />}
            />  
          
          </Routes>
        </main>
        <Footer />
      </div>
      <Toaster richColors position="top-right" />
    </VagasContext.Provider>
  );
}
