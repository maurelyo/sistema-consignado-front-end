import * as types from './mutation-types'

export default {
    loadPermissoes({commit}, noSistema) {
        if (!noSistema) {
            throw new Error("O Nome do Sistema é obrigatório para o serviço de Permissões!");
        }

        const urlPermissoes = `${resources.woody}cordilheira/permissao`;
        return function(dispatch) {
            return axios.get(urlPermissoes, {params: {noSistema: noSistema}}).then((response) => {
                commit(types.LOAD_ACL_SUCCESS, response.data._embedded.permissao)
            }, function(error) {
                return commit(types.LOAD_ACL_ERROR,
                    {
                        type: types.LOAD_ACL_ERROR,
                        error: error,
                        permissoes: [],
                        noSistema: noSistema
                    }
                );
            })
        }
    }
};