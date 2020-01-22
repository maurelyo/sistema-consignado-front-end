export default {
    isLoading: (state) => {
        return state.isLoading;
    },
    all: (state) => {
        return state.lista[0] && state.lista[0][state.key] ? state.lista : [];
    },
    getFuncionarioById: (state) => (id) => {
        return state.lista.find(registro => registro[state.key] === id)
    },
    allPerfil: (state) => {
        return state.listaPerfil.map(perfil => {
            return {value: perfil.id, text: perfil.name}
        })
    },
    isLoadingPerfil: (state) => {
        return state.isLoadingPerfil;
    },
};