import * as types from './mutation-types'

export default {
    [types.CREATE_ANEXO_LOADING] (state, isLoading) {
        state.isLoading = isLoading;
    },
};