import actions from './actions'
import getters from './getters'
import mutations from './mutations'

export default {
    namespaced: true,
    actions,
    getters,
    mutations,
    state: {
        key: 'id_funcionario',
        lista: [
            {
                id_funcionario: '',
                no_funcionario: '',
                dt_nascimento: '',
                tx_foto: null,
                dt_alteracao: null,
                id_carteira: null,
                telefone: {
                    id_telefone: null,
                    nu_telefone: null,
                },
                usuario: {
                    no_usuario: null,
                    ds_email: null,
                }
            },
        ],
        listaPerfil: [
            {
                "id": null,
                "name": null
            }
        ],
        isLoading: false,
        isLoadingPerfil: false,
        constantes: {
            ID_TIPO_TELEFONE_CELULAR: 1
        }
    },
};