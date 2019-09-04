const resources = {
    "default": {},
    "development": {
        "commonPrefix": ".lience.local",
        "resources": {
            "api": "//api.lience.local/",
            "bansig": "//localhost:8080/"
        }
    },
    "production": {
        "commonPrefix": ".lience.com.br",
        "resources": {
            "api": "//apolo.api.lience.com.br/",
            "bansig": "//bansig.com.br/"
        }
    }
};

module.exports = resources;