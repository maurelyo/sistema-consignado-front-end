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
    [types.FETCH_SUCCESS](state, cliente) {
        let itemOnList = state.lista.find(registro => registro[state.key] === cliente.id_cliente);
        if (itemOnList) {
            state.lista = state.lista.map((registro) => {
                if (registro[state.key] === cliente.id_cliente) {
                    return {
                        ...registro,
                        ...cliente
                    }
                }
                return registro;
            });
            return;
        }
        state.lista.push(cliente);
    },
    [types.FETCH_ALL_SUCCESS] (state, payload) {
        state.idClienteProxAtendimento = payload.idCliente;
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
    },
    [types.FETCH_FUNCIONARIO_LOGADO_SUCCESS] (state, idFuncionarioLogado) {
        state.idFuncionarioLogado = idFuncionarioLogado;
    },
};