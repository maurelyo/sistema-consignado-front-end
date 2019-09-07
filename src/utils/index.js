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
    if (!date) return null

    const [month, day, year] = date.split('/')
    return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`
};

export { getMessage, getColor, parseDate, sanitizeTelefone };