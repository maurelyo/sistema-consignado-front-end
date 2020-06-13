import * as types from './mutation-types'
import get from '@/resources/index'
import {getMessage} from '@/utils'

const funcionarioResource = get('funcionario');
const carteiraResource = get('carteira');
const contatoResource = get('contato');
const perfilResource = get('perfil');

export default {
    create({commit}, objParams) {
        commit(types.FUNCIONARIO_LOADING, true);
        return funcionarioResource.create(objParams).then(response => {
            commit(types.CREATE_SUCCESS, response.data.data);
            commit(types.FUNCIONARIO_LOADING, false);
            return response.data.data.id_funcionario;
        }).catch(error => {
            getMessage(error);
            commit(types.FUNCIONARIO_LOADING, false);
        });
    },
    put({commit}, objParams) {
        commit(types.FUNCIONARIO_LOADING, true);
        return funcionarioResource.put(objParams.id_funcionario, objParams).then(response => {
            commit(types.PUT_SUCCESS, response.data.data);
            commit(types.FUNCIONARIO_LOADING, false);
        }).catch(error => {
            getMessage(error);
            commit(types.FUNCIONARIO_LOADING, false);
        });
    },
    fetch({commit}, idFuncionario) {
        commit(types.FUNCIONARIO_LOADING, true);
        return funcionarioResource.fetch(idFuncionario).then(response => {
            commit(types.FETCH_SUCCESS, response.data.data);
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
    fetchAllTelefone({commit}, idFuncionario) {
        commit(types.FUNCIONARIO_LOADING, true);
        return funcionarioResource.fetchAllTelefone(idFuncionario).then(response => {
            commit(types.FUNCIONARIO_LOADING, false);
            if (response.data.data[0]) {
                let objReponse = {
                    id_funcionario: idFuncionario,
                    telefone: response.data.data[0]
                };
                commit(types.FETCH_ALL_TELEFONE_SUCCESS, objReponse);
                return objReponse;
            }
        }).catch(error => {
            getMessage(error);
            commit(types.FUNCIONARIO_LOADING, false);
        });
    },
    fetchUsuario({commit}, idFuncionario) {
        commit(types.FUNCIONARIO_LOADING, true);
        return funcionarioResource.fetchUsuario(idFuncionario).then(response => {
            commit(types.FUNCIONARIO_LOADING, false);
            if (response.data.data) {
                let objReponse = {
                    id_funcionario: idFuncionario,
                    usuario: response.data.data
                };
                commit(types.FETCH_USUARIO_SUCCESS, objReponse);
                return objReponse;
            }
        }).catch(error => {
            getMessage(error);
            commit(types.FUNCIONARIO_LOADING, false);
        });
    },
    createTelefone({state, commit}, params) {
        commit(types.FUNCIONARIO_LOADING, true);
        let objParams = {
            id_tipo_telefone: state.constantes.ID_TIPO_TELEFONE_CELULAR,
            nu_telefone: params.nu_telefone,
        };
        return funcionarioResource.createTelefone(params.id_funcionario, objParams).then(response => {
            commit(types.CREATE_TELEFONE_SUCCESS, {
                id_funcionario: params.id_funcionario,
                telefone: response.data.data
            });
            commit(types.FUNCIONARIO_LOADING, false);
        }).catch(error => {
            getMessage(error);
            commit(types.FUNCIONARIO_LOADING, false);
        });
    },
    putTelefone({commit}, objParams) {
        commit(types.FUNCIONARIO_LOADING, true);
        return contatoResource.putTelefone(objParams.id_telefone, objParams).then(response => {
            commit(types.PUT_TELEFONE_SUCCESS, {
                id_funcionario: objParams.id_funcionario,
                telefone: response.data.data
            });
            commit(types.FUNCIONARIO_LOADING, false);
        }).catch(error => {
            getMessage(error);
            commit(types.FUNCIONARIO_LOADING, false);
        });
    },
    createCarteira({commit}, id_funcionario) {
        commit(types.FUNCIONARIO_LOADING, true);
        return carteiraResource.create({id_funcionario}).then(response => {
            commit(types.CREATE_CARTEIRA_SUCCESS, response.data.data);
            commit(types.FUNCIONARIO_LOADING, false);
        }).catch(error => {
            getMessage(error);
            commit(types.FUNCIONARIO_LOADING, false);
        });
    },
    createUsuario({commit, dispatch}, objParams) {
        commit(types.FUNCIONARIO_LOADING, true);
        return funcionarioResource.createUsuario(objParams.id_funcionario, objParams).then(response => {
            dispatch('toast/addToast', {
                text: 'Enviamos um e-mail para o funcionário redefenir a senha',
                color: 'success',
            }, {root: true});
            commit(types.CREATE_USUARIO_SUCCESS, {
                id_funcionario: objParams.id_funcionario,
                usuario: response.data.data
            });
            commit(types.FUNCIONARIO_LOADING, false);
            return true;
        }).catch(error => {
            dispatch('toast/addToast', {
                text: getMessage(error),
                color: 'error',
            }, {root: true});
            commit(types.FUNCIONARIO_LOADING, false);
        });
    },
    putUsuario({commit, dispatch}, objParams) {
        commit(types.FUNCIONARIO_LOADING, true);
        return funcionarioResource.putUsuario(objParams.id_funcionario, objParams).then(response => {
            dispatch('toast/addToast', {
                text: 'Cadastro atualizado com sucesso',
                color: 'success',
            }, {root: true});
            commit(types.CREATE_USUARIO_SUCCESS, {
                id_funcionario: objParams.id_funcionario,
                usuario: response.data.data
            });
            commit(types.FUNCIONARIO_LOADING, false);
            return true;
        }).catch(error => {
            dispatch('toast/addToast', {
                text: getMessage(error),
                color: 'error',
            }, {root: true});
            commit(types.FUNCIONARIO_LOADING, false);
        });
    },
    fetchAllPerfil({commit, dispatch}) {
        commit(types.FETCH_ALL_PERFIL_LOADING, true);
        return perfilResource.fetchAll().then(response => {
            commit(types.FETCH_ALL_PERFIL_SUCCESS, response.data.data);
            commit(types.FETCH_ALL_PERFIL_LOADING, false);
        }).catch(error => {
            dispatch('toast/addToast', {
                text: getMessage(error),
                color: 'error',
            }, {root: true});
            commit(types.FETCH_ALL_PERFIL_LOADING, false);
        });
    },
    patch({commit}, objParams) {
        commit(types.FUNCIONARIO_LOADING, true);
        return funcionarioResource.patch(objParams.id_funcionario, objParams).then(response => {
            commit(types.PUT_SUCCESS, response.data.data);
            commit(types.FUNCIONARIO_LOADING, false);
        }).catch(error => {
            getMessage(error);
            commit(types.FUNCIONARIO_LOADING, false);
        });
    },
    remove({commit, dispatch}, idFuncionario) {
        commit(types.FUNCIONARIO_LOADING, true);
        return funcionarioResource.remove(idFuncionario).then(() => {
            commit(types.FUNCIONARIO_LOADING, false);
            dispatch('fetchAll');
        }).catch(error => {
            dispatch('toast/addToast', {
                text: getMessage(error),
                color: 'error',
            }, {root: true});
            commit(types.FUNCIONARIO_LOADING, false);
        });
    },
};