import React, { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import api from "../../services/api";
import Loading from "../../components/Loading";
import CandidaturaCard from "../../components/CandidaturaCard";

export default function AdminCandidaturas() {
  const [candidaturas, setCandidaturas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingId, setLoadingId] = useState(null);
  const [obsDraft, setObsDraft] = useState({});
  const [savingObsId, setSavingObsId] = useState(null);
  const [loadingIA, setLoadingIA] = useState(null);

  const curriculoBase = import.meta.env.VITE_CURRICULO_PATH;

  const fetchCandidaturas = useCallback(async () => {
    try {      
      const { data } = await api.get("/admin/candidaturas");
      const list = Array.isArray(data) ? data : [];
      setCandidaturas(list);
      setObsDraft((prev) => {
        const next = { ...prev };
        list.forEach((c) => {
          if (next[c.uuid] === undefined) next[c.uuid] = c.obs || "";
        });
        return next;
      });
    } catch {
      toast.error("Erro ao carregar candidaturas");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {   
    fetchCandidaturas();    
  }, [fetchCandidaturas]);

  const { ativas, descartadas } = useMemo(() => {
    const list = Array.isArray(candidaturas) ? candidaturas : [];
    return {
      ativas: list.filter((c) => !c.discarded_at),
      descartadas: list.filter((c) => !!c.discarded_at),
    };
  }, [candidaturas]);

  const onToggleDescartar = useCallback(
    async (c) => {
      try {
        setLoadingId(c.uuid);

        if (c.discarded_at) {
          await api.put(`/admin/candidaturas/${c.uuid}/restore`);
          toast.success("Candidatura restaurada");
        } else {
          await api.put(`/admin/candidaturas/${c.uuid}/discard`);
          toast.success("Candidatura descartada");
        }

        await fetchCandidaturas();
      } catch {
        toast.error("Erro ao atualizar candidatura");
      } finally {
        setLoadingId(null);
      }
    },
    [fetchCandidaturas]
  );

  const onChangeObs = useCallback((uuid, value) => {
    setObsDraft((prev) => ({ ...prev, [uuid]: value }));
  }, []);

  const onSaveObs = useCallback(
    async (c) => {
      try {
        setSavingObsId(c.uuid);
        const obs = obsDraft[c.uuid] || "";
        await api.put(`/admin/candidaturas/${c.uuid}/obs`, { obs });
        toast.success("Observação salva");

        setCandidaturas((prev) =>
          prev.map((x) => (x.uuid === c.uuid ? { ...x, obs } : x))
        );
      } catch {
        toast.error("Erro ao salvar observação");
      } finally {
        setSavingObsId(null);
      }
    },
    [obsDraft]
  );

  const onGerarCompatibilidade = async (c) => {
    try {
      setLoadingIA(c.uuid);

      await api.post(
        `/admin/candidaturas/${c.uuid}/compatibilidade`
      );

      await fetchCandidaturas();
      toast.success("Análise gerada com sucesso");

    } catch (error) {
      const { code, message } = error.response?.data || {};

      if (code === "OPENAI_ERROR") {
        toast.error(message || "Erro na integração com OpenAI.");
      } else {
        toast.error(message || "Erro ao gerar análise.");
      }

    } finally {
      setLoadingIA(null);
    }
  };

  if (loading) return <Loading />;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-6xl mx-auto py-6"
    >
      <h1 className="text-3xl font-bold text-[var(--brand)] mb-6">
        Candidaturas
      </h1>

      {/* ATIVAS */}
      <h2 className="text-lg font-semibold text-slate-800 mb-3">Em análise</h2>

      {ativas.length === 0 ? (
        <div className="bg-white border rounded-xl p-6 text-slate-600">
          Nenhuma candidatura em análise.
        </div>
      ) : (
        <div className="space-y-4">
          {ativas.map((c) => (
            <CandidaturaCard
              key={c.uuid}
              c={c}
              candidaturaKey={c.uuid}
              loadingId={loadingId}
              onToggleDescartar={onToggleDescartar}
              curriculoBase={curriculoBase}
              obsValue={obsDraft[c.uuid] ?? (c.obs || "")}
              onChangeObs={onChangeObs}
              onSaveObs={onSaveObs}
              savingObs={savingObsId === c.uuid}
              onGerarCompatibilidade={onGerarCompatibilidade}
              loadingIA={loadingIA}
            />
          ))}
        </div>
      )}

      {/* DESCARTADAS */}
      <h2 className="text-lg font-semibold text-slate-800 mt-10 mb-3">
        Descartadas
      </h2>

      {descartadas.length === 0 ? (
        <div className="bg-white border rounded-xl p-6 text-slate-600">
          Nenhuma candidatura descartada.
        </div>
      ) : (
        <div className="space-y-4">
          {descartadas.map((c) => (
            <CandidaturaCard
              key={c.uuid}
              c={c}
              candidaturaKey={c.uuid}
              loadingId={loadingId}
              onToggleDescartar={onToggleDescartar}
              curriculoBase={curriculoBase}
              obsValue={obsDraft[c.uuid] ?? (c.obs || "")}
              onChangeObs={onChangeObs}
              onSaveObs={onSaveObs}
              savingObs={savingObsId === c.uuid}
              onGerarCompatibilidade={onGerarCompatibilidade}
              loadingIA={loadingIA}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
}
