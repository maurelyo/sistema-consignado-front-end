import {matchPath} from "react-router-dom";

/**
 * Retornas as permissões no formato `PATH::METHOD::TYPE`. O `TYPE` será sempre `entity` ou `collection`.
 * @param state Store do Redux
 * @returns {*}
 */
export function getPermissoes(state) {
    // Caso o Serviço dê erro, permissões será `false`
    if (!state.MreAclReducer.permissoes) {
        return state.MreAclReducer.permissoes;
    }

    return state.MreAclReducer.permissoes.map(function(permissao) {
        const type = permissao.ds_url_funcionalidade.search('entity') > 0 ? 'entity' : 'collection';
        return `${permissao.ds_link_menu.trim()}::${permissao.ds_operacao.trim().toUpperCase()}::${type}`;
    });
}

/**
 * Varre as rotas a procura de uma rota que de match
 * @param state Store do Redux
 * @param {string|undefined} path Caminho/Rota com os parametros (Ex.: "/usuarios/:nome_do_usuario")
 */
export function findMatch(state, path) {
    if (!state.MreAclReducer.routes || !path) {
        return;
    }

    return state.MreAclReducer.routes.find(function(route) {
        return !!matchPath(path, route);
    });
}

/**
 * Informa se o Usuário tem acesso a um ACL específico.
 * Caso o parametro ACL não seja passado, ou seja um Array vazio, o retorno será `TRUE`.
 * @param {Object} state Store do Redux
 * @param {string[]} acl
 * @returns {boolean}
 */
export function checkAcl(state, acl) {
    if (!acl) {
        return true;
    }

    let permissoes = getPermissoes(state);

    if (Array.isArray(acl[0])) {
        return checkAclInArray(acl, permissoes)
    }

    let aclMatches = acl.filter((aclRule) => permissoes.indexOf(aclRule) >= 0);
    return aclMatches.length === acl.length;

}

/**
 * Recebe um array de  arrays ACL e informa se o usuário tem acesso a pelo o menos um inidice de ACL's
 * @param {array[]} acl
 * @param {Object} state Store do Redux
 * @returns {boolean}
 */
function checkAclInArray(arrMultAcl, arrPermissoes) {

    let hasAccess = false;
    for (let i = 0; i < arrMultAcl.length; i++) {
        let aclMatches,
            arrAcl = arrMultAcl[i];

        aclMatches = arrAcl.filter((aclRule) => arrPermissoes.indexOf(aclRule) >= 0);
        if (aclMatches.length === arrAcl.length) {
            hasAccess = true;
        }
    }

    return hasAccess;
}
