<template>
    <v-row justify="center">
        <v-dialog v-model="isDialogOpen" persistent max-width="500px">
            <v-card>
                <v-form ref="form" v-model="formValid" @submit="submit">
                    <v-toolbar dark flat color="tertiary">
                        <v-toolbar-title>
                            Criar e-mail
                        </v-toolbar-title>
                    </v-toolbar>
                    <v-card-text>
                        <v-container>
                            <v-row>
                                <v-col cols xs="12" sm="4">
                                    <v-select
                                            id="id_tipo_email"
                                            name="id_tipo_email"
                                            :items="allTipoEmailSelect"
                                            label="Tipo*"
                                            :loading="isLoadingTipoEmail"
                                            v-model="idTipoEmail"
                                            :rules="[rules.required]"
                                    ></v-select>
                                </v-col>
                                <v-col cols xs="12" sm="8">
                                    <v-text-field  :rules="[rules.required, rules.email]"
                                                   label="E-mail*"
                                                   v-model="dsEmail"></v-text-field>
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
    import {getMessage, rulesValidationForm} from '@/utils'

    const contatoResource = get('contato');

    export default {
        name: "dialog-cadastrar-email",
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
            listarEmail: Function
        },
        data() {
            return {
                formValid: true,
                rules: rulesValidationForm,
                isLoadingTipoEmail: false,
                allTipoEmail: [],
                idTipoEmail: null,
                dsEmail: null,
            }
        },
        methods: {
            ...mapActions({
                addToast: 'toast/addToast',
                createEmail: 'carteiraCliente/createEmail',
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
                    id_tipo_email: this.idTipoEmail,
                    ds_email: this.dsEmail,
                };
                this.createEmail(objParams).then(() => {
                    this.toogleDialogPrivate();
                    this.listarEmail(this.$route.params.id_cliente);
                })
            },
            toogleDialogPrivate() {
                this.formValid = true;
                this.idTipoEmail = this.dsEmail = null;
                this.toogleDialog();
            },
            fetchAllTipoEmail() {
                this.isLoadingTipoEmail = true;
                contatoResource.fetchAllTipoEmail().then(response => {
                    this.allTipoEmail = response.data.data;
                    this.isLoadingTipoEmail = false;
                }).catch(error => {
                    this.addToast({
                        text: getMessage(error),
                        color: 'error',
                    });
                    this.isLoadingTipoEmail = false;
                });
            }
        },
        computed: {
            allTipoEmailSelect() {
                return this.allTipoEmail.map((tipoEmail) => {
                    return {value: tipoEmail.id_tipo_email, text: tipoEmail.no_tipo_email}
                });
            },
        },
        mounted() {
            if (this.allTipoEmail.length === 0) {
                this.fetchAllTipoEmail();
            }
        },
    }
</script>