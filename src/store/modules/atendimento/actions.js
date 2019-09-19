import * as types from './mutation-types'
import get from '@/resources/index'
import {getMessage} from '@/utils'
import cookies from "vue-cookies";

const atendimentoResource = get('atendimento');
const atendimentoSituacaoResource = get('atendimento-situacao');

export default {
    create({commit, dispatch}, params) {
        commit(types.CREATE_LOADING, true);
        let objParams = {
            ...params,
            id_funcionario: cookies.get('APOLO_FUNC')
        };
        return atendimentoResource.create(objParams).then(response => {
            commit(types.CREATE_LOADING, false);
            commit(types.CREATE_SUCCESS, response.data.data);
            // Atualizamos a lista de atendimentos do cliente
            dispatch('carteiraCliente/fetchAllAtendimento', objParams.id_cliente, {root: true});

            // Sempre que cadastrar um atendimento verifica se ha um novo cliente
            dispatch('carteiraCliente/fetchAllCliente', {}, {root: true});
        }).catch(error => {
            dispatch('toast/addToast', {
                text: getMessage(error),
                color: 'error',
            }, {root: true});
            commit(types.CREATE_LOADING, false);
        });
    },
    fetchAllSituacao({commit, dispatch}) {
        commit(types.FETCH_ALL_SITUACAO_LOADING, true);
        return atendimentoSituacaoResource.fetchAll().then(response => {
            commit(types.FETCH_ALL_SITUACAO_SUCCESS, response.data.data);
            commit(types.FETCH_ALL_SITUACAO_LOADING, false);
        }).catch(error => {
            dispatch('toast/addToast', {
                text: getMessage(error),
                color: 'error',
            }, {root: true});
            commit(types.FETCH_ALL_SITUACAO_LOADING, false);
        });
    },
    fetchAll({commit, dispatch}, objParams) {
        commit(types.FETCH_ALL_ATENDIMENTO_LOADING, true);
        return atendimentoResource.fetchAll(objParams).then(response => {
            commit(types.FETCH_ALL_ATENDIMENTO_SUCCESS, {
                lista: response.data.data
            });
            commit(types.FETCH_ALL_ATENDIMENTO_LOADING, false);
        }).catch(error => {
            dispatch('toast/addToast', {
                text: getMessage(error),
                color: 'error',
            }, {root: true});
            commit(types.FETCH_ALL_ATENDIMENTO_LOADING, false);
        });
    },
};