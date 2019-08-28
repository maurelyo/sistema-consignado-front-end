<template>
    <v-card class="cliente-card-situacao-wrapper">
        <v-card-title class="text-uppercase f-black">Situação</v-card-title>
        <v-row>
            <v-col cols="12">
                teste
            </v-col>
        </v-row>
    </v-card>
</template>

<script>
    import {
        VCard,
        VRow,
        VCol,
        VCardTitle,
    } from 'vuetify/lib'

    export default {
        name: "cliente-card-situacao",
        components: {
            VCard,
            VRow,
            VCol,
            VCardTitle,
        }
    }
</script>