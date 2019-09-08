<template>
    <v-container class="funcionario-form-acesso-wrapper">
        <v-form ref="form" v-model="formValid" @submit="submit">
            <v-row>
                <v-col cols xs="12" sm="12" md="12" lg="6">
                    <v-text-field :rules="[rules.required]"
                                  label="Como gostaria de ser chamado?*"
                                  v-model="noUsuario"></v-text-field>
                </v-col>
                <v-col cols xs="12" sm="12" md="12" lg="6">
                    <v-select
                            id="id_perfil"
                            name="id_perfil"
                            :items="allPerfil"
                            label="Perfil*"
                            :loading="isLoadingPerfil"
                            v-model="idPerfil"
                            :rules="[rules.required]"
                    ></v-select>
                </v-col>
            </v-row>
            <v-row>
                <v-col>
                    <v-text-field  :rules="[rules.required, rules.email]"
                                   label="E-mail*"
                                   v-model="dsEmail"></v-text-field>
                </v-col>
            </v-row>
            <v-btn type="submit" :loading="isLoading" depressed class="primary mt-5">
                Finalizar
            </v-btn>
        </v-form>
    </v-container>
</template>

<script>
    import {VBtn, VCol, VContainer, VForm, VRow, VTextField, VSelect} from 'vuetify/lib'
    import {mask} from 'vue-the-mask'
    import {mapActions, mapGetters} from 'vuex'
    import {rulesValidationForm} from '@/utils'

    export default {
        name: "funcionario-form-acesso",
        components: {
            VCol, VContainer, VRow, VTextField, VBtn, VForm, VSelect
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
                rules: rulesValidationForm,
                idUsuario: null,
                noUsuario: null,
                dsEmail: null,
                idPerfil: null,
            }
        },
        mounted() {
            if (this.$route.params.id_funcionario) {
                this.fetchUsuario(this.$route.params.id_funcionario).then(response => {
                    if (response) {
                        this.idUsuario = response.usuario.id_usuario;
                        this.noUsuario = response.usuario.no_usuario;
                        this.dsEmail = response.usuario.ds_email;
                        this.idPerfil = response.usuario.id_perfil;
                    }
                });
            }
            if (this.allPerfil.length === 1) {
                this.fetchAllPerfil()
            }
        },
        methods: {
            async submit(e) {
                e.preventDefault();
                if (this.$refs.form.validate()) {
                    await this.getUsuarioFuncionarioById();
                    let acao = '';
                    if (this.idUsuario) {
                        // Caso exista o registro chama o update
                        acao = 'putUsuario'
                    } else {
                        acao = 'createUsuario';
                    }

                    this[acao]({
                        id_funcionario: this.$route.params.id_funcionario,
                        no_usuario: this.noUsuario,
                        ds_email: this.dsEmail,
                        id_perfil: this.idPerfil,
                    }).then((response) => {
                        if (response) {
                            this.$router.push({name: 'funcionarios'})
                        }
                    })
                }
            },
            async getUsuarioFuncionarioById() {
                let funcionario = this.getFuncionarioById(this.$route.params.id_funcionario);
                if (funcionario && funcionario.usuario && funcionario.usuario.id_usuario) {
                    this.idUsuario = funcionario.usuario.id_usuario;
                }
            },
            ...mapActions({
                createUsuario: 'funcionario/createUsuario',
                putUsuario: 'funcionario/putUsuario',
                fetchUsuario: 'funcionario/fetchUsuario',
                addToast: 'toast/addToast',
                fetchAllPerfil: 'funcionario/fetchAllPerfil',
            }),
        },
        computed: {
            ...mapGetters({
                all: 'funcionario/all',
                isLoading: 'funcionario/isLoading',
                getFuncionarioById: 'funcionario/getFuncionarioById',
                isLoadingPerfil: 'funcionario/isLoadingPerfil',
                allPerfil: 'funcionario/allPerfil',
            }),
        },
    }

</script>