import baseResource from './baseResource';
import {resources} from '@/endpoints.env';
const instances = {};

const appResources = {
    pessoa: () => {
        return new baseResource(`${resources.buster}arcos/pessoa`);
    },
    'posto-servico-consular': () => {
        return new baseResource(`${resources.buster}arcos/posto-servico-consular`);
    },
};

export default function get(name) {

    if(!instances[name]){
        instances[name] = appResources[name]();
    }

    return instances[name];
}
