import * as types from './mutation-types'

export default {
    [types.CREATE_LOADING] (state, isLoading) {
        state.isLoading = isLoading;
    },
    [types.FETCH_ALL_SITUACAO_LOADING] (state, isLoading) {
        state.isLoadingSituacao = isLoading;
    },
    [types.CREATE_SUCCESS](state, created) {
        state.atendimento = created;
    },
    [types.FETCH_ALL_SITUACAO_SUCCESS](state, lista) {
        state.listaSituacao = lista;
    },
};