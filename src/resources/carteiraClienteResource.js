import axios from 'axios';

export default class baseResource {
    constructor(url) {
        this.url = url;
    }

    fetchAll(id, query = {}) {
        return axios.get(`${this.url}/${id}/cliente`, {params: query});
    }
}
