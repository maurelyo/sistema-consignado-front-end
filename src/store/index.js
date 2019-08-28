import Vue from 'vue'
import Vuex from 'vuex'
import CarteiraCliente from './modules/carteira-cliente'
import actions from './actions'
import mutations from './mutations'

Vue.use(Vuex);

export default new Vuex.Store({
    strict: process.env.NODE_ENV !== 'production',
    mutations,
    actions,
    modules: {
        CarteiraCliente,
    },
    // getters: {
    //     ...mapGetters({
    //         teste: 'getTodoById',
    //         // 'getTodoById'
    //     })
    // }
})
