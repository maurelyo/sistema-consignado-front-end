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
            dispatch('carteiraCliente/fetchAllAtendimento', objParams.id_cliente, {root: true});
        }).catch(error => {
            getMessage(error);
            commit(types.CREATE_LOADING, false);
        });
    },
    fetchAllSituacao({commit}) {
        commit(types.FETCH_ALL_SITUACAO_LOADING, true);
        return atendimentoSituacaoResource.fetchAll().then(response => {
            commit(types.FETCH_ALL_SITUACAO_SUCCESS, response.data.data);
            commit(types.FETCH_ALL_SITUACAO_LOADING, false);
        }).catch(error => {
            getMessage(error);
            commit(types.FETCH_ALL_SITUACAO_LOADING, false);
        });
    },
};