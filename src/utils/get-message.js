export default {
    getMessage: function (error, defaultMessage = 'Ops! Algo saiu errado') {
        console.log(123);
        if (error && error.detail) {
            defaultMessage = error.detail;
        }
        console.log(defaultMessage);
    }
}