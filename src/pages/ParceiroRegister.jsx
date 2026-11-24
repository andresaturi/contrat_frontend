import { useEffect, useState } from "react";
import api from "../services/api";
import ModalParceiro from "../components/ModalParceiro";


export default function ParceiroRegister() {
  
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    setShowModal(true);
  }, []);

  return (    
    <div>
        <div className="flex justify-center items-center h-screen">
            <button
            onClick={() => setShowModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded"
            >
            Cadastrar como parceiro
            </button>
        </div>
      {showModal && (
        <ModalParceiro
          onClose={() => {
            setShowModal(false);            
          }}
        />
      )}
    </div>
  );
}