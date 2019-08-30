import * as types from './mutation-types'
import get from '@/resources/index'
import cookies from 'vue-cookies'
import util from '@/utils/get-message'
import {userFactory} from "../../../plugins/auth";

const carteiraClienteResource = get('carteira-cliente');
const carteiraResource = get('carteira');

export default {
    async fetchAllCarteira() {
        if (cookies.get('LIENCE_CARTEIRA')) {
            return Promise.resolve();
        }
        return carteiraResource.fetchAll().then((response) => {
            if (response.data.data.length === 0 ||
                !response.data.data[0].id_carteira
            ) {
                Promise.reject('Nenhuma carteira cadastrada para o funcionário');
            }
            userFactory().setCarteira(response.data.data[0].id_carteira);
        });
    },
    async fetchAll({dispatch, commit}) {
        await dispatch('fetchAllCarteira');
        carteiraClienteResource.fetchAll(cookies.get('LIENCE_CARTEIRA')).then(response => {
            commit(types.FETCH_ALL_SUCCESS, response.data.data);
        }).catch(error => {
            util.getMessage(error);
        });
    },
    fetchAllTelefone({commit}, idCliente) {
        commit({
            type: types.FETCH_ALL_TELEFONE_SUCCESS,
            idCliente,
            lista: [
                {
                    "id_telefone": "cd676cd9-7b60-4504-a7cf-484819d75611",
                    "id_tipo_telefone": 1,
                    "no_tipo_telefone": "Celular",
                    "id_ddi": 1,
                    "co_ddi": 55,
                    "nu_telefone": '61984940134',
                    // "dt_alteracao": moment(),
                },
                // {
                //     "id_telefone": "cd676cd9-7b60-4504-a7cf-484819d75610",
                //     "id_tipo_telefone": 1,
                //     "no_tipo_telefone": "Celular",
                //     "id_ddi": 1,
                //     "co_ddi": 55,
                //     "nu_telefone": '61984940134',
                //     // "dt_alteracao": moment(),
                // },
            ]
        });
    },
    fetchAllEmail({commit}, idCliente) {
        commit({
            type: types.FETCH_ALL_EMAIL_SUCCESS,
            idCliente,
            lista: [
                {
                    "id_email": "cd676cd9-7b60-4504-a7cf-484819d75611",
                    "id_tipo_email": 1,
                    "no_tipo_email": "Principal",
                    "ds_email": "aurelyo.web@gmail.com",
                },
                // {
                //     "id_telefone": "cd676cd9-7b60-4504-a7cf-484819d75610",
                //     "id_tipo_telefone": 1,
                //     "no_tipo_telefone": "Celular",
                //     "id_ddi": 1,
                //     "co_ddi": 55,
                //     "nu_telefone": '61984940134',
                //     // "dt_alteracao": moment(),
                // },
            ]
        });
    },
    fetchAllEndereco({commit}, idCliente) {
        commit({
            type: types.FETCH_ALL_ENDERECO_SUCCESS,
            idCliente,
            lista: [
                {
                    "id_endereco": "cd676cd9-7b60-4504-a7cf-484819d75611",
                    "id_tipo_endereco": 1,
                    "no_tipo_endereco": "Trabalho",
                    "id_unidade_federativa": 3,
                    "sg_unidade_federativa": "DF",
                    "co_cep": "71906-500",
                    "ds_logradouro": "Av. Parque Águas Claras LT 695/755 BLOCO A",
                    "co_numero": "108 A",
                    "no_cidade": "Brasília",
                    "no_bairro": "Norte (Aguas Claras)",
                    "ds_referencia": "Residencial Siena",
                },
                // {
                //     "id_telefone": "cd676cd9-7b60-4504-a7cf-484819d75610",
                //     "id_tipo_telefone": 1,
                //     "no_tipo_telefone": "Celular",
                //     "id_ddi": 1,
                //     "co_ddi": 55,
                //     "nu_telefone": '61984940134',
                //     // "dt_alteracao": moment(),
                // },
            ]
        });
    }
};