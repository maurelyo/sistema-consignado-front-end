import cookies from 'vue-cookies';
import {resources} from '@/plugins/config';

/**
 *
 * @returns {{logout: logout, cookieInfo: {}, token: *}}
 */
export default function userFactory() {

    return {
        token: cookies.get('LIENCE_AT'),
        getFuncionario: cookies.get('APOLO_FUNC'),
        cookieInfo: cookies.get('LIENCE_USER') ? cookies.get('LIENCE_USER') : {},
        logout: () => {
            const endpoints = resources;

            const cookieOptions = {
                domain: endpoints.dominioCliente,
                path: '/'
            };

            cookies.remove('LIENCE_AT', cookieOptions);
            cookies.remove('LIENCE_USER', cookieOptions);
            cookies.remove('APOLO_CART', cookieOptions);
            cookies.remove('APOLO_FUNC', cookieOptions);

            window.location.href = resources.dominioCliente + 'login';
        },
        setCarteira: (idCarteira) => {
            cookies.set('APOLO_CART', idCarteira)
        },
        setFuncionario: (idFuncionario) => {
            cookies.set('APOLO_FUNC', idFuncionario)
        },
        setToken: (strToken) => {
            cookies.set('LIENCE_AT', 'Bearer ' + strToken)
        },
        setUser: (object) => {
            cookies.set('LIENCE_USER', object)
        }
    };
}
