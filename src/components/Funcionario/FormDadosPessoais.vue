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
                Prosseguir
            </v-btn>
        </v-form>
    </v-container>
</template>

<script>
    import {VBtn, VCol, VContainer, VForm, VRow, VTextField} from 'vuetify/lib'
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
        mounted() {
            let idFuncionario = this.$route.params.id_funcionario;
            if (idFuncionario) {
                this.idFuncionario = idFuncionario;
                let funcionario = this.getFuncionarioById(idFuncionario);
                if (!funcionario) {
                    this.fetch(idFuncionario).then(() => {
                        funcionario = this.getFuncionarioById(idFuncionario);
                        if (!funcionario) {
                            this.addToast({
                                text: 'Funcionário não encontrado',
                                color: 'error',
                            });
                            return;
                        }
                        this.noFuncionario = funcionario.no_funcionario;
                        this.dtNascimento.value = moment(funcionario.dt_nascimento).format('DD/MM/YYYY');
                    });
                    return;
                }
                this.noFuncionario = funcionario.no_funcionario;
                this.dtNascimento.value = moment(funcionario.dt_nascimento).format('DD/MM/YYYY');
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
                        }).then((id_funcionario) => {
                            // Caso seja um novo cadastro, abre a carteira de clientes
                            return this.createCarteira(this.idFuncionario).then(() => {
                                this.$router.push({
                                        name: 'manter-funcionario',
                                        params: {id_funcionario}
                                })
                            })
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
                fetch: 'funcionario/fetch',
                createCarteira: 'funcionario/createCarteira',
                addToast: 'toast/addToast',
            }),
        },
        computed: {
            ...mapGetters({
                isLoading: 'funcionario/isLoading',
                getFuncionarioById: 'funcionario/getFuncionarioById',
            }),
        },
    }
</script>