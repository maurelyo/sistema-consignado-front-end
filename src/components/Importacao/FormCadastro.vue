<template>
    <div class="manter-importacao-wrapper">
        <v-card>
            <v-form ref="form" v-model="formValid" @submit="submit">
                <v-card-title>
                    Criar importação
                </v-card-title>
                <v-card-text>
                    <v-container>
                        <v-row>
                            <v-col cols="12">
                                <v-text-field :rules="[rules.required]"
                                              id="no_importacao"
                                              name="no_importacao"
                                              label="Nome*"
                                              counter="200"
                                              maxlength="200"
                                              v-model="noImportacao"></v-text-field>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col cols="6">
                                <v-switch
                                        id="in_permite_idoso"
                                        name="in_permite_idoso"
                                        label="Importar Idoso"
                                        v-model="inPermiteIdoso"
                                        color="tertiary"
                                ></v-switch>
                            </v-col>
                            <v-col cols="6">
                                <v-switch
                                        id="in_importar_telefone"
                                        name="in_importar_telefone"
                                        label="Importar Telefone"
                                        v-model="inImportarTelefone"
                                        color="tertiary"
                                ></v-switch>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col cols="6">
                                <v-switch
                                        id="in_importar_email"
                                        name="in_importar_email"
                                        label="Importar E-mail"
                                        v-model="inImportarEmail"
                                        color="tertiary"
                                ></v-switch>
                            </v-col>
                            <v-col cols="6">
                                <v-switch
                                        id="in_importar_endereco"
                                        name="in_importar_endereco"
                                        label="Importar Endereço"
                                        v-model="inImportarEndereco"
                                        color="tertiary"
                                ></v-switch>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-file-input
                                    :rules="[rules.required]"
                                    accept="text/csv"
                                    label="Anexar arquivo*"
                                    show-size outlined chips
                                    v-model="inputFile"
                            ></v-file-input>
                        </v-row>
                        <v-row>
                            <v-col cols="12">
                                <v-textarea
                                        id="ds_cabecalho"
                                        name="ds_cabecalho"
                                        label="Cabeçalho*"
                                        v-model="dsCabecalho"
                                        hint="Caracteres"
                                        counter
                                        disabled
                                ></v-textarea>
                            </v-col>
                        </v-row>
                    </v-container>
                    <small>*campos obrigatórios</small>
                </v-card-text>
                <v-card-actions>
                    <div class="flex-grow-1"></div>
                    <v-btn color="" text :to="{name: 'importacoes'}">Cancelar</v-btn>
                    <v-btn type="submit" :loading="isLoading" depressed class="primary">
                        Salvar
                    </v-btn>
                </v-card-actions>
            </v-form>
        </v-card>
    </div>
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
        VFileInput,
        VForm,
        VRow,
        VSwitch,
        VTextarea,
        VTextField
    } from 'vuetify/lib'
    import {mapActions, mapGetters} from 'vuex'
    import {getMessage} from '@/utils'

    const strErrorMessage = 'O arquivo anexo deve conter menos que 10MB.';

    export default {
        name: "importacao-form-cadastro",
        components: {
            VForm,
            VTextarea,
            VBtn,
            VCard,
            VCardActions,
            VCardText,
            VCol,
            VContainer,
            VRow,
            VTextField,
            VCardTitle,
            VFileInput,
            VSwitch,
        },
        methods: {
            ...mapActions({
                create: 'importacao/create',
                addToast: 'toast/addToast',
                createAnexo: 'atlas/create',
            }),
            submit(e) {
                e.preventDefault();
                if (this.$refs.form.validate()) {
                    if (!this.inputFile || this.inputFile.size > 10485760) {
                        this.addToast({
                            text: strErrorMessage,
                            color: 'error',
                        });
                        return;
                    }
                    this.cadastrarImportacao();
                }
            },
            cadastrarImportacao() {
                this.isLoading = true;
                let objParams = {
                    no_importacao: this.noImportacao,
                    ds_cabecalho: this.dsCabecalho,
                    in_permite_idoso: this.inPermiteIdoso,
                    in_importar_telefone: this.inImportarTelefone,
                    in_importar_email: this.inImportarEmail,
                    in_importar_endereco: this.inImportarEndereco,
                };
                this.create(objParams).then((idImportacao) => {
                    this.cadastrarAnexo(idImportacao)
                }).catch(error => {
                    this.addToast({
                        text: getMessage(error),
                        color: 'error',
                    });
                    this.isLoading = false;
                })
            },
            cadastrarAnexo(idImportacao) {
                let anexo = this.inputFile;
                if (anexo && anexo.size) {
                    let formData = new FormData;
                    formData.append('anexo', anexo);
                    formData.append('id_referencia', idImportacao);
                    formData.append('ds_recurso', this.constRecursoImportacao);
                    this.createAnexo(formData).then(() => {
                        this.addToast({
                            text: 'Importação cadastrada com sucesso',
                            color: 'success',
                        });
                        this.$router.push({name: 'importacoes'})
                        this.isLoading = false;
                    });
                }
            },
        },
        computed: {
            ...mapGetters({
                constRecursoImportacao: 'atlas/getConstRecursoImportacao',
            }),
        },
        data() {
            return {
                formValid: true,
                rules: {
                    required: value => !!value || 'Obrigatório.',
                },
                noImportacao: null,
                dsCabecalho: null,
                inPermiteIdoso: false,
                inImportarTelefone: true,
                inImportarEmail: true,
                inImportarEndereco: true,
                inputFile: null,
                isLoading: false,
            }
        },
        watch: {
            inputFile() {
                if (this.inputFile && this.inputFile.size > 10485760) {
                    this.addToast({
                        text: strErrorMessage,
                        color: 'error',
                    });
                    return;
                }
                let reader = new FileReader();
                reader.readAsText(this.inputFile);
                reader.onload = () => {
                    this.dsCabecalho = reader.result.split('\n')[0]
                }
            },
        },
    }
</script>