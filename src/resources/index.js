import baseResource from './baseResource';
import carteiraClienteResource from './carteiraClienteResource';

import endpoints from '@/endpoints.env';

const instances = {};

const appResources = {
    carteira: () => {
        return new baseResource(`${endpoints.resources.api}apolo/carteira`);
    },
    'carteira-cliente': () => {
        return new carteiraClienteResource(`${endpoints.resources.api}apolo/carteira`);
    },
};

export default function get(name) {

    if(!instances[name]){
        instances[name] = appResources[name]();
    }

    return instances[name];
}
