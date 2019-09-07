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
                id_usuario: null,
                usuario: {},
                telefones: [],
                id_carteira: null
            },
        ],
        funcionarioGravar: {
            id_funcionario: '',
            no_funcionario: '',
            dt_nascimento: '',
            tx_foto: null,
            usuario: {},
            telefones: [],
            id_carteira: null
        },
        isLoading: false,
        isLoadingUsuario: false,
        isLoadingTelefone: false,
    },
};