import Vue from 'vue'
import Router from 'vue-router'
import Login from '@/plugins/auth/Login'
import ListaCarteiraCliente from '@/views/ListaCarteiraCliente'
import ListaFuncionario from '@/views/ListaFuncionario'
import DetalhamentoCliente from '@/views/DetalhamentoCliente'
import {userFactory} from "@/plugins/auth";

Vue.use(Router);

const router = new Router({
    mode: 'history',
    base: process.env.BASE_URL,
    routes: [
        {
            path: '/login',
            name: 'login',
            component: Login,
            hasPermission: false,
        },
        {
            path: '/',
            name: 'home',
            redirect: () => {
                return userFactory().token ? {name: 'carteira-cliente'} : {name: 'login'}
            },
            hasPermission: false
        },
        {
            path: '/cliente',
            name: 'carteira-cliente',
            component: ListaCarteiraCliente,
            props: {
                acl: [
                    'App\\Core\\Http\\Controllers\\AutenticacaoController@logout',
                ]
            },
        },
        {
            path: '/cliente/:id_cliente',
            name: 'detalhar-cliente',
            component: DetalhamentoCliente,
            props: {
                acl: [
                    'App\\Core\\Http\\Controllers\\AutenticacaoController@logout',
                ]
            },
            hasPermission: false
        },
        {
            path: '/funcionarios',
            name: 'funcionarios',
            component: ListaFuncionario,
            props: {
                acl: [
                    'App\\Core\\Http\\Controllers\\AutenticacaoController@logout',
                ]
            },
            hasPermission: false,
            // props: (route) => ({ query2: route.query.q })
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
    if (value.name === 'carteira-cliente' || value.name === 'funcionarios') {
        value.hasPermission = true;
    }
});

router.beforeEach((to, from, next) => {
    // if (to.name !== 'funcionarios') {
    //     console.log('teste');
    // }
    // next(false);
    next();

});


export default router;