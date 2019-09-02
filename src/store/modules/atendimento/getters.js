export default {
    isLoading: (state) => {
        return state.isLoading;
    },
    isLoadingSituacao: (state) => {
        return state.isLoadingSituacao;
    },
    allSituacao: (state) => {
        return state.listaSituacao;
    },
    getConstNoSituacaoAgendado: (state) => {
        return state.constantes.NO_ATENDIMENTO_SITUACAO_AGENDADO;
    },
};