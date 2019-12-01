import Vue from 'vue'
import App from '@/App.vue'
import router from '@/router'
import store from '@/store/index'
import vuetify from '@/plugins/vuetify'
import VueCookies from 'vue-cookies'
import VueUploadComponent from 'vue-upload-component'

import '@/plugins/auth/index'
import '@babel/polyfill'
import 'roboto-fontface/css/roboto/roboto-fontface.css'
import '@mdi/font/css/materialdesignicons.css'

Vue.config.productionTip = false;

/*
 * Configure cookies
 */
Vue.use(VueCookies);
VueCookies.config('1d');

/*
 * Configure VueUploadComponent
 */
Vue.use(VueUploadComponent);

/*
 * Configure moment
 */
const moment = require('moment');
require('moment/locale/pt');
Vue.use(require('vue-moment'), {
  moment
});

new Vue({
  router,
  store,
  vuetify,
  render: h => h(App)
}).$mount('#app');
