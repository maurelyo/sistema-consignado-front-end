import * as types from './mutation-types'
import get from '@/resources/index'
import {getMessage} from '@/utils'

const atlasResource = get('atlas');

export default {
    create({commit, dispatch}, objParams) {
        commit(types.CREATE_ANEXO_LOADING, true);
        return atlasResource.create(objParams).then(response => {
            commit(types.CREATE_ANEXO_LOADING, false);
            return response.data.data;
        }).catch(error => {
            dispatch('toast/addToast', {
                text: getMessage(error),
                color: 'error',
            }, {root: true});
            commit(types.CREATE_ANEXO_LOADING, false);
        });
    },
};