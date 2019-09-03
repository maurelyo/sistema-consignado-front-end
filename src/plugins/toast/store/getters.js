export default {
    getLista: (state) => {
        return state.lista;
    },
    getUltimoToast: (state) => {
        return state.lista[state.lista.length - 1];
    },
};