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
                co_cpf: '',
                dt_nascimento: '',
                tx_foto: null,
                dt_alteracao: null,
                id_usuario: null,
                usuario: {},
                telefones: [],
            },
        ],
        isLoading: false,
        isLoadingUsuario: false,
        isLoadingTelefone: false,
    },
};