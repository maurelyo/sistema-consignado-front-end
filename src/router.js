import Vue from 'vue'
import Router from 'vue-router'
import Login from '@/plugins/auth/Login'
import ListaCarteiraCliente from '@/views/ListaCarteiraCliente'
import ListaFuncionario from '@/views/ListaFuncionario'
import ManterFuncionario from '@/views/ManterFuncionario'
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
            beforeEnter: (to, from, next) => {
                if(userFactory().token) {
                    next({name: 'carteira-cliente'});
                }
                next({name: 'login'})
            }
        },
        {
            path: '/password/reset/:token',
            name: 'password-reset',
            component: Login,
            beforeEnter: (to, from, next) => {
                if(userFactory().token) {
                    next({name: 'carteira-cliente'});
                }
                next({name: 'password-reset'})
            }
        },
        {
            path: '/',
            name: 'home',
            redirect: () => {
                return userFactory().token ? {name: 'carteira-cliente'} : {name: 'login'}
            },
        },
        {
            path: '/cliente',
            name: 'carteira-cliente',
            component: ListaCarteiraCliente,
            props: {
                acl: [
                    'App\\Modules\\Cliente\\Http\\Controllers\\IndexController@index',
                    'App\\Modules\\Cliente\\Http\\Controllers\\IndexController@show',
                    'App\\Modules\\Apolo\\Http\\Controllers\\CarteiraClienteController@index',
                    'App\\Modules\\Apolo\\Http\\Controllers\\CarteiraClienteController@store',
                    'App\\Modules\\Apolo\\Http\\Controllers\\CarteiraClienteController@show',
                    'App\\Modules\\Apolo\\Http\\Controllers\\CarteiraClienteController@update',
                    'App\\Modules\\Apolo\\Http\\Controllers\\CarteiraClienteController@destroy',
                ]
            },
        },
        {
            path: '/cliente/:id_cliente',
            name: 'detalhar-cliente',
            component: DetalhamentoCliente,
            props: {
                acl: [
                    'App\\Modules\\ClienteContato\\Http\\Controllers\\TelefoneController@index',
                    'App\\Modules\\ClienteContato\\Http\\Controllers\\TelefoneController@store',
                    'App\\Modules\\ClienteContato\\Http\\Controllers\\EmailController@index',
                    'App\\Modules\\ClienteContato\\Http\\Controllers\\EmailController@store',
                    'App\\Modules\\Cliente\\Http\\Controllers\\IndexController@index',
                    'App\\Modules\\Cliente\\Http\\Controllers\\IndexController@store',
                    'App\\Modules\\Cliente\\Http\\Controllers\\IndexController@show',
                    'App\\Modules\\ClienteEndereco\\Http\\Controllers\\IndexController@index',
                    'App\\Modules\\ClienteEndereco\\Http\\Controllers\\IndexController@store',
                    'App\\Modules\\Apolo\\Http\\Controllers\\CarteiraClienteController@index',
                    'App\\Modules\\Apolo\\Http\\Controllers\\CarteiraClienteController@store',
                    'App\\Modules\\Apolo\\Http\\Controllers\\CarteiraClienteController@show',
                    'App\\Modules\\Apolo\\Http\\Controllers\\CarteiraClienteController@update',
                    'App\\Modules\\Apolo\\Http\\Controllers\\CarteiraClienteController@destroy',
                ]
            },
        },
        {
            path: '/funcionarios',
            name: 'funcionarios',
            component: ListaFuncionario,
            props: {
                acl: [
                    'App\\Modules\\Funcionario\\Http\\Controllers\\IndexController@index',
                    'App\\Modules\\Funcionario\\Http\\Controllers\\IndexController@show',
                    'App\\Modules\\FuncionarioContato\\Http\\Controllers\\TelefoneController@index',
                    'App\\Modules\\FuncionarioContato\\Http\\Controllers\\EmailController@index',
                    'App\\Modules\\Funcionario\\Http\\Controllers\\FuncionarioUsuarioController@show',
                ]
            },
            // props: (route) => ({ query2: route.query.q })
            // https://router.vuejs.org/guide/essentials/passing-props.html#object-mode
        },
        {
            path: '/funcionarios/manter/:id_funcionario?',
            name: 'manter-funcionario',
            component: ManterFuncionario,
            props: {
                acl: [
                    'App\\Modules\\Funcionario\\Http\\Controllers\\IndexController@index',
                    'App\\Modules\\Funcionario\\Http\\Controllers\\IndexController@store',
                    'App\\Modules\\Funcionario\\Http\\Controllers\\IndexController@show',
                    'App\\Modules\\Funcionario\\Http\\Controllers\\IndexController@update',
                    'App\\Modules\\Funcionario\\Http\\Controllers\\IndexController@destroy',
                    'App\\Modules\\Funcionario\\Http\\Controllers\\FuncionarioUsuarioController@store',
                    'App\\Modules\\Funcionario\\Http\\Controllers\\FuncionarioUsuarioController@destroy',
                ]
            },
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

// router.options.routes.forEach((value) => {
//     // if (value.name === 'carteira-cliente' || value.name === 'funcionarios') {
//     //     value.hasPermission = true;
//     // }
// });
//
// router.beforeEach((to, from, next) => {
//     // if (to.name !== 'funcionarios') {
//     //     console.log('teste');
//     // }
//     // next(false);
//     next();
//
// });

export default router;