import url from 'url';
import userFactory from './userFactory';
import resources from '@/endpoints.env';

/**
 * Endpoints utilizados nos sistemas
 * @type {resources}
 */
const endpoints = resources.resources,

    /**
     * Lista de subdomínios aceitos dentro de *.lience.com.br
     * @type {string[]}
     */
    acceptEndpoints = ['api'],

    /**
     * Lista de Hosts (dominio+porta) aceitos pelo interceptor
     * @type {string[]}
     */
    acceptHosts = ['localhost:8080'];

/*
 * preenche a lista de Hosts (dominio+porta) aceitos pelo interceptor
 */
for (let i = 0; i < acceptEndpoints.length; i++) {

    // Varre somente os dominios necessários
    if (acceptEndpoints[i] in endpoints) {
        let endpoint = endpoints[acceptEndpoints[i]];

        // Caso o endpoint comece com "//", insere o protocolo antes
        endpoint = fixDoubleSlashPrefix(endpoint);

        let parsed = url.parse(endpoint);

        if (parsed && parsed.host) {
            acceptHosts.push(parsed.host);
        }
    }
}

function fixDoubleSlashPrefix(url) {
    const doubleSlashRegex = /^\/\//;

    // Caso o endpoint comece com "//", insere o protocolo antes
    if (doubleSlashRegex.test(url)) {
        url = (document.location.protocol || 'http') + url;
    }

    return url;
}

/**
 * Axios Request Interceptor
 * @param {object} config Objeto de configuração de Request do Axios
 *
 */
export function requestInterceptor(config) {
    const user = userFactory();
    const parsedUrl = url.parse(fixDoubleSlashPrefix(config.url));

    // Caso a requisição seja feita para um "Host válido para o LIENCE", insere o token do usuário
    if (acceptHosts.indexOf(parsedUrl.host) !== -1) {
        config.headers.Authorization = user.token;
    }

    console.log(config);
    return config;
}

/**
 * Axios Response Interceptor
 * @param {Error} error
 * @param {object} error.config
 * @param {XMLHttpRequest} error.request
 * @param {object} error.response
 * @see axios/lib/core/createError.js
 */
export function responseErrorInterceptor(error) {
    const user = userFactory();
    const parsedUrl = url.parse(fixDoubleSlashPrefix(error.config.url));
    /*
      * Caso a requisição tenha sido feita para um "Host válido para a LIENCE",
      * trata o erro dentro das regras de negócio
      */
    if (acceptHosts.indexOf(parsedUrl.host) !== -1) {
        const dispatchEvents = error.config.dispatchEvents !== false;

        if (dispatchEvents) {
            // eslint-disable-next-line default-case
            switch (error.response.status) {
                case 401:
                    user.logout();
                    break;

                case 403:
                    // nothing
                    break;

                case 428:
                    if (window.location.href.indexOf(endpoints.cordilheira + 'alterar-senha') === -1) {
                        window.location.href = endpoints.cordilheira + 'alterar-senha?redirectUrl=' + encodeURIComponent(window.location.href);
                    }
                    break;
            }
        }
    }

    return Promise.reject(error);
}

/**
 *
 * @param {Axios} axios
 */
export function inject(axios) {
    axios.interceptors.request.use(requestInterceptor);
    // axios.interceptors.response.use(config => config, responseErrorInterceptor);
}
