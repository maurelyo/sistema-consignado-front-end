import * as types from './mutation-types'

export default {
    [types.FUNCIONARIO_LOADING] (state, isLoading) {
        state.isLoading = isLoading;
    },
    [types.USUARIO_LOADING] (state, isLoading) {
        state.isLoadingUsuario = isLoading;
    },
    [types.TELEFONE_LOADING] (state, isLoading) {
        state.isLoadingTelefone = isLoading;
    },
    [types.FETCH_ALL_SUCCESS] (state, lista) {
        state.lista = lista;
    },
    [types.FETCH_ALL_TELEFONE_SUCCESS] (state, payload) {
        state.lista = state.lista.map((registro) => {
            if (registro[state.key] === payload.idFuncionario) {
                return {
                    ...registro,
                    telefones: payload.lista
                }
            }
            return registro;
        });
    },
    [types.FETCH_USUARIO_SUCCESS] (state, payload) {
        state.lista = state.lista.map((registro) => {
            if (registro[state.key] === payload.idFuncionario) {
                return {
                    ...registro,
                    usuario: payload.usuario
                }
            }
            return registro;
        });
    },
    [types.CREATE_USUARIO_SUCCESS] (state, payload) {
        state.lista = state.lista.map((registro) => {
            if (registro[state.key] === payload.idFuncionario) {
                return {
                    ...registro,
                    usuario: payload.usuario
                }
            }
            return registro;
        });
    },
    [types.CREATE_TELEFONE_SUCCESS] (state, payload) {
        state.lista = state.lista.map((registro) => {
            if (registro[state.key] === payload.idFuncionario) {
                return {
                    ...registro,
                    telefones: payload.lista
                }
            }
            return registro;
        });
    },
};