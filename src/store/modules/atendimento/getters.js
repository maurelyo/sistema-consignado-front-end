export default {
    isLoading: (state) => {
        return state.isLoading;
    },
    isLoadingSituacao: (state) => {
        return state.isLoadingSituacao;
    },
    allSituacao: (state) => {
        return state.listaSituacao.map((situacao) => {
            return {value: situacao.id_atendimento_situacao, text: situacao.no_atendimento_situacao}
        });
    },
    getSituacaoById: (state) => (id) => {
        return state.listaSituacao.find(registro => registro.id_atendimento_situacao === id)
    },
    getConstNoSituacaoAgendado: (state) => {
        return state.constantes.NO_ATENDIMENTO_SITUACAO_AGENDADO;
    },
    all: (state) => {
        return state.lista[0] && state.lista[0][state.key] ? state.lista : [];
    },
    isLoadingLista: (state) => {
        return state.isLoadingLista;
    },
};