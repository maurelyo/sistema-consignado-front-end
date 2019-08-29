const resources = {
    "default": {},
    "local": {
        "commonPrefix": ".lience.local",
        "resources": {
            "api": "http://api.lience.local/",
            "dominioCliente": "http://bansig.local/",
        }
    },
    "development": {
        "commonPrefix": ".lience.local",
        "resources": {
            "api": "http://api.lience.local/",
            "dominioCliente": "http://bansig.local/",
        }
    },
    "production": {
        "commonPrefix": ".lience.com.br",
        "resources": {
            "api": "https://api.lience.com.br/",
            "dominioCliente": "https://bansig.com.br/",
        }
    },
};

export default resources[process.env.NODE_ENV];