<template>
    <v-container class="funcionario-form-contato-wrapper">
        <v-form ref="form" v-model="formValid" @submit="submit">
            <v-row>
                <v-col cols xs="12" sm="6" md="4" lg="4">
                    <v-text-field label="Número de celular"
                                  masked
                                  v-mask="mask"
                                  v-model="nuTelefone"></v-text-field>
                </v-col>
            </v-row>
            <v-btn type="submit" :loading="isLoading" depressed class="primary mt-5">
                Prosseguir
            </v-btn>
        </v-form>
    </v-container>
</template>

<script>
    import {VCol, VContainer, VRow, VTextField, VBtn, VForm} from 'vuetify/lib'
    import {mask} from 'vue-the-mask'
    import {mapActions, mapGetters} from 'vuex'
    import {sanitizeTelefone} from '@/utils'

    export default {
        name: "funcionario-form-contato",
        components: {
            VCol, VContainer, VRow, VTextField, VBtn, VForm
        },
        directives: {
            mask,
        },
        props: {
            goStep: {
                type: Function,
                required: true
            },
        },
        data() {
            return {
                formValid: true,
                mask: '(##) #####-####',
                idTelefone: null,
                nuTelefone: null
            }
        },
        mounted() {
            if (this.$route.params.id_funcionario) {
                this.fetchAllTelefone(this.$route.params.id_funcionario).then(response => {
                    if (response) {
                        this.idTelefone = response.id_telefone;
                        this.nuTelefone = response.telefone.nu_telefone;
                    }
                });
            }
        },
        methods: {
            async submit(e) {
                e.preventDefault();
                await this.getIdTelefoneFuncionarioById();
                if (this.$refs.form.validate() && (this.nuTelefone || this.idTelefone)) {
                    let promises = [];
                    // return;
                    if (this.idTelefone) {
                        // Caso exista o registra chama o update
                        promises.push(this.putTelefone({
                            id_funcionario: this.$route.params.id_funcionario,
                            id_telefone: this.idTelefone,
                            nu_telefone: sanitizeTelefone(this.nuTelefone),
                        }))
                    } else {
                        promises.push(this.createTelefone({
                            id_funcionario: this.$route.params.id_funcionario,
                            nu_telefone: sanitizeTelefone(this.nuTelefone),
                        }))
                    }
                    Promise.all(promises).then(() => this.goStep(3)).catch(() => {
                        this.addToast({
                            text: 'Erro ao salvar dados de contato',
                            color: 'error',
                        });
                    })
                } else {
                    this.goStep(3)
                }
            },
            async getIdTelefoneFuncionarioById() {
                let funcionario = this.getFuncionarioById(this.$route.params.id_funcionario);
                if (funcionario && funcionario.telefone && funcionario.telefone.id_telefone) {
                    this.idTelefone = funcionario.telefone.id_telefone;
                }
            },
            ...mapActions({
                createTelefone: 'funcionario/createTelefone',
                putTelefone: 'funcionario/putTelefone',
                addToast: 'toast/addToast',
                fetchAllTelefone: 'funcionario/fetchAllTelefone',
            }),
        },
        computed: {
            ...mapGetters({
                all: 'funcionario/all',
                isLoading: 'funcionario/isLoading',
                getFuncionarioById: 'funcionario/getFuncionarioById',
            }),
        },
    }

</script>