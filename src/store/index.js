import Vue from 'vue'
import Vuex, { mapGetters } from 'vuex'
import atendimento from './modules/atendimento'
import CarteiraCliente from './modules/carteira-cliente'
import actions from './actions'
import mutations from './mutations'

Vue.use(Vuex);

export default new Vuex.Store({
    strict: process.env.NODE_ENV !== 'production',
    mutations,
    actions,
    modules: {
        atendimento,
        CarteiraCliente,
    },
    // getters: {
    //     ...mapGetters({
    //         teste: 'getTodoById',
    //         // 'getTodoById'
    //     })
    // }

})
