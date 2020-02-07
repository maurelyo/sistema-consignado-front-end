import * as types from './mutation-types'

export default {
    [types.IMPORTACAO_LOADING] (state, isLoading) {
        state.isLoading = isLoading;
    },
    [types.FETCH_ALL_SUCCESS] (state, lista) {
        state.lista = lista;
    },
    [types.CREATE_SUCCESS] (state, payload) {
        let arrNovaLista = state.lista;
        arrNovaLista.push(payload);
        state.lista = arrNovaLista;
    },
};