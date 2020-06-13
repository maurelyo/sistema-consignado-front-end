<template>
    <v-row justify="center">
        <v-dialog v-model="isDialogOpen" persistent max-width="400px">
            <v-card>
                <v-form ref="form" v-model="formValid" @submit="submit">
                    <v-toolbar dark flat color="tertiary">
                        <v-toolbar-title>
                            Criar endereco
                        </v-toolbar-title>
                    </v-toolbar>
                    <v-card-text>
                        <v-container>
                            <v-row>
                                <v-col cols xs="12" sm="6">
                                    <v-select
                                            id="id_tipo_endereco"
                                            name="id_tipo_endereco"
                                            :items="allTipoEnderecoSelect"
                                            label="Tipo*"
                                            :loading="isLoadingTipoEndereco"
                                            v-model="idTipoEndereco"
                                            :rules="[rules.required]"
                                    ></v-select>
                                </v-col>
                                <v-col cols xs="12" sm="6">
                                    <v-text-field label="Número*"
                                                  masked
                                                  v-mask="['(##) ####-####', '(##) #####-####']"
                                                  v-model="nuEndereco"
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
    import {getMessage} from '@/utils'

    const enderecoResource = get('endereco');

    export default {
        name: "dialog-cadastrar-endereco",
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
            listarEndereco: Function
        },
        data() {
            return {
                formValid: true,
                rules: {
                    required: value => !!value || 'Obrigatório.',
                },
                isLoadingTipoEndereco: false,
                isLoadingUF: false,
                allTipoEndereco: [],
                allUF: [],
                idTipoEndereco: null,
                idUnidadeFederativa: null,
                dsLogradouro: null,
                coNumero: null,
                noCidade: null,
                noBairro: null,
                coCep: null,
            }
        },
        methods: {
            ...mapActions({
                addToast: 'toast/addToast',
                createEndereco: 'carteiraCliente/createEndereco',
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
                    id_tipo_endereco: this.idTipoEndereco,
                    id_unidade_federativa: this.idUnidadeFederativa,
                    ds_logradouro: this.dsLogradouro,
                    co_numero: this.coNumero,
                    no_cidade: this.noCidade,
                    no_bairro: this.noBairro,
                    co_cep: this.coCep,
                };
                this.createEndereco(objParams).then(() => {
                    this.toogleDialogPrivate();
                    this.listarEndereco(this.$route.params.id_cliente);
                })
            },
            toogleDialogPrivate() {
                this.formValid = true;
                this.idTipoEndereco = this.idUnidadeFederativa = this.dsLogradouro = this.coNumero = this.noCidade =
                    this.noBairro = this.coCep = null;
                this.toogleDialog();
            },
            fetchAllTipoEndereco() {
                this.isLoadingTipoEndereco = true;
                enderecoResource.fetchAllTipoEndereco().then(response => {
                    this.allTipoEndereco = response.data.data;
                    this.isLoadingTipoEndereco = false;
                }).catch(error => {
                    this.addToast({
                        text: getMessage(error),
                        color: 'error',
                    });
                    this.isLoadingTipoEndereco = false;
                });
            },
            fetchAllUF() {
                this.isLoadingUF = true;
                enderecoResource.fetchAllUF().then(response => {
                    this.allUF = response.data.data;
                    this.isLoadingUF = false;
                }).catch(error => {
                    this.addToast({
                        text: getMessage(error),
                        color: 'error',
                    });
                    this.isLoadingUF = false;
                });
            }
        },
        computed: {
            allTipoEnderecoSelect() {
                return this.allTipoEndereco.map((tipoEndereco) => {
                    return {value: tipoEndereco.id_tipo_endereco, text: tipoEndereco.no_tipo_endereco}
                });
            },
            allUFSelect() {
                return this.allUF.map((uf) => {
                    return {value: uf.id_tipo_endereco, text: uf.no_tipo_endereco}
                });
            },
        },
        mounted() {
            if (this.allTipoEndereco.length === 0) {
                this.fetchAllTipoEndereco();
            }
            if (this.allUF.length === 0) {
                this.fetchAllUF();
            }
        },
    }
</script>