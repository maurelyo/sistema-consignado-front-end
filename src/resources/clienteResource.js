import axios from 'axios';

export default class clienteResource {
    constructor(url) {
        this.url = url;
    }

    fetch(id, query = {}) {
        return axios.get(`${this.url}/${id}`, {params: query});
    }

    fetchAll(query = {}) {
        return axios.get(this.url, {params: query});
    }

    create(data = {}, query = {}) {
        return axios.post(this.url, data, {params: query});
    }

    patch(id, data = {}, query = {}) {
        return axios.patch(`${this.url}/${id}`, data, {params: query});
    }

    put(id, data = {}, query = {}) {
        return axios.put(`${this.url}/${id}`, data, {params: query});
    }

    remove(id, data = {}, query = {}) {
        return axios({
            method: 'delete',
            url: `${this.url}/${id}`,
            data: data,
            params: query
        });
    }

    deleteList(data = {}, query = {}) {
        return axios({
            method: 'delete',
            url: this.url,
            data: data,
            params: query
        });
    }

    patchList(data = {}, query = {}) {
        return axios({
            method: 'patch',
            url: this.url,
            data: data,
            params: query
        });
    }

    fetchAllTelefone(id, query = {}) {
        return axios.get(`${this.url}/${id}/telefone`, {params: query});
    }

    createTelefone(id, data = {}, query = {}) {
        return axios.post(`${this.url}/${id}/telefone`, data, {params: query});
    }

    fetchAllEmail(id, query = {}) {
        return axios.get(`${this.url}/${id}/email`, {params: query});
    }

    createEmail(id, data = {}, query = {}) {
        return axios.post(`${this.url}/${id}/email`, data, {params: query});
    }

    fetchAllEndereco(id, query = {}) {
        return axios.get(`${this.url}/${id}/endereco`, {params: query});
    }

    createEndereco(id, data = {}, query = {}) {
        return axios.post(`${this.url}/${id}/endereco`, data, {params: query});
    }
}
