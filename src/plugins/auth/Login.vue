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
                        <v-spacer></v-spacer>a
                    </v-toolbar>
                    <v-card-text>
                        <v-form>
                            <v-text-field
                                    label="E-mail"
                                    name="login"
                                    prepend-icon="mdi-account"
                                    type="text"
                                    required
                            ></v-text-field>
                            <v-text-field
                                    id="password"
                                    label="Senha"
                                    name="password"
                                    prepend-icon="mdi-lock"
                                    type="password"
                                    required
                            ></v-text-field>
                            <v-btn depressed block class="botao-prosseguir">Prosseguir</v-btn>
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
        VCardTitle,
        VChip,
        VContainer,
        VContent,
        VDataTable,
        VFlex,
        VForm,
        VIcon,
        VLayout,
        VSpacer,
        VTextField,
        VToolbar,
        VToolbarItems,
        VToolbarTitle,
        VTooltip,
        VRow,
        VCol,
    } from 'vuetify/lib'
    import './Login.scss';

    export default {
        name: 'login',
        components: {
            VRow,
            VCol,
            VBtn,
            VCard,
            VCardActions,
            VCardText,
            VCardTitle,
            VChip,
            VContainer,
            VContent,
            VDataTable,
            VFlex,
            VForm,
            VIcon,
            VLayout,
            VSpacer,
            VTextField,
            VToolbar,
            VToolbarItems,
            VToolbarTitle,
            VTooltip,
        },
        methods: {},
        data() {
            return {}
        },
        mounted() {
        }
    }
</script>