const resources = {
    "default": {},
    "development": {
        "commonPrefix": ".lience.local",
        "resources": {
            "api": "//apolo.api.lience.local/",
            "dominioCliente": "//localhost:8080/"
        }
    },
    "production": {
        "commonPrefix": ".lience.com.br",
        "resources": {
            "api": "//apolo.api.lience.com.br/",
            "dominioCliente": "//apolo.lience.com.br/"
        }
    }
};

module.exports = resources;