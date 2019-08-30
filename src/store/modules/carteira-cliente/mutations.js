import * as types from './mutation-types'

export default {
    [types.FETCH_ALL_SUCCESS] (state, lista) {
        state.lista = lista;
    },
    [types.FETCH_ALL_TELEFONE_SUCCESS] (state, payload) {
        state.lista = state.lista.map((registro) => {
            if (registro[state.key] === payload.idCliente) {
                return {
                    ...registro,
                    telefones: payload.lista
                }
            }
            return registro;
        });
    },
    [types.FETCH_ALL_EMAIL_SUCCESS] (state, payload) {
        state.lista = state.lista.map((registro) => {
            if (registro[state.key] === payload.idCliente) {
                return {
                    ...registro,
                    emails: payload.lista
                }
            }
            return registro;
        });
    },
    [types.FETCH_ALL_ENDERECO_SUCCESS] (state, payload) {
        state.lista = state.lista.map((registro) => {
            if (registro[state.key] === payload.idCliente) {
                return {
                    ...registro,
                    enderecos: payload.lista
                }
            }
            return registro;
        });
    },
    [types.FETCH_ALL_ATENDIMENTO_SUCCESS] (state, payload) {
        state.lista = state.lista.map((registro) => {
            if (registro[state.key] === payload.idCliente) {
                return {
                    ...registro,
                    atendimentos: payload.lista
                }
            }
            return registro;
        });
    }
};