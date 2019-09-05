import cookies from 'vue-cookies';
import {resources} from '@/plugins/config';

/**
 *
 * @returns {{logout: logout, cookieInfo: {}, token: *}}
 */
export default function userFactory() {

    return {
        token: cookies.get('LIENCE_AT'),
        cookieInfo: cookies.get('LIENCE_USER') ? cookies.get('LIENCE_USER') : {},
        logout: () => {
            const endpoints = resources;

            const cookieOptions = {
                domain: endpoints.dominioCliente,
                path: '/'
            };

            cookies.remove('LIENCE_AT', cookieOptions);
            cookies.remove('LIENCE_USER', cookieOptions);
            cookies.remove('LIENCE_CARTEIRA', cookieOptions);

            window.location.href = resources.dominioCliente + 'login';
        },
        setCarteira: (idCarteira) => {
            cookies.set('LIENCE_CARTEIRA', idCarteira)
        },
        setToken: (strToken) => {
            cookies.set('LIENCE_AT', 'Bearer ' + strToken)
        }
    };
}
