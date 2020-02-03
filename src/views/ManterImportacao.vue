<template>
    <v-container class="manter-importacao-wrapper">
        <v-row>
            <v-col cols xs="12" sm="12" md="8" lg="6">
                <importacao-form-cadastro></importacao-form-cadastro>
            </v-col>
        </v-row>
    </v-container>
</template>

<script>
    import {VCol, VContainer, VRow,} from 'vuetify/lib'
    import './DetalhamentoCliente.scss';
    import ImportacaoFormCadastro from "../components/Importacao/FormCadastro";

    export default {
        name: "manter-importacao",
        components: {
            VRow,
            VCol,
            VContainer,
            ImportacaoFormCadastro,
        },
    }
</script>