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
                no_usuario: null,
                ds_email: null,
                id_carteira: null,
                nu_telefone: null,
            },
        ],
        funcionarioGravar: {
            id_funcionario: '',
            no_funcionario: '',
            dt_nascimento: '',
            tx_foto: null,
            no_usuario: null,
            ds_email: null,
            id_carteira: null,
            nu_telefone: null,
        },
        isLoading: false,
        isLoadingUsuario: false,
        isLoadingTelefone: false,
    },
};