<template>
    <v-container
            fluid
            fill-height
            class="login-wrapper black"
    >
        <v-row justify="center">
            <v-col cols xs="12" sm="6" md="4" lg="3" align="center">
                <v-card class="elevation-12">
                    <v-toolbar
                            class="toolbar"
                            dark
                            flat>
                        <v-toolbar-title>
                            {{ isFormRecuperarSenha ? 'Problemas para entrar?' : 'Bem-vindo(a)'}}
                        </v-toolbar-title>
                    </v-toolbar>
                    <v-card-text>
                        <v-row v-if="isFormRecuperarSenha" justify="center">
                            <v-col cols="8">
                                Insira seu e-mail e enviaremos a você um link para voltar a acessar sua conta.
                            </v-col>
                        </v-row>
                        <v-form ref="form" v-model="valid" @submit="submit">
                            <v-text-field
                                    label="E-mail"
                                    name="email"
                                    v-model="email"
                                    prepend-icon="mdi-account"
                                    type="email"
                                    :rules="[rules.required, rules.email]"
                                    required
                            ></v-text-field>
                            <v-text-field
                                    v-if="!isFormRecuperarSenha"
                                    id="password"
                                    label="Senha"
                                    v-model="password"
                                    name="password"
                                    prepend-icon="mdi-lock"
                                    type="password"
                                    :rules="[rules.required]"
                                    required
                            ></v-text-field>
                            <v-btn type="submit" :loading="isLoading" depressed block class="botao-prosseguir mt-5">
                                {{ isFormRecuperarSenha ? 'Enviar link para login' : 'Prosseguir'}}
                            </v-btn>
                            <v-btn depressed block class="mt-5" v-if="isFormRecuperarSenha"
                                   @click="isFormRecuperarSenha = false">Cancelar</v-btn>
                        </v-form>
                    </v-card-text>
                    <v-card-actions class="pa-5" v-if="!isFormRecuperarSenha">
                        <v-row>
                            <v-col class="text-right mt-n5">
                                <a @click="isFormRecuperarSenha = true"
                                   target="_blank" class="esqueceu-senha">Esqueceu a senha?</a>
                            </v-col>
                        </v-row>
                        <!--<v-btn text>Esqueceu sua senha?</v-btn>-->
                    </v-card-actions>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
</template>
<script>
    import {
        VBtn,
        VCard,
        VCardActions,
        VCardText,
        VCol,
        VContainer,
        VForm,
        VRow,
        VTextField,
        VToolbar,
        VToolbarTitle,
    } from 'vuetify/lib'
    import './Login.scss'
    import axios from 'axios'
    import {mapActions} from 'vuex'
    import {resources} from '@/plugins/config';
    import {getMessage} from '@/utils'
    import {userFactory} from "@/plugins/auth";

    export default {
        name: 'login',
        components: {
            VBtn,
            VCard,
            VCardActions,
            VCardText,
            VCol,
            VContainer,
            VForm,
            VRow,
            VTextField,
            VToolbar,
            VToolbarTitle,
        },
        methods: {
            submit(e) {
                e.preventDefault();
                if (this.$refs.form.validate()) {
                    this.isLoading = true;
                    let objParams = {
                        email: this.email,
                    };
                    if (this.isFormRecuperarSenha) {
                        this.recuperarSenha(objParams).then(response => {
                            // userFactory().logout();
                            // window.location.href = window.location.origin;
                            this.isFormRecuperarSenha = false;
                            this.addToast({
                                text: 'E-mail enviado com sucesso',
                                color: 'success',
                            });
                            this.isLoading = false;
                        }).catch(error => {
                            this.addToast({
                                text: getMessage(error),
                                color: 'error',
                            });
                            this.isLoading = false;
                        });
                    } else {
                        this.create({...objParams, password: this.password}).then(response => {
                            userFactory().setToken(response.data.token);
                            this.isLoading = false;
                            window.location.href = window.location.origin;
                        }).catch(error => {
                            this.addToast({
                                text: getMessage(error),
                                color: 'error',
                            });
                            this.isLoading = false;
                        });
                    }
                }
            },
            create(data = {}) {
                return axios.post(
                    resources.api + 'login',
                    data
                );
            },
            recuperarSenha(data = {}) {
                return axios.post(
                    resources.api + 'recuperar-senha',
                    data
                );
            },
            ...mapActions({
                addToast: 'toast/addToast',
                // loadPermissoes: 'acl/loadPermissoes',
            }),
        },
        data() {
            return {
                isLoading: false,
                isFormRecuperarSenha: false,
                valid: true,
                email: '',
                password: '',
                rules: {
                    required: value => !!value || 'Obrigatório.',
                    email: value => {
                        const pattern = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
                        return pattern.test(value) || 'E-mail inválido.'
                    },
                },
            }
        },
        mounted() {
        }
    }
</script>