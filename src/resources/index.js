import baseResource from './baseResource';
import apoloResource from './apoloResource';
import clienteResource from './clienteResource';
import funcionarioResource from './funcionarioResource';
import contatoResource from './contatoResource';
import enderecoResource from './enderecoResource';
import {resources} from '@/plugins/config';

const instances = {};
const endpoints = resources;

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
        return new funcionarioResource(`${endpoints.api}funcionario`);
    },
    carteira: () => {
        return new baseResource(`${endpoints.api}apolo/carteira`);
    },
    endereco: () => {
        return new enderecoResource(`${endpoints.api}endereco`);
    },
    perfil: () => {
        return new baseResource(`${endpoints.api}role`);
    },
    atlas: () => {
        return new baseResource(`${endpoints.api}atlas/anexo`);
    },
    importacao: () => {
        return new baseResource(`${endpoints.api}importacao`);
    },
    contato: () => {
        return new contatoResource(`${endpoints.api}contato`);
    },
};

export default function get(name) {

    if(!instances[name]){
        instances[name] = appResources[name]();
    }

    return instances[name];
}
