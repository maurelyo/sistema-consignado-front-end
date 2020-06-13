import axios from 'axios';

export default class contatoResource {
    constructor(url) {
        this.url = url;
    }

    removeTelefone(id, data = {}, query = {}) {
        return axios({
            method: 'delete',
            url: `${this.url}/telefone/${id}`,
            data: data,
            params: query
        });
    }

    putTelefone(id, data = {}, query = {}) {
        return axios.put(`${this.url}/telefone/${id}`, data, {params: query});
    }

    fetchAllTipoTelefone(id, query = {}) {
        return axios.get(`${this.url}/tipo-telefone`, {params: query});
    }

    removeEmail(id, data = {}, query = {}) {
        return axios({
            method: 'delete',
            url: `${this.url}/email/${id}`,
            data: data,
            params: query
        });
    }

    putEmail(id, data = {}, query = {}) {
        return axios.put(`${this.url}/email/${id}`, data, {params: query});
    }

    fetchAllTipoEmail(id, query = {}) {
        return axios.get(`${this.url}/tipo-email`, {params: query});
    }
}
