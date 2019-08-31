import baseResource from './baseResource';
import apoloResource from './apoloResource';
import clienteResource from './clienteResource';

import endpoints from '@/endpoints.env';

const instances = {};

const appResources = {
    apolo: () => {
        return new apoloResource(`${endpoints.resources.api}apolo/`);
    },
    cliente: () => {
        return new clienteResource(`${endpoints.resources.api}cliente/`);
    },
    atendimento: () => {
        return new baseResource(`${endpoints.resources.api}atendimento/`);
    },
    'atendimento-situacao': () => {
        return new baseResource(`${endpoints.resources.api}atendimento-situacao/`);
    },
    funcionario: () => {
        return new baseResource(`${endpoints.resources.api}funcionario/`);
    },
};

export default function get(name) {

    if(!instances[name]){
        instances[name] = appResources[name]();
    }

    return instances[name];
}
