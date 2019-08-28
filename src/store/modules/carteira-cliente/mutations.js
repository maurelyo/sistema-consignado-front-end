import * as types from './mutation-types'

export default {
    [types.FETCH_ALL_SUCCESS] (state, lista) {
        state.lista = lista;
    }
};