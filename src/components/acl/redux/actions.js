import * as types from './actionTypes';
import axios from 'axios';
import {resources} from 'mre-config-react/consts';

/**
 *
 * @param {string} noSistema Nome do Sistema no Cordilheira
 * @return {Function}
 */
export function loadPermissoes(noSistema) {
    if (!noSistema) {
        throw new Error("O Nome do Sistema é obrigatório para o serviço de Permissões!");
    }

    const urlPermissoes = `${resources.woody}cordilheira/permissao`;
    return function(dispatch) {
        return axios.get(urlPermissoes, {params: {noSistema: noSistema}}).then((response) => {
            dispatch(loadPermissoesSuccess(response.data._embedded.permissao))
        }, function(error) {
            return dispatch(loadPermissoesError(error, noSistema));
        })
    }
}

export function setRoutes(routes) {
    return {
        type: types.SET_ACL_ROUTES,
        routes: routes
    }
}

export function loadPermissoesSuccess(permissoes) {
    return {
        type: types.LOAD_ACL_SUCCESS,
        permissoes: permissoes
    }
}

export function loadPermissoesError(error, noSistema) {
    // @todo Realizar o tratamento de Erro
    // @todo Realizar testes de Erro
    return {
        type: types.LOAD_ACL_ERROR,
        error: error,
        permissoes: [],
        noSistema: noSistema
    }
}
