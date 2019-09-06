import * as types from './mutation-types'
import get from '@/resources/index'
import {getMessage} from '@/utils'

const funcionarioResource = get('funcionario');

export default {
    create({commit}, objParams) {
        commit(types.FUNCIONARIO_LOADING, true);
        return funcionarioResource.create(objParams).then(response => {
            commit(types.CREATE_SUCCESS, response.data.data);
            commit(types.FUNCIONARIO_LOADING, false);
        }).catch(error => {
            getMessage(error);
            commit(types.FUNCIONARIO_LOADING, false);
        });
    },
    fetchAll({commit}) {
        commit(types.FUNCIONARIO_LOADING, true);
        return funcionarioResource.fetchAll().then(response => {
            commit(types.FETCH_ALL_SUCCESS, response.data.data);
            commit(types.FUNCIONARIO_LOADING, false);
        }).catch(error => {
            getMessage(error);
            commit(types.FUNCIONARIO_LOADING, false);
        });
    },
    createTelefone({commit}, idFuncionario) {
        commit(types.TELEFONE_LOADING, true);
        return funcionarioResource.createTelefone(idFuncionario).then(response => {
            commit(types.CREATE_TELEFONE_SUCCESS, {
                idFuncionario,
                lista: response.data.data
            });
            commit(types.TELEFONE_LOADING, false);
        }).catch(error => {
            getMessage(error);
            commit(types.TELEFONE_LOADING, false);
        });
    },
    fetchAllTelefone({commit}, idFuncionario) {
        commit(types.TELEFONE_LOADING, true);
        return funcionarioResource.fetchAllTelefone(idFuncionario).then(response => {
            commit(types.FETCH_ALL_TELEFONE_SUCCESS, {
                idFuncionario,
                lista: response.data.data
            });
            commit(types.TELEFONE_LOADING, false);
        }).catch(error => {
            getMessage(error);
            commit(types.TELEFONE_LOADING, false);
        });
    },
    createUsuario({commit}, objParams) {
        commit(types.USUARIO_LOADING, true);
        return funcionarioResource.createUsuario(objParams.id_funcionario, objParams).then(response => {
            commit(types.CREATE_USUARIO_SUCCESS, {
                idFuncionario: objParams.id_funcionario,
                usuario: response.data.data
            });
            commit(types.USUARIO_LOADING, false);
        }).catch(error => {
            getMessage(error);
            commit(types.USUARIO_LOADING, false);
        });
    },
    fetchUsuario({commit}, idFuncionario) {
        commit(types.USUARIO_LOADING, true);
        return funcionarioResource.fetchUsuario(idFuncionario).then(response => {
            commit(types.FETCH_USUARIO_SUCCESS, {
                idFuncionario,
                usuario: response.data.data
            });
            commit(types.USUARIO_LOADING, false);
        }).catch(error => {
            getMessage(error);
            commit(types.USUARIO_LOADING, false);
        });
    },
};