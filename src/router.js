import Vue from 'vue'
import Router from 'vue-router'
import Login from '@/plugins/auth/Login'
import ListaCarteiraCliente from '@/views/ListaCarteiraCliente'
import ListaFuncionario from '@/views/ListaFuncionario'
import ManterFuncionario from '@/views/ManterFuncionario'
import ManterImportacao from '@/views/ManterImportacao'
import DetalhamentoCliente from '@/views/DetalhamentoCliente'
import {userFactory} from "@/plugins/auth";
import ListaImportacao from "./views/ListaImportacao";

Vue.use(Router);

const router = new Router({
    mode: 'history',
    base: process.env.BASE_URL,
    routes: [
        {
            path: '/login',
            name: 'login',
            component: Login,
        },
        {
            path: '/password/reset/:token',
            name: 'password-reset',
            component: Login,
        },
        {
            path: '/',
            name: 'home',
            redirect: () => {
                return userFactory().token ? {name: 'atendimentos'} : {name: 'login'}
            },
        },
        {
            path: '/atendimentos/:id_funcionario?',
            name: 'atendimentos',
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
        {
            path: '/importacoes',
            name: 'importacoes',
            component: ListaImportacao,
            props: {
                acl: [
                    'App\\Modules\\Importacao\\Http\\Controllers\\IndexController@destroy',
                    'App\\Modules\\Importacao\\Http\\Controllers\\IndexController@show',
                    'App\\Modules\\Importacao\\Http\\Controllers\\IndexController@store',
                    'App\\Modules\\Importacao\\Http\\Controllers\\IndexController@index',
                    'App\\Modules\\Atlas\\Http\\Controllers\\IndexController@store',
                    'App\\Modules\\Atlas\\Http\\Controllers\\IndexController@destroy',
                ]
            },
        },
        {
            path: '/importacoes/manter/:id_importacao?',
            name: 'manter-importacao',
            component: ManterImportacao,
            props: {
                acl: [
                    'App\\Modules\\Importacao\\Http\\Controllers\\IndexController@destroy',
                    'App\\Modules\\Importacao\\Http\\Controllers\\IndexController@show',
                    'App\\Modules\\Importacao\\Http\\Controllers\\IndexController@store',
                    'App\\Modules\\Importacao\\Http\\Controllers\\IndexController@index',
                    'App\\Modules\\Atlas\\Http\\Controllers\\IndexController@store',
                    'App\\Modules\\Atlas\\Http\\Controllers\\IndexController@destroy',
                ]
            },
        },
    ]
});

export default router;