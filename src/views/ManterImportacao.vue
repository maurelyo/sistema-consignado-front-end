<template>
    <v-container class="manter-importacao-wrapper">
        <v-row>
            <v-col cols xs="12" sm="12" md="8" lg="6">
                <importacao-form-cadastro></importacao-form-cadastro>
            </v-col>
            <v-col cols xs="12" sm="12" md="4" lg="3">
                <v-alert
                        class="caption"
                        color="blue-grey"
                        dark
                        dense
                        icon="mdi-information-variant"
                        prominent
                >
                    Favor renomear os títulos das colunas conforme descrito a seguir.<br><br>
                    <div class="font-weight-black">Dados pessoais</div>
                    Nome do cliente * (no_cliente)<br>
                    CPF * (co_cpf)<br>
                    Data de nascimento * (dt_nascimento)<br><br>

                    <div class="font-weight-black">Contato</div>
                    DDD Telefone * (nu_ddd)<br>
                    Número de telefone * (nu_telefone)<br>
                    E-mail * (ds_email)<br><br>

                    <div class="font-weight-black">Endereço</div>
                    UF * (sg_unidade_federativa)<br>
                    Cidade * (no_cidade)<br>
                    Bairro * (no_bairro)<br>
                    Logradouro * (ds_logradouro)<br>
                    Número * (co_numero)<br>
                    Referência (ds_referencia)<br>
                </v-alert>
            </v-col>
        </v-row>
    </v-container>
</template>

<script>
    import {VAlert, VCol, VContainer, VRow} from 'vuetify/lib'
    import './DetalhamentoCliente.scss';
    import ImportacaoFormCadastro from "../components/Importacao/FormCadastro";

    export default {
        name: "manter-importacao",
        components: {
            VAlert,
            VRow,
            VCol,
            VContainer,
            ImportacaoFormCadastro,
        },
    }
</script>