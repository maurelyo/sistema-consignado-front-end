import axios from 'axios';

export default class enderecoResource {
    constructor(url) {
        this.url = url;
    }

    remove(id, data = {}, query = {}) {
        return axios({
            method: 'delete',
            url: `${this.url}/${id}`,
            data: data,
            params: query
        });
    }

    fetchAllTipoEndereco(id, query = {}) {
        return axios.get(`${this.url}/tipo-endereco`, {params: query});
    }

    fetchAllUF(id, query = {}) {
        return axios.get(`${this.url}/unidade-federativa`, {params: query});
    }
}
