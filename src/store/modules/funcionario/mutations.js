import * as types from './mutation-types'

export default {
    [types.FETCH_ALL_LOADING] (state, isLoading) {
        state.isLoading = isLoading;
    },
    [types.FETCH_ALL_TELEFONE_LOADING] (state, isLoading) {
        state.isLoadingTelefone = isLoading;
    },
    [types.FETCH_ALL_EMAIL_LOADING] (state, isLoading) {
        state.isLoadingEmail = isLoading;
    },
    [types.FETCH_ALL_ENDERECO_LOADING] (state, isLoading) {
        state.isLoadingEndereco = isLoading;
    },
    [types.FETCH_ALL_ATENDIMENTO_LOADING] (state, isLoading) {
        state.isLoadingAtendimento = isLoading;
    },
    [types.FETCH_SUCCESS](state, funcionario) {
        let itemOnList = state.lista.find(registro => registro[state.key] === funcionario.id_funcionario);
        if (itemOnList) {
            state.lista = state.lista.map((registro) => {
                if (registro[state.key] === funcionario[state.key]) {
                    return {
                        ...registro,
                        ...funcionario
                    }
                }
                return registro;
            });
            return;
        }
        state.lista.push(funcionario);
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
    [types.FETCH_ALL_EMAIL_SUCCESS] (state, payload) {
        state.lista = state.lista.map((registro) => {
            if (registro[state.key] === payload.idFuncionario) {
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
            if (registro[state.key] === payload.idFuncionario) {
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
            if (registro[state.key] === payload.idFuncionario) {
                return {
                    ...registro,
                    atendimentos: payload.lista
                }
            }
            return registro;
        });
    }
};