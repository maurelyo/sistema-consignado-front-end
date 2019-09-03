import baseResource from './baseResource';
import apoloResource from './apoloResource';
import clienteResource from './clienteResource';
import {resources} from '@/endpoints.env';

const instances = {};
const endpoints = resources().resources;

const appResources = {
    apolo: () => {
        return new apoloResource(`${endpoints.api}apolo`);
    },
    cliente: () => {
        return new clienteResource(`${endpoints.api}cliente`);
    },
    atendimento: () => {
        return new baseResource(`${endpoints.api}atendimento`);
    },
    'atendimento-situacao': () => {
        return new baseResource(`${endpoints.api}atendimento-situacao`);
    },
    funcionario: () => {
        return new baseResource(`${endpoints.api}funcionario`);
    },
};

export default function get(name) {

    if(!instances[name]){
        instances[name] = appResources[name]();
    }

    return instances[name];
}
