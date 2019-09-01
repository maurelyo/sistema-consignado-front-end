import axios from 'axios';

export default class apoloResource {
    constructor(url) {
        this.url = url;
    }

    fetchAllCarteira(query = {}) {
        return axios.get(`${this.url}/carteira`, {params: query});
    }

    fetchAllCarteiraCliente(id, query = {}) {
        return axios.get(`${this.url}/carteira/${id}/cliente`, {params: query});
    }
}
