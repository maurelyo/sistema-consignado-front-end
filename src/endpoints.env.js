const resources = {
    "default": {},
    "local": {
        "commonPrefix": ".local.itamaraty.local",
        "resources": {
            "buster": "http://buster.local.itamaraty.local/",
            "buzz": "http://buzz.local.itamaraty.local/",
            "cgpc": "http://cgpc.local.itamaraty.local/",
            "cordilheira": "http://cordilheira.local.itamaraty.local/",
            "diplopedia": "https://diplopedia.desenv.itamaraty.local/",
            "edocs": "http://edocs.local.itamaraty.local/",
            "intratec": "http://intratec.local.itamaraty.local/",
            "jessie": "https://jessie.local.itamaraty.local:3020/",
            "teclas": "http://teclas.local.itamaraty.local/",
            "woody": "http://jessie.local.itamaraty.local:3010/"
        }
    },
    "development": {
        "commonPrefix": ".desenv.itamaraty.local",
        "resources": {
            "buster": "https://buster.desenv.itamaraty.local/",
            "buzz": "https://buzz.desenv.itamaraty.local/",
            "cgpc": "https://cgpc.desenv.itamaraty.local/",
            "cordilheira": "https://cordilheira.desenv.itamaraty.local/",
            "diplopedia": "https://diplopedia.desenv.itamaraty.local/",
            "edocs": "https://edocs.desenv.itamaraty.local/",
            "intratec": "https://intratec.desenv.itamaraty.local/",
            "jessie": "https://jessie2.desenv.itamaraty.local/",
            "teclas": "https://teclas.desenv.itamaraty.local/",
            "woody": "https://woody2.desenv.itamaraty.local/"
        }
    },
    "production": {
        "commonPrefix": ".itamaraty.gov.br",
        "resources": {
            "buster": "https://buster.itamaraty.gov.br/",
            "buzz": "https://buzz.itamaraty.gov.br/",
            "cgpc": "https://producaoconsular.itamaraty.gov.br/",
            "cordilheira": "https://cordilheira.itamaraty.gov.br/",
            "diplopedia": "https://diplopedia.itamaraty.gov.br/",
            "edocs": "https://edocs.itamaraty.gov.br/",
            "intratec": "https://intratec.itamaraty.gov.br/",
            "jessie": "https://jessie2.itamaraty.gov.br/",
            "teclas": "https://teclas.itamaraty.gov.br/",
            "woody": "https://woody2.itamaraty.gov.br/"
        }
    },
};

module.exports = resources;