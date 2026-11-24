import { useParams, Link } from "react-router-dom";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import api from "../../services/api";
import Loading from "../../components/Loading";
import Capitalize from "../../utils/Capitalize";
import CandidaturaCard from "../../components/CandidaturaCard";

export default function AdminVagaCandidaturas() {
  const { uuid } = useParams();
  const [loadingId, setLoadingId] = useState(null);
  const [vaga, setVaga] = useState(null);
  const [candidaturas, setCandidaturas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [obsDraft, setObsDraft] = useState({});
  const [savingObsId, setSavingObsId] = useState(null);
  const curriculoBase = import.meta.env.VITE_CURRICULO_PATH;
  const onChangeObs = useCallback((id, value) => {
      setObsDraft((prev) => ({ ...prev, [id]: value }));
    }, []);
  const fetchCandidaturas = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/admin/candidaturas");
      const list = Array.isArray(data) ? data : [];
      setCandidaturas(list);

      // Inicializa obsDraft apenas se não existir (preserva o que estiver sendo digitado)
      setObsDraft((prev) => {
        const next = { ...prev };
        list.forEach((c) => {
          if (next[c.id] === undefined) next[c.id] = c.obs || "";
        });
        return next;
      });
    } catch {
      toast.error("Erro ao carregar candidaturas");
    } finally {
      setLoading(false);
    }
  }, []);
  const onToggleDescartar = useCallback(
  async (c) => {
    try {
      setLoadingId(c.id);

      if (c.discarded_at) {
        await api.put(`/admin/candidaturas/${c.id}/restore`);
        toast.success("Candidatura restaurada");
      } else {
        await api.put(`/admin/candidaturas/${c.id}/discard`);
        toast.success("Candidatura descartada");
      }     

    } catch {
      toast.error("Erro ao atualizar candidatura");
    } finally {
      setLoadingId(null);
      window.location.reload();
    }
  },
  [fetchCandidaturas]
);
  const fetch = async () => {
    try {
      setLoading(true);

      const [vagaRes, candRes] = await Promise.all([
        api.get(`/admin/vagas/${uuid}`),
        api.get(`/admin/vagas/${uuid}/candidaturas`)
      ]);

      setVaga(vagaRes.data);
      setCandidaturas(candRes.data || []);
    } catch {
      toast.error("Erro ao carregar dados");
    } finally {
      setLoading(false);
    }
  };
  const onSaveObs = useCallback(
    async (c) => {
      try {
        setSavingObsId(c.id);
        const obs = obsDraft[c.id] || "";
        await api.put(`/admin/candidaturas/${c.id}/obs`, { obs });
        toast.success("Observação salva");

        setCandidaturas((prev) =>
          prev.map((x) => (x.id === c.id ? { ...x, obs } : x))
        );
      } catch {
        toast.error("Erro ao salvar observação");
      } finally {
        setSavingObsId(null);
      }
    },
    [obsDraft]
  );

  useEffect(() => {
    fetch();
  }, [uuid]);

  if (loading) return <Loading />;
  
  return (
    <div className="max-w-5xl mx-auto py-6">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">
            {Capitalize(vaga?.titulo)}
          </h1>          
        </div>

        <Link
          to="/admin/vagas"
          className="text-sm text-blue-600 hover:underline"
        >
          ← Voltar
        </Link>
      </div>

      {/* TOTAL */}
      <div className="bg-white border rounded-lg p-4 mb-4">
        <p className="text-lg font-semibold">
          Total de candidaturas: {candidaturas.length}
        </p>
      </div>

      {/* LISTA */}
      {candidaturas.length === 0 ? (
        <div className="bg-white border rounded-lg p-6 text-slate-600">
          Nenhuma candidatura para esta vaga.
        </div>
      ) : (
        <div className="space-y-4">
          {candidaturas.map((c) => (
            <CandidaturaCard
              key={c.id}
              c={c}
              showVaga={false} 
              loadingId={loadingId}
              onToggleDescartar={onToggleDescartar}
              curriculoBase={curriculoBase}
              obsValue={obsDraft[c.id] ?? (c.obs || "")}
              onChangeObs={onChangeObs}
              onSaveObs={onSaveObs}
              savingObs={savingObsId === c.id}
            />
          ))}
        </div>
      )}
    </div>
  );
}