<template>
    <v-row justify="center">
        <v-dialog v-model="isDialogOpen" persistent max-width="400px">
            <v-card>
                <v-form ref="form" v-model="formValid" @submit="submit">
                    <v-toolbar dark flat color="tertiary">
                        <v-toolbar-title>
                            Criar telefone
                        </v-toolbar-title>
                    </v-toolbar>
                    <v-card-text>
                        <v-container>
                            <v-row>
                                <v-col cols xs="12" sm="6">
                                    <v-select
                                            id="id_tipo_telefone"
                                            name="id_tipo_telefone"
                                            :items="allTipoTelefoneSelect"
                                            label="Tipo*"
                                            :loading="isLoadingTipoTelefone"
                                            v-model="idTipoTelefone"
                                            :rules="[rules.required]"
                                    ></v-select>
                                </v-col>
                                <v-col cols xs="12" sm="6">
                                    <v-text-field label="Número*"
                                                  masked
                                                  v-mask="['(##) ####-####', '(##) #####-####']"
                                                  v-model="nuTelefone"
                                                  :rules="[rules.required]"></v-text-field>
                                </v-col>
                            </v-row>
                        </v-container>
                        <small>*campos obrigatórios</small>
                    </v-card-text>
                    <v-card-actions>
                        <div class="flex-grow-1"></div>
                        <v-btn color="" text @click="toogleDialogPrivate">Cancelar</v-btn>
                        <v-btn color="primary" depressed type="submit">Salvar</v-btn>
                    </v-card-actions>
                </v-form>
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
        VCol,
        VContainer,
        VDialog,
        VForm,
        VRow,
        VSelect,
        VTextField,
        VToolbar,
        VToolbarTitle,
    } from 'vuetify/lib'
    import {mask} from 'vue-the-mask'
    import get from '@/resources/index'
    import {mapActions} from 'vuex'
    import {getMessage, sanitizeTelefone} from '@/utils'

    const contatoResource = get('contato');

    export default {
        name: "dialog-cadastrar-telefone",
        components: {
            VForm,
            VToolbar,
            VToolbarTitle,
            VBtn,
            VCard,
            VCardActions,
            VCardText,
            VCol,
            VContainer,
            VDialog,
            VRow,
            VSelect,
            VTextField,
        },
        directives: {
            mask,
        },
        props: {
            isDialogOpen: Boolean,
            toogleDialog: Function,
            listarTelefone: Function
        },
        data() {
            return {
                formValid: true,
                rules: {
                    required: value => !!value || 'Obrigatório.',
                },
                isLoadingTipoTelefone: false,
                allTipoTelefone: [],
                idTipoTelefone: null,
                nuTelefone: null,
            }
        },
        methods: {
            ...mapActions({
                addToast: 'toast/addToast',
                createTelefone: 'carteiraCliente/createTelefone',
            }),
            submit(e) {
                e.preventDefault();
                if (this.$refs.form.validate()) {
                    this.cadastrar();
                }
            },
            cadastrar() {
                let objParams = {
                    id_cliente: this.$route.params.id_cliente,
                    id_tipo_telefone: this.idTipoTelefone,
                    id_ddi: 27,
                    nu_telefone: sanitizeTelefone(this.nuTelefone),
                };
                this.createTelefone(objParams).then(() => {
                    this.toogleDialogPrivate();
                    this.listarTelefone(this.$route.params.id_cliente);
                })
            },
            toogleDialogPrivate() {
                this.formValid = true;
                this.idTipoTelefone = this.nuTelefone = null;
                this.toogleDialog();
            },
            fetchAllTipoTelefone() {
                this.isLoadingTipoTelefone = true;
                contatoResource.fetchAllTipoTelefone().then(response => {
                    this.allTipoTelefone = response.data.data;
                    this.isLoadingTipoTelefone = false;
                }).catch(error => {
                    this.addToast({
                        text: getMessage(error),
                        color: 'error',
                    });
                    this.isLoadingTipoTelefone = false;
                });
            }
        },
        computed: {
            allTipoTelefoneSelect() {
                return this.allTipoTelefone.map((tipoTelefone) => {
                    return {value: tipoTelefone.id_tipo_telefone, text: tipoTelefone.no_tipo_telefone}
                });
            },
        },
        mounted() {
            if (this.allTipoTelefone.length === 0) {
                this.fetchAllTipoTelefone();
            }
        },
    }
</script>