const getMessage = (error, defaultMessage = 'Ops! Algo saiu errado') => {
    if (error && error.response && error.response.data && error.response.data.detail) {
        defaultMessage = error.response.data.detail;
    }
    return defaultMessage;
    // console.error(defaultMessage);
};

const getColor = (noAtendimentoSituacao) => {
    let color = 'grey darken-3';

    if (noAtendimentoSituacao) {
        switch (noAtendimentoSituacao.toLowerCase()) {
            case 'interessado':
                color = 'success';
                break;
            case 'agendado':
                color = 'info';
                break;
            case 'ausente':
                color = 'warning';
                break;
            case 'sem interesse':
                color = 'error';
                break;
            case 'inadimplente':
                color = 'error';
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
    //retira os caracteres indesejados...
    cpf = cpf.replace(/[^\d]/g, "");

    //realizar a formatação...
    return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
};

const formatPhone = (tel) => {
    //retira os caracteres indesejados...
    tel = tel.replace(/[^\d]/g, "");

    //realizar a formatação...
    return tel.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
};

export { getMessage, getColor, parseDate, sanitizeTelefone, rulesValidationForm, formatCpf, formatPhone };