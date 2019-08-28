<template>
    <v-container class="detalhamento-cliente-wrapper">
        <v-row align="start" class="fill-height">
            <v-col cols="6">
                <card-dados-pessoais></card-dados-pessoais>
            </v-col>
            <v-col cols="3">
                <card-contato></card-contato>
            </v-col>
            <v-col cols="3">
                <card-situacao></card-situacao>
            </v-col>
        </v-row>
        <v-row align="start">
            <v-col cols="12">
                <card-atendimento></card-atendimento>
            </v-col>
        </v-row>
    </v-container>
</template>

<script>
    import {
        VRow,
        VCol,
        VContainer,
    } from 'vuetify/lib'
    import CardDadosPessoais from '@/components/Cliente/CardDadosPessoais';
    import CardContato from '@/components/Cliente/CardContato';
    import CardSituacao from '@/components/Cliente/CardSituacao';
    import CardAtendimento from '@/components/Cliente/CardAtendimento';
    import './DetalhamentoCliente.scss';

    export default {
        name: "detalhamento-cliente",
        components: {
            VRow,
            VCol,
            VContainer,
            CardDadosPessoais,
            CardContato,
            CardSituacao,
            CardAtendimento,
        }
    }
</script>