<template>
    <v-card class="cliente-card-contato-wrapper">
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
    } from 'vuetify/lib'

    export default {
        name: "cliente-card-contato",
        components: {
            VCard,
            VRow,
            VCol,
        }
    }
</script>