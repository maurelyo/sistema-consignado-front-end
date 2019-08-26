import Vue from 'vue'
import Router from 'vue-router'
import Home from './views/Home.vue'
import CarteiraCliente from './views/CarteiraCliente.vue'

Vue.use(Router);

const router = new Router({
  mode: 'history',
  base: process.env.BASE_URL,
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
      redirect: {name: 'carteira-cliente'},
      hasPermission: false
    },
    {
      path: '/carteira-cliente',
      name: 'carteira-cliente',
      component: CarteiraCliente,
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