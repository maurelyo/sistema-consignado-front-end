export default {
    isLoading: (state) => {
        return state.isLoading;
    },
    isLoadingSituacao: (state) => {
        return state.isLoadingSituacao;
    },
    allSituacao: (state) => {
        return state.listaSituacao.map(registro => {
            return {value: registro.id_atendimento_situacao, text: registro.no_atendimento_situacao}
        });
    },
};