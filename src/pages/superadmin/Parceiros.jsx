import { useEffect, useState } from "react";
import api from "../../services/api";
import ModalParceiro from "../../components/ModalParceiro";

export default function Parceiros() {
  const [parceiros, setParceiros] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const loadParceiros = async () => {
    const { data } = await api.get("/superadmin/parceiros");
    setParceiros(data);
  };

  useEffect(() => {
    loadParceiros();
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">
          Parceiros
        </h1>

        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Novo Parceiro
        </button>
      </div>

      <div className="bg-white rounded shadow">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left p-3">
                Nome
              </th>

              <th className="text-left p-3">
                Documento
              </th>

              <th className="text-left p-3">
                Domínio
              </th>

              <th className="text-left p-3">
                Contato
              </th>

              <th className="text-left p-3">
                Ativo
              </th>
            </tr>
          </thead>

          <tbody>
            {parceiros.map((p) => (
              <tr
                key={p.id}
                className="border-b"
              >
                <td className="p-3">
                  {p.nome_fantasia ||
                    p.razao_social}
                </td>

                <td className="p-3">
                  {p.documento}
                </td>

                <td className="p-3">
                  {p.dominio}
                </td>

                <td className="p-3">
                  {p.telefone}
                </td>

                <td className="p-3">
                  {p.ativo}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <ModalParceiro
          onClose={() => {
            setShowModal(false);
            loadParceiros();
          }}
        />
      )}
    </div>
  );
}