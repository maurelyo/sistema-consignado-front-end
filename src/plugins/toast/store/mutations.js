import * as types from './mutation-types'

export default {
    [types.CREATE_TOAST_SUCCESS](state, toast) {
        state.lista.push(toast);
    },
};