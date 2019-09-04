<template>
    <v-container class="lista-funcionario-wrapper">
        <v-row>
            <v-col>
                <listagem></listagem>
            </v-col>
        </v-row>
        <v-btn
                absolute
                dark
                fab
                bottom
                right
                color="primary"
        >
            <v-icon>mdi-plus</v-icon>
        </v-btn>
    </v-container>
</template>

<script>
    import {
        VRow,
        VCol,
        VBtn,
        VIcon,
        VCard,
        VCardText,
        VContainer,
    } from 'vuetify/lib'
    import Listagem from '@/components/Funcionario/Listagem';

    export default {
        name: "lista-funcionario",
        components: {
            VCard,
            VCardText,
            Listagem,
            VBtn,
            VIcon,
            VRow,
            VCol,
            VContainer,
        }
    }
</script>