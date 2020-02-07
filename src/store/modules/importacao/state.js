import actions from './actions'
import getters from './getters'
import mutations from './mutations'

export default {
    namespaced: true,
    actions,
    getters,
    mutations,
    state: {
        key: 'id_importacao',
        lista: [
            {
                id_importacao: '',
                no_importacao: '',
                ds_cabecalho: '',
                in_permite_idoso: null,
                in_importar_telefone: null,
                in_importar_email: null,
                in_importar_endereco: null,
                qt_sucesso: null,
                qt_falha: null,
                dt_cadastro: null,
                dt_alteracao: null,
                id_usuario: null
            },
        ],
        isLoading: false,
    },
};