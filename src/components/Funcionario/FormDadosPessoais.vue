<template>
    <v-container class="funcionario-form-dados-pessoais-wrapper">
        <v-form ref="form" v-model="formValid" @submit="submit">
            <v-row>
                <v-col cols xs="12" sm="12" md="7" lg="8">
                    <v-text-field :rules="[rules.required]"
                                  label="Nome completo*"
                                  v-model="noFuncionario"></v-text-field>
                </v-col>
                <v-col cols xs="12" sm="12" md="5" lg="4">
                    <v-text-field v-mask="'##/##/####'" label="Data de nascimento"
                                  masked
                                  hint="DD/MM/YYYY" v-model="dtNascimento.value"
                                  :error-messages="dtNascimento.errorMessage"></v-text-field>
                </v-col>
            </v-row>
            <v-btn type="submit" :loading="isLoading" depressed class="primary mt-5">
                Próximo
            </v-btn>
        </v-form>
    </v-container>
</template>

<script>
    // Número do celular
    // Senha
    // Confirmar
    import {VCol, VContainer, VRow, VTextField, VBtn, VForm} from 'vuetify/lib'
    import {mask} from 'vue-the-mask'
    import {mapActions, mapGetters} from 'vuex'
    import moment from 'moment'

    export default {
        name: "funcionario-form-dados-pessoais",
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
        data: () => ({
            formValid: true,
            mask: '##/##/####',
            rules: {
                required: value => !!value || 'Obrigatório.',
            },
            idFuncionario: null,
            noFuncionario: null,
            dtNascimento: {
                value: null,
                valueEnglishFormat: null,
                errorMessage: []
            },
        }),
        watch: {
            getFuncionarioGravar() {
                this.idFuncionario = this.getFuncionarioGravar.id_funcionario;
            }
        },
        methods: {
            submit(e) {
                e.preventDefault();
                if (this.$refs.form.validate() && this.isDataValida(this.dtNascimento.value)) {
                    let promises = [];
                    if (this.idFuncionario) {
                        // Caso exista o registra chama o update
                        promises.push(this.put({
                            id_funcionario: this.idFuncionario,
                            no_funcionario: this.noFuncionario,
                            dt_nascimento: this.dtNascimento.valueEnglishFormat,
                        }))
                    } else {
                        promises.push(this.create({
                            no_funcionario: this.noFuncionario,
                            dt_nascimento: this.dtNascimento.valueEnglishFormat,
                        }).then(() => {
                            // Caso seja um novo cadastro, abre a carteira de clientes
                            return this.createCarteira(this.idFuncionario)
                        }))
                    }
                    Promise.all(promises).then(() => this.goStep(2)).catch(() => {
                        this.addToast({
                            text: 'Erro ao cadastrar dados pessoais',
                            color: 'error',
                        });
                    })
                }
            },
            isDataValida(date) {
                if (date) {
                    let dtNascimento = moment(this.dtNascimento.value, 'DD/MM/YYYY').format('YYYY-MM-DD');
                    if (dtNascimento === 'Invalid date') {
                        this.dtNascimento.errorMessage = ['Data inválida'];
                        return false;
                    }
                    this.dtNascimento.valueEnglishFormat = dtNascimento;
                }
                this.dtNascimento.errorMessage = [];
                return true;
            },
            ...mapActions({
                create: 'funcionario/create',
                put: 'funcionario/put',
                createCarteira: 'funcionario/createCarteira',
                addToast: 'toast/addToast',
            }),
        },
        computed: {
            ...mapGetters({
                isLoading: 'funcionario/isLoading',
                getFuncionarioGravar: 'funcionario/getFuncionarioGravar',
            }),
        },
    }
</script>