const getMessage = (error, defaultMessage = 'Ops! Algo saiu errado') => {
    if (error && error.response && error.response.data && error.response.data.detail) {
        defaultMessage = error.response.data.detail;
    }
    return defaultMessage;
    // console.error(defaultMessage);
};

const getColor = (noAtendimentoSituacao) => {
    let color = 'grey darken-1';

    if (noAtendimentoSituacao) {
        switch (noAtendimentoSituacao.toLowerCase()) {
            case 'interessado':
                color = 'success darken-1';
                break;
            case 'fechado':
                color = 'tertiary lighten-5';
                break;
            case 'agendado':
                color = 'success darken-1';
                break;
            case 'ausente':
                color = 'warning';
                break;
            case 'idoso':
                color = 'accent lighten-3';
                break;
            case 'inadimplente':
                color = 'accent lighten-3';
                break;
            case 'sem interesse':
                color = 'accent lighten-3';
                break;
            case 'sem contato':
                color = 'accent lighten-3';
                break;
            case 'sem possibilidade':
                color = 'accent lighten-3';
                break;
        }
    }
    return color;
};

const sanitizeTelefone = (strTelefoneComMascara) => {
    if (strTelefoneComMascara) {
        return strTelefoneComMascara.replace(/\D/g,'');
    }
};

const parseDate = (date) => {
    if (!date) return null;

    const [month, day, year] = date.split('/')
    return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`
};

const rulesValidationForm = {
    required: value => !!value || 'Obrigatório.',
    email: value => {
        const pattern = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
        return pattern.test(value) || 'E-mail inválido.'
    },
};

const formatCpf = (cpf) => {
    if (!cpf) return null;
    //retira os caracteres indesejados...
    cpf = cpf.replace(/[^\d]/g, "");

    //realizar a formatação...
    return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
};

const formatPhone = (tel) => {
    if (!tel) return null;
    //retira os caracteres indesejados...
    tel = tel.replace(/[^\d]/g, "");

    //realizar a formatação...
    return tel.replace(/(\d{2})(\d{0,10})(\d{4})/, "($1) $2-$3");
};

const formatCep = (cep) => {
    if (!cep) return null;
    //retira os caracteres indesejados...
    cep = cep.replace(/[^\d]/g, "");

    //realizar a formatação...
    return cep.replace(/(\d{5})(\d{3})/, "$1-$2");
};

export { getMessage, getColor, parseDate, sanitizeTelefone, rulesValidationForm, formatCpf, formatPhone, formatCep };