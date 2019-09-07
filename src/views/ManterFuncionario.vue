<template>
    <v-container class="manter-funcionario-wrapper">
        <v-row>
            <v-col cols xs="12" sm="12" md="8" lg="6">
                <stepper-manter-cadastro-funcionario></stepper-manter-cadastro-funcionario>
            </v-col>
        </v-row>
    </v-container>
</template>

<script>
    import {VCol, VContainer, VRow,} from 'vuetify/lib'
    import './DetalhamentoCliente.scss';
    import {mapActions} from 'vuex'
    import StepperManterCadastroFuncionario from "../components/Funcionario/StepperManterCadastro";

    export default {
        name: "manter-funcionario",
        components: {
            StepperManterCadastroFuncionario,
            VRow,
            VCol,
            VContainer,
        },
        methods: {
            ...mapActions({
                // fetch: 'funcionario/fetch'
            }),
        },
        created() {
            // let idFuncionario = this.$route.params.id_funcionario;
            // console.log(idFuncionario);
            // this.fetch(idFuncionario).then(() => {
                // this.fetchAllAtendimento(idCliente);
            // });
        }
    }
</script>