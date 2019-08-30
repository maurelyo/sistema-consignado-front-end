export default {
    all: (state) => {
        return state.lista[0][state.key] ? state.lista : [];
    },
    getById: (state) => (id) => {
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
        return registro && registro.atendimentos ? registro.atendimentos[0] : {}
    },
};