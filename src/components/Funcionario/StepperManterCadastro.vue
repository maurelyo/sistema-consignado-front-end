<template>
    <div class="stepper-manter-cadastro-funcionario-wrapper">
        <v-progress-linear
                indeterminate
                color="primary"
                v-if="isLoading"
        ></v-progress-linear>
        <v-stepper v-model="step" vertical>
            <v-stepper-step step="1" editable>Dados pessoais</v-stepper-step>

            <v-stepper-content step="1">
                <funcionario-form-dados-pessoais :goStep="goStep"></funcionario-form-dados-pessoais>
            </v-stepper-content>

            <v-stepper-step step="2" editable>Contato</v-stepper-step>

            <v-stepper-content step="2">
                <v-card
                        class="mb-12"
                        color="grey lighten-1"
                        height="200px"
                ></v-card>

<!--                <v-btn text @click="step = 1">Anterior</v-btn>-->

                <v-btn color="primary" @click="step = 3" :loading="isLoading">Próximo</v-btn>
            </v-stepper-content>

            <v-stepper-step step="3" editable>Acesso ao sistema</v-stepper-step>

            <v-stepper-content step="3">
                <v-card
                        class="mb-12"
                        color="grey lighten-1"
                        height="200px"
                ></v-card>

<!--                <v-btn text @click="step = 2">Anterior</v-btn>-->

                <v-btn color="primary" :loading="isLoading">Terminar</v-btn>
            </v-stepper-content>
        </v-stepper>
    </div>
</template>

<script>
    import {VBtn, VCard, VProgressLinear, VStepper, VStepperContent, VStepperStep,} from 'vuetify/lib'
    import FuncionarioFormDadosPessoais from "./FormDadosPessoais";
    import {mapGetters} from 'vuex'

    export default {
        name: "stepper-manter-cadastro-funcionario",
        components: {
            FuncionarioFormDadosPessoais,
            VBtn,
            VCard,
            VProgressLinear,
            VStepper,
            VStepperContent,
            VStepperStep,
        },
        data() {
            return {
                step: 1,
                idFuncionario: '',
                isGravarDadosPessoais: false,
            }
        },
        computed: {
            ...mapGetters({
                isLoading: 'funcionario/isLoading',
            }),
        },
        methods: {
            goStep(intStep) {
                this.step = intStep
            },
        },
        mounted() {
            let idFuncionario = this.$route.params.id_funcionario;
            if (idFuncionario) {
                this.idFuncionario = idFuncionario;
            }
        }
    }
</script>