<template>
    <v-container class="lista-funcionario-wrapper">
        <v-row>
            <v-col>
                <listagem></listagem>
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
    import Listagem from '@/components/Funcionario/Listagem';

    export default {
        name: "lista-funcionario",
        components: {
            Listagem,
            VRow,
            VCol,
            VContainer,
        }
    }
</script>