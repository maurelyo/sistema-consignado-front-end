<template>
    <v-container class="lista-importacao-wrapper">
        <v-row>
            <v-col>
                <listagem></listagem>
            </v-col>
        </v-row>
        <v-tooltip left>
            <template v-slot:activator="{ on }">
                <v-btn  :to="{name: 'manter-importacao'}"
                        fixed
                        dark
                        fab
                        bottom
                        right
                        v-on="on"
                        color="primary">
                    <v-icon>mdi-plus</v-icon>
                </v-btn>
            </template>
            <span>Criar importação</span>
        </v-tooltip>
    </v-container>
</template>

<script>
    import {VBtn, VCol, VContainer, VIcon, VRow,VTooltip} from 'vuetify/lib'
    import Listagem from '@/components/Importacao/Listagem';

    export default {
        name: "lista-importacao",
        components: {
            Listagem,
            VBtn,
            VIcon,
            VRow,
            VCol,
            VContainer,
            VTooltip,
        }
    }
</script>