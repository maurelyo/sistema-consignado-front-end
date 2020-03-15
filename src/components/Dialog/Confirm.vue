<template>
    <v-row justify="center">
        <v-dialog v-model="isDialogOpen" persistent max-width="290">
            <v-card>
                <v-toolbar dark flat color="tertiary">
                    <v-toolbar-title>
                        {{textTitulo}}
                    </v-toolbar-title>
                </v-toolbar>
                <v-card-text>
                    <v-container>
                        <v-row>
                            <v-col cols="12" class="text-center">
                                <v-icon color="#F8BB86" size="80"  class="text-center">mdi-alert-circle-outline</v-icon>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col cols="12">
                                <slot></slot>
                            </v-col>
                        </v-row>
                    </v-container>
                </v-card-text>
                <v-card-actions>
                    <div class="flex-grow-1"></div>
                    <v-btn color="" text @click="toogleCancelar">{{textCancelar}}</v-btn>
                    <v-btn color="primary" depressed @click="toogleSalvar">{{textSalvar}}</v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>
    </v-row>
</template>

<script>
    import {
        VBtn,
        VCard,
        VCardActions,
        VCardText,
        VContainer,
        VDialog,
        VRow,
        VToolbar,
        VToolbarTitle,
        VIcon,
        VCol,
    } from 'vuetify/lib'

    export default {
        name: "dialog-confirm",
        components: {
            VToolbar,
            VToolbarTitle,
            VBtn,
            VCard,
            VCardActions,
            VCardText,
            VContainer,
            VDialog,
            VRow,
            VIcon,
            VCol,
        },
        props: {
            isDialogOpen: Boolean,
            child: Node,
            toogleCancelar: Function,
            toogleSalvar: Function,
            textTitulo: {
                type: String,
                default: 'Tem certeza?'
            },
            textCancelar: {
                type: String,
                default: 'Cancelar'
            },
            textSalvar: {
                type: String,
                default: 'Salvar'
            },
        },
    }
</script>