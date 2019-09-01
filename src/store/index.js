import Vue from 'vue'
import Vuex from 'vuex'
import carteiraCliente from '@/store/modules/carteira-cliente/state'
import atendimento from '@/store/modules/atendimento/state'

Vue.use(Vuex);

export default new Vuex.Store({
    strict: process.env.NODE_ENV !== 'production',
    modules: {
        carteiraCliente,
        atendimento,
    },
})
