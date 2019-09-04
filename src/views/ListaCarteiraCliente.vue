<template>
    <v-container class="lista-carteira-cliente-wrapper">
        <v-row>
            <v-col>
                <listagem-carteira></listagem-carteira>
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
    import ListagemCarteira from '@/components/Cliente/ListagemCarteira';

    export default {
        name: "lista-carteira-cliente",
        components: {
            ListagemCarteira,
            VRow,
            VCol,
            VContainer,
        }
    }
</script>