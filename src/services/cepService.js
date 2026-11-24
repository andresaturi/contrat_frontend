import api from "./api";

export async function buscarCep(cep) {

  const cepLimpo = cep.replace(/\D/g, "");  

  const { data } = await api.get(
    `/cep/${cepLimpo}`
  );

  return data;
}