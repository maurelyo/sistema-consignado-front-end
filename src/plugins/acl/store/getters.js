// import {matchPath} from "react-router-dom";

export default {
    getPermissoes(state) {
        // Caso o Serviço dê erro, permissões será `false`
        if (!state.MreAclReducer.permissoes) {
            return state.MreAclReducer.permissoes;
        }

        return state.MreAclReducer.permissoes.map(function(permissao) {
            const type = permissao.ds_url_funcionalidade.search('entity') > 0 ? 'entity' : 'collection';
            return `${permissao.ds_link_menu.trim()}::${permissao.ds_operacao.trim().toUpperCase()}::${type}`;
        });
    },
    findMatch(state, path) {
        if (!state.MreAclReducer.routes || !path) {
            return;
        }

        return state.MreAclReducer.routes.find(function(route) {
            return !!matchPath(path, route);
        });
    },
    checkAcl(state, acl) {
        if (!acl) {
            return true;
        }

        let permissoes = this.getPermissoes(state);

        if (Array.isArray(acl[0])) {
            return this.checkAclInArray(acl, permissoes)
        }

        let aclMatches = acl.filter((aclRule) => permissoes.indexOf(aclRule) >= 0);
        return aclMatches.length === acl.length;

    },
    checkAclInArray(arrMultAcl, arrPermissoes) {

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
    },
};