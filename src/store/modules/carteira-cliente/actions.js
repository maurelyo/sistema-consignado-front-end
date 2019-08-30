import * as types from './mutation-types'
import get from '@/resources/index'
import cookies from 'vue-cookies'
import {getMessage} from '@/utils'
import {userFactory} from "@/plugins/auth";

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
            getMessage(error);
        });
        // commit(types.FETCH_ALL_SUCCESS, [
        //     {
        //         "id_cliente": "cd676cd9-7b60-4504-a7cf-484819d75611",
        //         "no_cliente": "Marco Aurélyo Santos Borchardt2",
        //         "co_cpf": "03253926176",
        //         "dt_nascimento": "1990-03-02",
        //         "no_atendimento_situacao": 'Agendado',
        //         "in_encerra_atendimento": null,
        //         "dt_alteracao": null
        //     },
        //     {
        //         "id_cliente": "fbca7355-e051-4677-9996-edc824914f7d",
        //         "no_cliente": "Marco Aurélyo",
        //         "co_cpf": "03128664102",
        //         "dt_nascimento": "1989-07-01",
        //         "no_atendimento_situacao": 'Fechado',
        //         "in_encerra_atendimento": true,
        //         "dt_alteracao": null
        //     }
        // ]);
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
    },
    fetchAllAtendimento({commit}, idCliente) {
        commit({
            type: types.FETCH_ALL_ATENDIMENTO_SUCCESS,
            idCliente,
            lista: [
                {
                    "id_atendimento": "ff92db21-ba35-4dca-81aa-dfe9c9e0679e",
                    "id_cliente": "fbca7355-e051-4677-9996-edc824914f7d",
                    "id_atendimento_situacao": 1,
                    "no_atendimento_situacao": "Agendado",
                    "id_funcionario": "fbca7355-e051-4677-9996-edc824914f7d",
                    "no_funcionario": "Erica Hughes de Souza",
                    "dt_atendimento": new Date(),
                    "dt_retorno": new Date(),
                    "ds_observacao": 'Ficou interessado mais aindaFicou interessado mais aindaFicou interessado mais ainda',
                    "dt_alteracao": new Date(),
                },
                {
                    "id_atendimento": "76014e74-edbb-42e3-96ea-25ec6e81c559",
                    "id_cliente": "fbca7355-e051-4677-9996-edc824914f7d",
                    "id_atendimento_situacao": 1,
                    "no_atendimento_situacao": "Fechado",
                    "id_funcionario": "fbca7355-e051-4677-9996-edc824914f7d",
                    "no_funcionario": "Joana Barbosa",
                    "dt_atendimento": new Date(),
                    "dt_retorno": new Date(),
                    "ds_observacao": 'Ficou interessado',
                    "dt_alteracao": new Date(),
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