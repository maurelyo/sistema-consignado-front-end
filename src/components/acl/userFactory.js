import Cookies from 'js-cookie';
import {resources} from 'mre-config-react/consts';

/**
 * @typedef {Object} User
 *
 * @property {string|undefined} token
 * @property {object}           cookieInfo
 * @property {string|undefined} cookieInfo.accessToken O Token do Usuário no Cordilheira
 * @property {int|undefined}    cookieInfo.idPessoa    O idPessoa do RH
 * @property {int|undefined}    cookieInfo.idUsuario   O idUsuario do Cordilheira
 * @property {string|undefined} cookieInfo.userName    O nome do usuário autenticado
 *
 * @property   {function}         logout                 Desloga o usuário do Sistema
 */

/**
 * Constrói um objeto de usuário a partir da leitura dos Cookies
 * @return {User} Retorna o objeto do usuário
 */
export default function userFactory() {
    const cookies = Cookies.get();

    return {
        token: cookies.MRE_AT,
        cookieInfo: cookies.MRE_USER ? Cookies.getJSON('MRE_USER') : {},
        logout: function() {
            const endpoints = resources;

            const cookieOptions = {
                domain: endpoints.commonPrefix,
                path: '/'
            };

            Cookies.remove('MRE_AT', cookieOptions);
            Cookies.remove('MRE_USER', cookieOptions);

            window.location.href = resources.cordilheira + 'sair?redirectUrl=' + encodeURIComponent(window.location.href);
        }
    };
}
