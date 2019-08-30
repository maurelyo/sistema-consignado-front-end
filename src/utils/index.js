const getMessage = (error, defaultMessage = 'Ops! Algo saiu errado') => {
    if (error && error.detail) {
        defaultMessage = error.detail;
    }
    console.error(defaultMessage);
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

export { getMessage };
export { getColor };