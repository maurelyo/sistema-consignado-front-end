export default {
    isLoading: (state) => {
        return state.isLoading;
    },
    isLoadingTelefone: (state) => {
        return state.isLoadingTelefone;
    },
    isLoadingUsuario: (state) => {
        return state.isLoadingUsuario;
    },
    all: (state) => {
        return state.lista[0][state.key] ? state.lista : [];
    },
    getFuncionarioById: (state) => (id) => {
        return state.lista.find(registro => registro[state.key] === id)
    },
    getFuncionarioGravar: (state) => {
        return state.funcionarioGravar
    },
};