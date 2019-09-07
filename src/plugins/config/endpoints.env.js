const resources = {
    "default": {},
    "development": {
        "commonPrefix": ".lience.local",
        "resources": {
            "api": "//api.lience.local/",
            "dominioCliente": "//localhost:8080/"
        }
    },
    "production": {
        "commonPrefix": ".lience.com.br",
        "resources": {
            "api": "//apolo.api.lience.com.br/",
            "dominioCliente": "//bansig.com/"
        }
    }
};

module.exports = resources;