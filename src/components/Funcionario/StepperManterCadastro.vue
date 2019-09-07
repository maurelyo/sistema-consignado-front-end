<template>
    <div class="stepper-manter-cadastro-funcionario-wrapper">
        <v-progress-linear
                indeterminate
                color="primary"
                v-if="isLoading"
        ></v-progress-linear>
        <v-stepper v-model="step" vertical>
            <v-stepper-step step="1" editable :complete="!!idFuncionario">Dados pessoais</v-stepper-step>

            <v-stepper-content step="1">
                <funcionario-form-dados-pessoais :goStep="goStep"></funcionario-form-dados-pessoais>
            </v-stepper-content>

            <v-stepper-step step="2" :editable="!!idFuncionario">Contato</v-stepper-step>

            <v-stepper-content step="2">
                <funcionario-form-contato :goStep="goStep"></funcionario-form-contato>
            </v-stepper-content>

            <v-stepper-step step="3" :editable="!!idFuncionario">Acesso ao sistema</v-stepper-step>

            <v-stepper-content step="3">
                <funcionario-form-acesso :goStep="goStep"></funcionario-form-acesso>
            </v-stepper-content>
        </v-stepper>
    </div>
</template>

<script>
    import {VProgressLinear, VStepper, VStepperContent, VStepperStep,} from 'vuetify/lib'
    import FuncionarioFormDadosPessoais from "./FormDadosPessoais";
    import {mapGetters} from 'vuex'
    import FuncionarioFormContato from "./FormContato";
    import FuncionarioFormAcesso from "./FormAcesso";

    export default {
        name: "stepper-manter-cadastro-funcionario",
        components: {
            FuncionarioFormAcesso,
            FuncionarioFormContato,
            FuncionarioFormDadosPessoais,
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
            this.idFuncionario = this.$route.params.id_funcionario;
        }
    }
</script>