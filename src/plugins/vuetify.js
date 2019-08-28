import Vue from 'vue';
import Vuetify from 'vuetify/lib';
import pt from 'vuetify/es5/locale/pt';

Vue.use(Vuetify);

export default new Vuetify({
    lang: {
        locales: {pt},
        current: 'pt',
    },
    icons: {
        iconfont: 'mdi',
    },
    theme: {
        themes: {
            light: {
                primary: '#0b1f82',
                secondary: '#ea1e63',
                tertiary: '#3b5998',
                accent: '#d36a67',
                error: '#fa5555',
                info: '#00bcd4',
                success: '#8ac44a',
                warning: '#f57c00',
                grey: '#ddd',
            },
        },
    },
});
