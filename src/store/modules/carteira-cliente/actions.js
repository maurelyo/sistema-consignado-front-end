import * as types from './mutation-types'
import get from '@/resources/index'
import moment from 'vue-moment'

const carteiraClienteResource = get('carteira-cliente');
const carteiraResource = get('carteira');

export default {
    fetchAll({commit}) {
        commit(types.FETCH_ALL_SUCCESS, [
            {
                "id_cliente": "cd676cd9-7b60-4504-a7cf-484819d75611",
                "no_cliente": "Marco Aurélyo Santos Borchardt2",
                "co_cpf": "03253926176",
                "dt_nascimento": "1990-03-02",
                "no_atendimento_situacao": 'Agendado',
                "in_encerra_atendimento": null,
                "dt_alteracao": null
            },
            {
                "id_cliente": "fbca7355-e051-4677-9996-edc824914f7d",
                "no_cliente": "Marco Aurélyo",
                "co_cpf": "03128664102",
                "dt_nascimento": "1989-07-01",
                "no_atendimento_situacao": 'Fechado',
                "in_encerra_atendimento": true,
                "dt_alteracao": null
            }
        ]);
        // console.log(carteiraResource);
        // carteiraResource.fetchAll().then((response) => {
        //     console.log(response);
        // }).catch();
        // let authorization = 'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImp0aSI6IjhjY2I4NzFjMGVkMDIwM2RiNDhiNWYxMTczNGM0ZDU5YjdmYmViNDUyNmYxOTdhZDY1ODEwMTA5MDNmYjJhMmUyYmExMmFhNDg1YmQxODI1In0.eyJhdWQiOiI0IiwianRpIjoiOGNjYjg3MWMwZWQwMjAzZGI0OGI1ZjExNzM0YzRkNTliN2ZiZWI0NTI2ZjE5N2FkNjU4MTAxMDkwM2ZiMmEyZTJiYTEyYWE0ODViZDE4MjUiLCJpYXQiOjE1NjQ5NDc3NzksIm5iZiI6MTU2NDk0Nzc3OSwiZXhwIjoxNTk2NTcwMTc5LCJzdWIiOiIyIiwic2NvcGVzIjpbXX0.OPPx2bZ6Gpguhc_zuww3qXSgDoQwdwxcdd3n0MLPN9R8jhB74tzUvSAWXW3C1gdu0mQy0eBoc1htYEasrMDZMwONPBlZ620hw0A-39qEBt-PHXa4UprM9_yCc-bfEzZYaxzQybDN829yZUPVMfk4EW4CicsR9sBBhetThKq7ThbH7K7RIFYLE33kjqkiI6n4njRlg9_86EsUstZV3ia2PJSbepC75IsLj3ZaM_bQH40e8O2ntn8JGbljLlHt2NCCrScPs5Ezmx_JY7mXGSLr5xP6VnsazPmWZ7kxgldCPzINPZEf01gecFfgA_gaZ-d44gut-7CcZAgV7wf6jz-UGw6PeY_NWSCfI-2C2aOMv7qvdIVXfdPHLnOUsR6pGaWjlhCTY8f8eNPlmzZPEp2gQu8Nah7-wN-Jt2TYLoHEvjQdSVNVaGGqP0PGbYvDf90GkNRk7oYB-YjjfRNx2X5A7rwDtTUwQjJvg_DcrNQ-EiK_XYzPdeiYWoTD1OmA44nICserNi2oXj2PZLGeH_U2RPNGd1pEkqinNlH-DdNPnRhvzj52wZmXhYoiFiVniXEWOzPpwzMwKuIRbFgamMBBsT9UOOdkbLUYrIB-CTL9hysFyqInZSLhEmaXp9uWNJbsLaPZ5PLsZ57TotCkwRlpnB7_uMi8cVpixwu8XJsE4iE';
        // // axios.defaults.headers.
        // axios
        //     .get('http://api.lience.local/apolo/carteira/53aced20-c200-11e9-a94e-9933fbed1ec7/cliente',
        //         {
        //             method: 'GET',
        //             // mode: 'no-cors',
        //             headers: {
        //                 'Access-Control-Allow-Origin': '*',
        //                 'Content-Type': 'application/json',
        //                 authorization
        //             },
        //             // withCredentials: true,
        //             // credentials: 'same-origin',
        //         })
        //     .then(response => {
        //         console.log(response);
        //         this.info = response.data.bpi
        //     })
        //     .catch(error => {
        //         console.log(error)
        //         this.errored = true
        //     })
        //     .finally(() => this.loading = false)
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