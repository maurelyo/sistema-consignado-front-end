import * as types from './actionTypes';

const initialState = {
    permissoes: false,
    error: false
};

export default function(state = initialState, action) {

    switch (action.type) {
        case types.LOAD_ACL_SUCCESS:

            return {
                ...state,
                permissoes: action.permissoes
            };

        case types.LOAD_ACL_ERROR: // @todo
            return {
                ...state,
                permissoes: [],
                error: action.error,
                noSistema: action.noSistema
            };

        case types.SET_ACL_ROUTES:
            return {
                ...state,
                routes: action.routes
            };

        default:
            return state;
    }
}
