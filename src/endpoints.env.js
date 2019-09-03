module.exports = {
    resources() {
        switch (process.env.NODE_ENV) {
            case"development":
                return {
                    "commonPrefix": ".lience.local",
                    "resources": {
                        "api": "http://api.lience.local/",
                        "dominioCliente": "http://bansig.local/",
                    }
                };
            case"production":
                return {
                    "commonPrefix": ".lience.com.br",
                    "resources": {
                        "api": "https://api.lience.com.br/",
                        "dominioCliente": "https://bansig.com.br/",
                    }
                };
            default:
                return {}
        }
    }
};