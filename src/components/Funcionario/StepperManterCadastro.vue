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
                <v-card
                        class="mb-12"
                        color="grey lighten-1"
                        height="200px"
                ></v-card>

                <v-btn
                        color="primary"
                        @click="step = 2"
                >
                    Próximo
                </v-btn>
            </v-stepper-content>

            <v-stepper-step step="2">Acesso ao sistema</v-stepper-step>

            <v-stepper-content step="2">
                <v-card
                        class="mb-12"
                        color="grey lighten-1"
                        height="200px"
                ></v-card>

                <v-btn text @click="step = 1">Anterior</v-btn>

                <v-btn color="primary">Concluir</v-btn>
            </v-stepper-content>
        </v-stepper>
    </div>
</template>

<script>
    import {VBtn, VCard, VProgressLinear, VStepper, VStepperContent, VStepperStep,} from 'vuetify/lib'

    export default {
        name: "stepper-manter-cadastro-funcionario",
        components: {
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
                isLoading: true,
            }
        },
    }
</script>