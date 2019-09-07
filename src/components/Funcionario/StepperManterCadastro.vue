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

            <v-stepper-step step="2" :editable="!!idFuncionario">Contato</v-stepper-step>

            <v-stepper-content step="2">
                <funcionario-form-contato :goStep="goStep"></funcionario-form-contato>
            </v-stepper-content>

            <v-stepper-step step="3" :editable="!!idFuncionario">Acesso ao sistema</v-stepper-step>

            <v-stepper-content step="3">
                <v-card
                        class="mb-12"
                        color="grey lighten-1"
                        height="200px"
                ></v-card>

<!--                <v-btn text @click="step = 2">Anterior</v-btn>-->

                <v-btn color="primary" :loading="isLoading">Finalizar</v-btn>
            </v-stepper-content>
        </v-stepper>
    </div>
</template>

<script>
    import {VBtn, VCard, VProgressLinear, VStepper, VStepperContent, VStepperStep,} from 'vuetify/lib'
    import FuncionarioFormDadosPessoais from "./FormDadosPessoais";
    import {mapGetters} from 'vuex'
    import FuncionarioFormContato from "./FormContato";

    export default {
        name: "stepper-manter-cadastro-funcionario",
        components: {
            FuncionarioFormContato,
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
                idFuncionario: null,
                isGravarDadosPessoais: false,
            }
        },
        computed: {
            ...mapGetters({
                isLoading: 'funcionario/isLoading',
                all: 'funcionario/all',
                getFuncionarioById: 'funcionario/getFuncionarioById',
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