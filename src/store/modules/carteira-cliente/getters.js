export default {
    all: (state) => {
        return state.lista
    },
    getById: (state) => (id) => {
        console.log(id);
        return state.lista.find(registro => registro[state.key] === id)
    },
    allContato: (state) => (id) => {
        let registro = state.lista.find(registro => registro[state.key] === id);
        return registro ? registro.contato : null
    },
    allEndereco: (state) => (id) => {
        let registro = state.lista.find(registro => registro[state.key] === id);
        return registro ? registro.endereco : null
    },
    allAtendimento: (state) => (id) => {
        let registro = state.lista.find(registro => registro[state.key] === id);
        return registro ? registro.atendimento : null
    },
    getUltimoAtendimento: (state) => (id) => {
        let registro = state.lista.find(registro => registro[state.key] === id);
        return registro ? registro.atendimento[0] : null
    },
};