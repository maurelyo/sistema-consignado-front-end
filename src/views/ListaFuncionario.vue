<template>
    <v-container class="lista-funcionario-wrapper">
        <v-row>
            <v-col>
                <listagem></listagem>
            </v-col>
        </v-row>
        <v-btn  :to="'manter-funcionario'"
                fixed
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
    import {VBtn, VCol, VContainer, VIcon, VRow,} from 'vuetify/lib'
    import Listagem from '@/components/Funcionario/Listagem';

    export default {
        name: "lista-funcionario",
        components: {
            Listagem,
            VBtn,
            VIcon,
            VRow,
            VCol,
            VContainer,
        }
    }
</script>