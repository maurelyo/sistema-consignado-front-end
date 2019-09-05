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
                no_atendimento_situacao: '',
                in_encerra_atendimento: null,
                dt_alteracao: null,
                telefones: [],
                emails: [],
                enderecos: [],
                atendimentos: []
            },
        ],
        isLoading: false,
        isLoadingTelefone: false,
        isLoadingEmail: false,
        isLoadingEndereco: false,
        isLoadingAtendimento: false,
    },
};