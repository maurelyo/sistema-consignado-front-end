<template>
    <v-container class="carteira-cliente-wrapper" fluid>
        <v-row align="start" class="fill-height">
            <v-col>
                <lista-carteira></lista-carteira>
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
    import ListaCarteira from '../components/Cliente/ListaCarteira';

    export default {
        name: "carteira-cliente",
        components: {
            ListaCarteira,
            VRow,
            VCol,
            VContainer,
        }
    }
</script>