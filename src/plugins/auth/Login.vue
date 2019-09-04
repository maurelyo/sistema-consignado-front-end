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
                            flat
                    >
                        <v-toolbar-title>Bem-vindo</v-toolbar-title>
                    </v-toolbar>
                    <v-card-text>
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
                                    id="password"
                                    label="Senha"
                                    v-model="password"
                                    name="password"
                                    prepend-icon="mdi-lock"
                                    type="password"
                                    :rules="[rules.required]"
                                    required
                            ></v-text-field>
                            <v-btn type="submit" depressed block class="botao-prosseguir mt-5">Prosseguir</v-btn>
                        </v-form>
                    </v-card-text>
                    <v-card-actions class="pa-5">
                        <v-row>
                            <v-col class="text-right mt-n5">
                                <a href="https://vuejs.org" target="_blank" class="esqueceu-senha">Esqueceu sua senha?</a>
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
                    let objParams = {
                        email: this.email,
                        password: this.password,
                    };
                    this.create(objParams).then(response => {
                        userFactory().setToken(response.data.token);
                        window.location.href = window.location.origin;
                        // this.$router.push('/');
                    }).catch(error => {
                        this.addToast({
                            text: getMessage(error),
                            color: 'error',
                        });
                    });
                }
            },
            create(data = {}) {
                return axios.post(
                    resources.api + 'login',
                    data
                );
            },
            ...mapActions({
                addToast: 'toast/addToast',
            }),
        },
        data() {
            return {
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