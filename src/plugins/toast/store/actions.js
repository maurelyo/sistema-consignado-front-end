import * as types from './mutation-types'

export default {
    addToast({commit}, toast) {
        commit(types.CREATE_TOAST_SUCCESS, toast);
    },
};