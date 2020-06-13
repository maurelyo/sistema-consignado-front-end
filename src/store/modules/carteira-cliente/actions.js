import * as types from './mutation-types'
import get from '@/resources/index'
import cookies from 'vue-cookies'
import {getMessage} from '@/utils'
import {userFactory} from "@/plugins/auth";

const apoloResource = get('apolo');
const clienteResource = get('cliente');
const atendimentoResource = get('atendimento');
const contatoResource = get('contato');
const enderecoResource = get('endereco');

export default {
    async fetchAllCarteira({commit}) {
        if (cookies.get('APOLO_CART')) {
            return;
        }
        return apoloResource.fetchAllCarteira().then((response) => {
            if (response.data.data.length === 0 ||
                !response.data.data[0].id_carteira ||
                !response.data.data[0].id_funcionario
            ) {
                return Promise.reject('Nenhuma carteira cadastrada para o funcionário');
            }
            userFactory().setCarteira(response.data.data[0].id_carteira);
            userFactory().setFuncionario(response.data.data[0].id_funcionario);

            // Popula idFuncionario logado na store alem do cookie
            commit(types.FETCH_FUNCIONARIO_LOGADO_SUCCESS, response.data.data[0].id_funcionario);
        });
    },
    async fetchAllCliente({dispatch, commit}) {
        commit(types.FETCH_ALL_LOADING, true);
        await dispatch('fetchAllCarteira');
        apoloResource.fetchAllCarteiraCliente(cookies.get('APOLO_CART')).then(response => {
            if (response && response.data && response.data.data &&
                response.data.data[0] &&
                response.data.data[0].id_cliente
            ) {
                commit(types.FETCH_ALL_SUCCESS, {idCliente: response.data.data[0].id_cliente});
            }
            commit(types.FETCH_ALL_LOADING, false);
        }).catch(error => {
            getMessage(error);
            commit(types.FETCH_ALL_LOADING, false);
        });
    },
    fetchCliente({commit}, idCliente) {
        commit(types.FETCH_ALL_LOADING, true);
        return clienteResource.fetch(idCliente).then(response => {
            commit(types.FETCH_SUCCESS, response.data.data);
            commit(types.FETCH_ALL_LOADING, false);
        }).catch(error => {
            getMessage(error);
            commit(types.FETCH_ALL_LOADING, false);
        });
    },
    fetchAllTelefone({commit}, idCliente) {
        commit(types.FETCH_ALL_TELEFONE_LOADING, true);
        return clienteResource.fetchAllTelefone(idCliente).then(response => {
            commit(types.FETCH_ALL_TELEFONE_SUCCESS, {
                idCliente,
                lista: response.data.data
            });
            commit(types.FETCH_ALL_TELEFONE_LOADING, false);
            return response.data.data;
        }).catch(error => {
            getMessage(error);
            commit(types.FETCH_ALL_TELEFONE_LOADING, false);
        });
    },
    fetchAllEmail({commit}, idCliente) {
        commit(types.FETCH_ALL_EMAIL_LOADING, true);
        return clienteResource.fetchAllEmail(idCliente).then(response => {
            commit(types.FETCH_ALL_EMAIL_SUCCESS, {
                idCliente,
                lista: response.data.data
            });
            commit(types.FETCH_ALL_EMAIL_LOADING, false);
        }).catch(error => {
            getMessage(error);
            commit(types.FETCH_ALL_EMAIL_LOADING, false);
        });
    },
    fetchAllEndereco({commit}, idCliente) {
        commit(types.FETCH_ALL_ENDERECO_LOADING, true);
        return clienteResource.fetchAllEndereco(idCliente).then(response => {
            commit(types.FETCH_ALL_ENDERECO_SUCCESS, {
                idCliente,
                lista: response.data.data
            });
            commit(types.FETCH_ALL_ENDERECO_LOADING, false);
        }).catch(error => {
            getMessage(error);
            commit(types.FETCH_ALL_ENDERECO_LOADING, false);
        });
    },
    fetchAllAtendimento({commit}, idCliente) {
        commit(types.FETCH_ALL_ATENDIMENTO_LOADING, true);
        return atendimentoResource.fetchAll({idCliente}).then(response => {
            commit(types.FETCH_ALL_ATENDIMENTO_SUCCESS, {
                idCliente,
                lista: response.data.data
            });
            commit(types.FETCH_ALL_ATENDIMENTO_LOADING, false);
        }).catch(error => {
            getMessage(error);
            commit(types.FETCH_ALL_ATENDIMENTO_LOADING, false);
        });
    },
    removeTelefone({commit, dispatch}, idTelefone) {
        commit(types.FETCH_ALL_TELEFONE_LOADING, true);
        return contatoResource.removeTelefone(idTelefone).then(() => {
            commit(types.FETCH_ALL_TELEFONE_LOADING, false);
        }).catch(error => {
            dispatch('toast/addToast', {
                text: getMessage(error),
                color: 'error',
            }, {root: true});
            commit(types.FETCH_ALL_TELEFONE_LOADING, false);
        });
    },
    removeEmail({commit, dispatch}, idEmail) {
        commit(types.FETCH_ALL_EMAIL_LOADING, true);
        return contatoResource.removeEmail(idEmail).then(() => {
            commit(types.FETCH_ALL_EMAIL_LOADING, false);
        }).catch(error => {
            dispatch('toast/addToast', {
                text: getMessage(error),
                color: 'error',
            }, {root: true});
            commit(types.FETCH_ALL_EMAIL_LOADING, false);
        });
    },
    removeEndereco({commit, dispatch}, idEndereco) {
        commit(types.FETCH_ALL_ENDERECO_LOADING, true);
        return enderecoResource.remove(idEndereco).then(() => {
            commit(types.FETCH_ALL_ENDERECO_LOADING, false);
        }).catch(error => {
            dispatch('toast/addToast', {
                text: getMessage(error),
                color: 'error',
            }, {root: true});
            commit(types.FETCH_ALL_ENDERECO_LOADING, false);
        });
    },
    createTelefone({commit}, objParams) {
        commit(types.FETCH_ALL_TELEFONE_LOADING, true);
        return clienteResource.createTelefone(objParams.id_cliente, objParams).then(() => {
            commit(types.FETCH_ALL_TELEFONE_LOADING, false);
        }).catch(error => {
            getMessage(error);
            commit(types.FETCH_ALL_TELEFONE_LOADING, false);
        });
    },
    createEmail({commit}, objParams) {
        commit(types.FETCH_ALL_EMAIL_LOADING, true);
        return clienteResource.createEmail(objParams.id_cliente, objParams).then(() => {
            commit(types.FETCH_ALL_EMAIL_LOADING, false);
        }).catch(error => {
            getMessage(error);
            commit(types.FETCH_ALL_EMAIL_LOADING, false);
        });
    },
    createEndereco({commit}, objParams) {
        commit(types.FETCH_ALL_ENDERECO_LOADING, true);
        return clienteResource.createEndereco(objParams.id_cliente, objParams).then(() => {
            commit(types.FETCH_ALL_ENDERECO_LOADING, false);
        }).catch(error => {
            getMessage(error);
            commit(types.FETCH_ALL_ENDERECO_LOADING, false);
        });
    },
};