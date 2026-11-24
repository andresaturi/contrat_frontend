import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import { toast } from "sonner";
import Loading from "../../components/Loading";
import Capitalize from "../../utils/Capitalize";
import { Briefcase, FolderOpen, TrendingUp, Eye, UserCheck, UserX, Users, Calendar } from "lucide-react";

export default function Dashboard() {
  const navigate = useNavigate();
  const [dados, setDados] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchDashboard = async () => {      
    try {      
      const { data } = await api.get("/admin/dashboard");
      setDados(data);

    } catch (error) {
      if (error.response?.status === 401) {
        toast.error("Sessão expirada. Faça login novamente.");
        navigate("/login");
      } else {
        toast.error("Erro ao carregar os dados do dashboard");
      }
    } finally {
      setLoading(false);
    }  
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (loading) {
    return <Loading />;
  }

 

return (
  <div className="min-h-screen bg-slate-50/50 p-4 sm:p-6 md:p-8 space-y-8 text-left">
    
    {/* HEADER */}
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-200 pb-5">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">Dashboard</h1>
        <p className="text-sm font-medium text-slate-500 mt-1">
          Visão geral em tempo real com indicadores de performance.
        </p>
      </div>
      
      <div className="flex items-center gap-2 bg-white px-4 py-2 border border-slate-200 rounded-xl shadow-sm text-sm font-semibold text-slate-600 w-fit过">
        <Calendar className="h-4 w-4 text-slate-400" />
        <span>Indicadores Atuais</span>
      </div>
    </div>

    {/* GRID DE CARDS */}
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      <Card
        titulo="Vagas Ativas"
        valor={dados?.vagas_ativas?.valor ?? 0}
        tendencia={dados?.vagas_ativas?.tendencia ?? "Carregando..."}
        tipoTendencia={dados?.vagas_ativas?.tipo ?? "neutro"}
        icone={Briefcase}
        cor="text-emerald-600"
        bgCor="bg-emerald-50"
      />

      <Card
        titulo="Total de Vagas"
        valor={dados?.total_vagas?.valor ?? 0}
        tendencia={dados?.total_vagas?.tendencia ?? "Carregando..."}
        tipoTendencia={dados?.total_vagas?.tipo ?? "neutro"}
        icone={FolderOpen}
        cor="text-blue-600"
        bgCor="bg-blue-50"
      />

      <Card
        titulo="Candidaturas"
        valor={dados?.candidaturas?.valor ?? 0}
        tendencia={dados?.candidaturas?.tendencia ?? "Carregando..."}
        tipoTendencia={dados?.candidaturas?.tipo ?? "neutro"}
        icone={UserCheck}
        cor="text-violet-600"
        bgCor="bg-violet-50"
      />

      <Card
        titulo="Descartadas"
        valor={dados?.descartadas?.valor ?? 0}
        tendencia={dados?.descartadas?.tendencia ?? "Carregando..."}
        tipoTendencia={dados?.descartadas?.tipo ?? "neutro"}
        icone={UserX}
        cor="text-rose-600"
        bgCor="bg-rose-50"
      />

      <Card
        titulo="Candidatos Únicos"
        valor={dados?.candidatos?.valor ?? 0}
        tendencia={dados?.candidatos?.tendencia ?? "Carregando..."}
        tipoTendencia={dados?.candidatos?.tipo ?? "neutro"}
        icone={Users}
        cor="text-amber-600"
        bgCor="bg-amber-50"
      />
    </div>

    {/* SEÇÃO GRÁFICO REESTRUTURADA */}
    <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm max-w-4xl">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-50">
        <div className="space-y-0.5">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-500" />
            Ranking de Vagas Mais Visitadas
          </h2>
          <p className="text-xs font-medium text-slate-400">
            Análise de engajamento e volume de acessos por publicação.
          </p>
        </div>
        
        <span className="text-xs font-bold text-slate-400 bg-slate-50 px-2.5 py-1 rounded-md uppercase tracking-wider">
          Top {dados?.top_vagas?.length ?? 0}
        </span>
      </div>

      <div className="space-y-5">
        {dados?.top_vagas?.map((vaga, index) => {         
          const isTop3 = index < 3;
          const badgeStyles = [
            "bg-amber-50 text-amber-700 border-amber-200",   // #1
            "bg-slate-100 text-slate-700 border-slate-200",  // #2
            "bg-orange-50 text-orange-700 border-orange-200" // #3
          ][index] || "bg-slate-50 text-slate-400 border-transparent";          
         
          const percentualWidth = Math.max(((vaga.visitas / dados?.max_visitas) * 100), 4);

          return (
            <div key={vaga.id} className="group space-y-2">
              
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  {/* BADGE DA POSIÇÃO */}
                  <span className={`w-6 h-6 rounded-lg text-xs font-black flex items-center justify-center border shadow-sm shrink-0 transition-transform group-hover:scale-105 ${badgeStyles}`}>
                    {index + 1}
                  </span>

                  {/* TÍTULO DA VAGA */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 min-w-0">
                    <span className="font-bold text-sm text-slate-800 truncate group-hover:text-blue-600 transition">
                      {Capitalize(vaga.titulo)}
                    </span>
                    {vaga.empresa && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 w-fit shrink-0 uppercase">
                        {vaga.empresa}
                      </span>
                    )}
                  </div>
                </div>

                {/* MÉTRICA DE VISITAS */}
                <div className="flex items-center gap-1.5 text-slate-500 shrink-0">
                  <Eye className="w-3.5 h-3.5 text-slate-400" />
                  <span className="text-xs font-bold text-slate-700">
                    <span className="text-blue-600 font-extrabold">{vaga.visitas.toLocaleString()}</span> acessos
                  </span>
                </div>
              </div>

              {/* BARRA HORIZONTAL DE PROGRESSO */}
              <div className="w-full bg-slate-100/80 rounded-full h-2.5 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-blue-500 to-blue-600 h-full rounded-full transition-all duration-700 ease-out shadow-inner"
                  style={{ width: `${percentualWidth}%` }}
                />
              </div>

            </div>
          );
        })}

        {(!dados?.top_vagas || dados.top_vagas.length === 0) && (
          <div className="text-center py-8 text-sm font-medium text-slate-400 bg-slate-50/50 rounded-xl border border-dashed">
            Nenhum dado de tráfego computado até o momento.
          </div>
        )}
      </div>
      
    </div>
    
  </div>
);
}

// COMPONENTE CARD DE ALTISSIMO NÍVEL
function Card({ titulo, valor, icone: Icone, cor, bgCor, tendencia, tipoTendencia }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm transition-all duration-200 hover:shadow-md flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-slate-500 tracking-wide">
            {titulo}
          </span>
          <div className={`p-2 rounded-lg ${bgCor} ${cor}`}>
            <Icone className="h-5 w-5" />
          </div>
        </div>

        <div className="text-3xl font-bold text-slate-900 tracking-tight mt-4">
          {Number(valor).toLocaleString('pt-BR')}
        </div>
      </div>

      {/* RENDERIZAÇÃO DINÂMICA DA TENDÊNCIA CORES */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center text-xs">
        <span className={`font-medium ${
          tipoTendencia === 'positivo' ? 'text-emerald-600 bg-emerald-50/60 px-2 py-0.5 rounded' : 
          tipoTendencia === 'negativo' ? 'text-rose-600 bg-rose-50/60 px-2 py-0.5 rounded' : 
          'text-slate-500 bg-slate-50 px-2 py-0.5 rounded'
        }`}>
          {tendencia}
        </span>
      </div>
    </div>
  );
}