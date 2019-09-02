import actions from './actions'
import getters from './getters'
import mutations from './mutations'

export default {
    namespaced: true,
    actions,
    getters,
    mutations,
    state: {
        key: 'id_atendimento',
        atendimento: {
            id_cliente: '',
            id_atendimento_situacao: '',
            id_funcionario: '',
            dt_atendimento: null,
            dt_retorno: null,
            ds_observacao: '',
        },
        listaSituacao: [],
        isLoading: false,
        isLoadingSituacao: false,
        constantes: {
            NO_ATENDIMENTO_SITUACAO_AGENDADO: 'agendado'
        }
    },
};