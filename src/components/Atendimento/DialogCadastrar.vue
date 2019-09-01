<template>
    <v-row justify="center">
        <v-dialog v-model="isDialogOpen" persistent max-width="600px">
            <v-card>
                <v-card-title>
                    <span class="headline">Cadastrar Atendimento</span>
                </v-card-title>
                <v-card-text>
                    <v-container>
                        <v-row>
                            <v-col cols="12" sm="6">
                                <v-select
                                        :items="allSituacao"
                                        label="Situação*"
                                        :loading="isLoadingSituacao"
                                        required
                                ></v-select>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col cols="12" sm="6">
                                <v-textarea
                                        id="ds_observacao"
                                        name="ds_observacao"
                                        label="Observação"
                                        value=""
                                        hint="Hint text"
                                ></v-textarea>
                            </v-col>
                        </v-row>
                    </v-container>
                    <small>*campos obrigatórios</small>
                </v-card-text>
                <v-card-actions>
                    <div class="flex-grow-1"></div>
                    <v-btn color="" text @click="toogleDialog">Cancelar</v-btn>
                    <v-btn color="primary" depressed @click="cadastrar">Salvar</v-btn>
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
        VCardTitle,
        VCol,
        VContainer,
        VDialog,
        VRow,
        VSelect,
        VTextarea,
    } from 'vuetify/lib'
    import {mapActions, mapGetters} from 'vuex'

    export default {
        name: "atendimento-dialog-cadastrar",
        components: {
            VTextarea,
            VBtn,
            VCard,
            VCardActions,
            VCardText,
            VCardTitle,
            VCol,
            VContainer,
            VDialog,
            VRow,
            VSelect,
        },
        props: {
            isDialogOpen: Boolean,
            toogleDialog: Function
        },
        methods: {
            cadastrar: () => {

            },
            ...mapActions({
                create: 'atendimento/create',
                fetchAllSituacao: 'atendimento/fetchAllSituacao'
            }),
        },
        computed: {
            ...mapGetters({
                isLoadingSituacao: 'atendimento/isLoadingSituacao',
                allSituacao: 'atendimento/allSituacao'
            }),
        },
        mounted() {
            if (this.allSituacao.length === 0) {
                this.fetchAllSituacao();
            }
        },
    }
</script>