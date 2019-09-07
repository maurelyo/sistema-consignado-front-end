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
    firstTelefone: (state) => (id) => {
        let registro = state.lista.find(registro => registro[state.key] === id);
        return registro && registro.telefones ? registro.telefones[0] : null
    },
    getUsuario: (state) => (id) => {
        let registro = state.lista.find(registro => registro[state.key] === id);
        return registro && registro.usuario ? registro.usuario : null
    },
    getFuncionarioGravar: (state) => {
        return state.funcionarioGravar
    },
};