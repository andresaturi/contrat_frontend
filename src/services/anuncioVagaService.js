
import api from "./api";

const anuncioVagaService = {
    meusAnuncios: async (page = 1) => {
        const { data } = await api.get("/meus-anuncios", {
            params: { page },
        });

        return data;
    },

    listar: async (params = {}) => {
        const { data } = await api.get("/anuncios-vagas", {
            params,
        });

        return data;
    },

    buscar: async (uuid) => {
        const { data } = await api.get(`/anuncios-vagas/${uuid}`);

        return data;
    },

    criar: async (dados) => {
        const { data } = await api.post("/anuncios-vagas", dados);

        return data;
    },

    atualizar: async (uuid, dados) => {
        const { data } = await api.put(`/anuncios-vagas/${uuid}`, dados);

        return data;
    },

    excluir: async (uuid) => {
        const { data } = await api.delete(`/anuncios-vagas/${uuid}`);

        return data;
    },

    checkout: async (uuid, planoDias) => {
    const { data } = await api.post(
        `/anuncios-vagas/${uuid}/checkout`,
        { plano_dias: planoDias }
    );

    return data;
},
};

export default anuncioVagaService;
