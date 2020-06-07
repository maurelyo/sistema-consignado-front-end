import * as types from './mutation-types'
import get from '@/resources/index'
import {getMessage} from '@/utils'

const importacaoResource = get('importacao');

export default {
    create({commit}, objParams) {
        commit(types.IMPORTACAO_LOADING, true);
        return importacaoResource.create(objParams).then(response => {
            commit(types.CREATE_SUCCESS, response.data.data);
            commit(types.IMPORTACAO_LOADING, false);
            return response.data.data.id_importacao;
        }).catch(error => {
            getMessage(error);
            commit(types.IMPORTACAO_LOADING, false);
        });
    },
    fetchAll({commit}) {
        commit(types.IMPORTACAO_LOADING, true);
        return importacaoResource.fetchAll().then(response => {
            commit(types.FETCH_ALL_SUCCESS, response.data.data);
            commit(types.IMPORTACAO_LOADING, false);
        }).catch(error => {
            getMessage(error);
            commit(types.IMPORTACAO_LOADING, false);
        });
    },
    remove({commit, dispatch}, idImportacao) {
        commit(types.IMPORTACAO_LOADING, true);
        return importacaoResource.remove(idImportacao).then(() => {
            commit(types.IMPORTACAO_LOADING, false);
            dispatch('fetchAll');
        }).catch(error => {
            dispatch('toast/addToast', {
                text: getMessage(error),
                color: 'error',
            }, {root: true});
            commit(types.IMPORTACAO_LOADING, false);
        });
    },
};