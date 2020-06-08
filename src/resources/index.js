import baseResource from './baseResource';
import apoloResource from './apoloResource';
import clienteResource from './clienteResource';
import funcionarioResource from './funcionarioResource';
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
    telefone: () => {
        return new baseResource(`${endpoints.api}contato/telefone`);
    },
    email: () => {
        return new baseResource(`${endpoints.api}contato/email`);
    },
    endereco: () => {
        return new baseResource(`${endpoints.api}endereco`);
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
};

export default function get(name) {

    if(!instances[name]){
        instances[name] = appResources[name]();
    }

    return instances[name];
}
