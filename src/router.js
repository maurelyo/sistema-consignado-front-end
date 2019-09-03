import Vue from 'vue'
import Router from 'vue-router'
import Home from './views/Home.vue'
import Login from '@/plugins/auth/Login'
import CarteiraCliente from '@/views/CarteiraCliente'
import DetalhamentoCliente from '@/views/DetalhamentoCliente'
import {userFactory} from "./plugins/auth";
// import userFactory from "./plugins/auth/userFactory";

Vue.use(Router);

const router = new Router({
  mode: 'history',
  base: process.env.BASE_URL,
  routes: [
    {
      path: '/login',
      name: 'login',
      component: Login,
      hasPermission: false
    },
    {
      path: '/',
      name: 'home',
      component: Home,
      redirect() {
        if (userFactory().token) {
          return {name: 'carteira-cliente'}
        } else {
          return {name: 'login'}
        }
      },
      hasPermission: false
    },
    {
      path: '/cliente',
      name: 'carteira-cliente',
      component: CarteiraCliente,
      hasPermission: false
    },
    {
      path: '/cliente/:id_cliente',
      name: 'detalhar-cliente',
      component: DetalhamentoCliente,
      hasPermission: false
    },
    {
      path: '/funcionarios',
      name: 'funcionarios',
      component: Home,
      hasPermission: false,
      props: (route) => ({ query2: route.query.q })
      // https://router.vuejs.org/guide/essentials/passing-props.html#object-mode
    },
    // {
    //   path: '/about',
    //   name: 'about',
    //   // route level code-splitting
    //   // this generates a separate chunk (about.[hash].js) for this route
    //   // which is lazy-loaded when the route is visited.
    //   component: () => import(/* webpackChunkName: "about" */ './views/About.vue')
    // }
  ]
});

router.options.routes.forEach((value) => {
  if (value.name === 'carteira-cliente') {
    value.hasPermission = true;
  }
});

export default router;