import * as types from './mutation-types'

export default {
    [types.FUNCIONARIO_LOADING] (state, isLoading) {
        state.isLoading = isLoading;
    },
    [types.FETCH_ALL_PERFIL_LOADING] (state, isLoading) {
        state.isLoadingPerfil = isLoading;
    },
    [types.FETCH_ALL_SUCCESS] (state, lista) {
        state.lista = lista;
    },
    [types.CREATE_SUCCESS] (state, payload) {
        let arrNovaLista = state.lista;
        arrNovaLista.push(payload);
        state.lista = arrNovaLista;
    },
    [types.FETCH_SUCCESS] (state, payload) {
        if (state.lista.find(registro => registro[state.key] === payload[state.key])) {
            state.lista = state.lista.map((registro) => {
                if (registro[state.key] === payload[state.key]) {
                    return {
                        ...payload,
                        ...registro,
                    }
                }
                return registro;
            });
        } else {
            let arrNovaLista = state.lista;
            arrNovaLista.push(payload);
            state.lista = arrNovaLista;
        }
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
    },
    [types.CREATE_TELEFONE_SUCCESS] (state, payload) {
        state.lista = state.lista.map((registro) => {
            if (registro[state.key] === payload.id_funcionario) {
                return {
                    ...registro,
                    telefone: payload.telefone
                }
            }
            return registro;
        });
    },
    [types.FETCH_ALL_TELEFONE_SUCCESS] (state, payload) {
        state.lista = state.lista.map((registro) => {
            if (registro[state.key] === payload.id_funcionario) {
                return {
                    ...registro,
                    telefone: payload.telefone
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
    [types.PUT_TELEFONE_SUCCESS] (state, payload) {
        state.lista = state.lista.map((registro) => {
            if (registro[state.key] === payload.id_funcionario) {
                return {
                    ...registro,
                    telefone: payload.telefone
                }
            }
            return registro;
        });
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
    [types.FETCH_ALL_PERFIL_SUCCESS] (state, lista) {
        state.listaPerfil = lista;
    },
};