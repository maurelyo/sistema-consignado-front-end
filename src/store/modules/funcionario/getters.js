export default {
    isLoading: (state) => {
        return state.isLoading;
    },
    all: (state) => {
        return state.lista[0][state.key] ? state.lista : [];
    },
    getFuncionarioById: (state) => (id) => {
        return state.lista.find(registro => registro[state.key] === id)
    },
};