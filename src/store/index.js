import Vue from 'vue'
import Vuex from 'vuex'
import carteiraCliente from '@/store/modules/carteira-cliente/state'
import atendimento from '@/store/modules/atendimento/state'
import atlas from '@/store/modules/atlas/state'
import funcionario from '@/store/modules/funcionario/state'
import importacao from '@/store/modules/importacao/state'
import toast from '@/plugins/toast/store/state'
import acl from '@/plugins/acl/store/state'

Vue.use(Vuex);

export default new Vuex.Store({
    strict: process.env.NODE_ENV !== 'production',
    modules: {
        toast,
        acl,
        carteiraCliente,
        atendimento,
        atlas,
        funcionario,
        importacao,
    },
})
