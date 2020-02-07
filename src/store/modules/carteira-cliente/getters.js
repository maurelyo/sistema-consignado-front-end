export default {
    isLoading: (state) => {
        return state.isLoading;
    },
    isLoadingTelefone: (state) => {
        return state.isLoadingTelefone;
    },
    isLoadingEmail: (state) => {
        return state.isLoadingEmail;
    },
    isLoadingEndereco: (state) => {
        return state.isLoadingEndereco;
    },
    isLoadingAtendimento: (state) => {
        return state.isLoadingAtendimento;
    },
    all: (state) => {
        return state.lista[0] && state.lista[0][state.key] ? state.lista : [];
    },
    getClienteById: (state) => (id) => {
        return state.lista.find(registro => registro[state.key] === id)
    },
    allTelefone: (state) => (id) => {
        let registro = state.lista.find(registro => registro[state.key] === id);
        return registro && registro.telefones ? registro.telefones : []
    },
    allEmail: (state) => (id) => {
        let registro = state.lista.find(registro => registro[state.key] === id);
        return registro && registro.emails ? registro.emails : []
    },
    allEndereco: (state) => (id) => {
        let registro = state.lista.find(registro => registro[state.key] === id);
        return registro && registro.enderecos ? registro.enderecos : []
    },
    allAtendimento: (state) => (id) => {
        let registro = state.lista.find(registro => registro[state.key] === id);
        return registro && registro.atendimentos ? registro.atendimentos : []
    },
    getUltimoAtendimento: (state) => (id) => {
        let registro = state.lista.find(registro => registro[state.key] === id);
        return registro && registro.atendimentos ? registro.atendimentos[0] : null;
    },
    getIdFuncionarioLogado: (state) => {
        return state.idFuncionarioLogado
    },
    getClienteProxAtendimento: (state) => {
        return state.idClienteProxAtendimento;
    }
};