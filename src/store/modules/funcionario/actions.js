import * as types from './mutation-types'
import get from '@/resources/index'
import cookies from 'vue-cookies'
import {getMessage} from '@/utils'
import {userFactory} from "@/plugins/auth";

const apoloResource = get('apolo');
const funcionarioResource = get('funcionario');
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
    async fetchAllFuncionario({dispatch, commit}) {
        await dispatch('fetchAllCarteira');
        apoloResource.fetchAllCarteiraFuncionario(cookies.get('LIENCE_CARTEIRA')).then(response => {
            commit(types.FETCH_ALL_SUCCESS, response.data.data);
        }).catch(error => {
            getMessage(error);
        });
    },
    fetchFuncionario({commit}, idFuncionario) {
        commit(types.FETCH_ALL_LOADING, true);
        return funcionarioResource.fetch(idFuncionario).then(response => {
            commit(types.FETCH_SUCCESS, response.data.data);
            commit(types.FETCH_ALL_LOADING, false);
        }).catch(error => {
            getMessage(error);
            commit(types.FETCH_ALL_LOADING, false);
        });
    },
    fetchAllTelefone({commit}, idFuncionario) {
        commit(types.FETCH_ALL_TELEFONE_LOADING, true);
        return funcionarioResource.fetchAllTelefone(idFuncionario).then(response => {
            commit(types.FETCH_ALL_TELEFONE_SUCCESS, {
                idFuncionario,
                lista: response.data.data
            });
            commit(types.FETCH_ALL_TELEFONE_LOADING, false);
        }).catch(error => {
            getMessage(error);
            commit(types.FETCH_ALL_TELEFONE_LOADING, false);
        });
    },
    fetchAllEmail({commit}, idFuncionario) {
        commit(types.FETCH_ALL_EMAIL_LOADING, true);
        return funcionarioResource.fetchAllEmail(idFuncionario).then(response => {
            commit(types.FETCH_ALL_EMAIL_SUCCESS, {
                idFuncionario,
                lista: response.data.data
            });
            commit(types.FETCH_ALL_EMAIL_LOADING, false);
        }).catch(error => {
            getMessage(error);
            commit(types.FETCH_ALL_EMAIL_LOADING, false);
        });
    },
    fetchAllEndereco({commit}, idFuncionario) {
        commit(types.FETCH_ALL_ENDERECO_LOADING, true);
        return funcionarioResource.fetchAllEndereco(idFuncionario).then(response => {
            commit(types.FETCH_ALL_ENDERECO_SUCCESS, {
                idFuncionario,
                lista: response.data.data
            });
            commit(types.FETCH_ALL_ENDERECO_LOADING, false);
        }).catch(error => {
            getMessage(error);
            commit(types.FETCH_ALL_ENDERECO_LOADING, false);
        });
    },
    fetchAllAtendimento({commit}, idFuncionario) {
        commit(types.FETCH_ALL_ATENDIMENTO_LOADING, true);
        return atendimentoResource.fetchAll({idFuncionario}).then(response => {
            commit(types.FETCH_ALL_ATENDIMENTO_SUCCESS, {
                idFuncionario,
                lista: response.data.data
            });
            commit(types.FETCH_ALL_ATENDIMENTO_LOADING, false);
        }).catch(error => {
            getMessage(error);
            commit(types.FETCH_ALL_ATENDIMENTO_LOADING, false);
        });
    },
};