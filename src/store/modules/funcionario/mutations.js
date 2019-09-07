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
            if (registro[state.key] === payload.id_funcionario) {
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
            if (registro[state.key] === payload.id_funcionario) {
                return {
                    ...registro,
                    usuario: payload.usuario
                }
            }
            return registro;
        });
    },
    [types.CREATE_SUCCESS] (state, payload) {
        let arrNovaLista = state.lista;
        arrNovaLista.push(payload);
        state.lista = arrNovaLista;
        state.funcionarioGravar = payload;
    },
    [types.PUT_SUCCESS] (state, payload) {
        state.lista = state.lista.map((registro) => {
            if (registro[state.key] === payload.id_funcionario) {
                return {
                    ...payload,
                    ...registro,
                }
            }
            return registro;
        });
        state.funcionarioGravar = {
            ...payload,
            ...state.funcionarioGravar
        };
    },
    [types.CREATE_USUARIO_SUCCESS] (state, payload) {
        state.lista = state.lista.map((registro) => {
            if (registro[state.key] === payload.id_funcionario) {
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
            if (registro[state.key] === payload.id_funcionario) {
                return {
                    ...registro,
                    telefones: payload.lista
                }
            }
            return registro;
        });
    },
    [types.CREATE_CARTEIRA_SUCCESS] (state, payload) {
        state.lista = state.lista.map((registro) => {
            if (registro[state.key] === payload.id_funcionario) {
                return {
                    ...registro,
                    id_carteira: payload.id_carteira
                }
            }
            return registro;
        });

        state.funcionarioGravar = {
            ...state.funcionarioGravar,
            id_carteira: payload.id_carteira
        };
    },
};