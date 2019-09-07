import axios from 'axios';

export default class funcionarioResource {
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

    fetchUsuario(id, query = {}) {
        return axios.get(`${this.url}/${id}/usuario`, {params: query});
    }

    createUsuario(id, data = {}, query = {}) {
        return axios.post(`${this.url}/${id}/usuario`, data,{params: query});
    }

    putUsuario(id, data = {}, query = {}) {
        return axios.put(`${this.url}/${id}/usuario`, data, {params: query});
    }
}
