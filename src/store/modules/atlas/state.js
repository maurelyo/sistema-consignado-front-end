import actions from './actions'
import getters from './getters'
import mutations from './mutations'

export default {
    namespaced: true,
    actions,
    getters,
    mutations,
    state: {
        isLoading: false,
        constantes: {
            DS_RECURSO_AVATAR_FUNCIONARIO: 'funcionario-foto-perfil',
            DS_RECURSO_IMPORTACAO: 'importacao-cliente'
        },
    },
};