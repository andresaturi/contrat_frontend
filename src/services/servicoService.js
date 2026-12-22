
import api from "./api";

const servicoService = {
    meusServicos: async (page = 1) => {
        const { data } = await api.get("/meus-servicos", {
            params: { page },
        });

        return data;
    },

    listar: async (params = {}) => {
        const { data } = await api.get("/servicos", {
            params,
        });

        return data;
    },

    buscar: async (uuid) => {
        const { data } = await api.get(`/servicos/${uuid}`);

        return data;
    },

    criar: async (dados) => {
        const { data } = await api.post("/servicos", dados);
        return data;
    },

    atualizar: async (uuid, dados) => {
        dados.append("_method", "PUT");

        const { data } = await api.post(`/servicos/${uuid}`, dados);
        return data;
    },

    excluir: async (uuid) => {
        const { data } = await api.delete(`/servicos/${uuid}`);

        return data;
    },

    checkout: async (uuid, planoDias) => {
        const { data } = await api.post(
            `/servicos/${uuid}/checkout`,
            { plano_dias: planoDias }
        );

        return data;
    },
};

export default servicoService;
