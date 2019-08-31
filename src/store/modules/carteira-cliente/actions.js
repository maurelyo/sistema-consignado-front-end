import * as types from './mutation-types'
import get from '@/resources/index'
import cookies from 'vue-cookies'
import {getMessage} from '@/utils'
import {userFactory} from "@/plugins/auth";

const apoloResource = get('apolo');
const clienteResource = get('cliente');
const atendimentoResource = get('atendimento');

export default {
    async fetchAllCarteira() {
        if (cookies.get('LIENCE_CARTEIRA')) {
            return Promise.resolve();
        }
        return apoloResource.fetchAllCarteira().then((response) => {
            if (response.data.data.length === 0 ||
                !response.data.data[0].id_carteira
            ) {
                Promise.reject('Nenhuma carteira cadastrada para o funcionário');
            }
            userFactory().setCarteira(response.data.data[0].id_carteira);
        });
    },
    async fetchAllCliente({dispatch, commit}) {
        await dispatch('fetchAllCarteira');
        apoloResource.fetchAllCarteiraCliente(cookies.get('LIENCE_CARTEIRA')).then(response => {
            commit(types.FETCH_ALL_SUCCESS, response.data.data);
        }).catch(error => {
            getMessage(error);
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
            commit(types.FETCH_ALL_ATENDIMENTO_SUCCESS, {
                idCliente,
                lista: [{
                    'id_atendimento': '32be6d90-c1f1-11e9-9589-379216d7899e',
                    'id_cliente': '82d41800-be2b-11e9-a793-7fbcc45e94d1',
                    'id_atendimento_situacao': 'fbc72cc0-c1ec-11e9-ab91-c726002c3afb',
                    'no_atendimento_situacao': 'Agendado',
                    'id_funcionario': 'e19eea80-be32-11e9-bf22-c72a951a0eaa',
                    'no_funcionario': 'Marco Aurélyo Santos',
                    'dt_atendimento': new Date(),
                    'dt_retorno': new Date(),
                    'ds_observacao': 'Observação alterada',
                    'dt_alteracao': new Date(),
                    'id_usuario': '2',
                },{
                    'id_atendimento': '32be6d90-c1f1-11e9-9589-379216d7899e',
                    'id_cliente': '82d41800-be2b-11e9-a793-7fbcc45e94d1',
                    'id_atendimento_situacao': 'fbc72cc0-c1ec-11e9-ab91-c726002c3afb',
                    'no_atendimento_situacao': 'teste',
                    'id_funcionario': 'e19eea80-be32-11e9-bf22-c72a951a0eaa',
                    'no_funcionario': 'Marco Aurélyo Santos',
                    'dt_atendimento': new Date(),
                    'dt_retorno': new Date(),
                    'ds_observacao': 'Observação alterada',
                    'dt_alteracao': new Date(),
                    'id_usuario': '2',
                }]
            });
            getMessage(error);
            commit(types.FETCH_ALL_ATENDIMENTO_LOADING, false);
        });
    },
};