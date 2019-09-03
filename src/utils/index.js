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
            case 'fechado':
                color = 'green';
                break;
            case 'agendado':
                color = 'orange';
                break;
        }
    }
    return color;
};

const parseDate = (date) => {
    if (!date) return null

    const [month, day, year] = date.split('/')
    return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`
};

export { getMessage, getColor, parseDate };