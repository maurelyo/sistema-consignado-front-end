<template>
    <v-card class="cliente-card-dados-pessoais-wrapper"
            color="primary"
            dark>
        <v-card-title>CLIENTE</v-card-title>
        <v-card-actions>
            <v-avatar color="#081365">
                <v-icon dark>mdi-account-outline</v-icon>
            </v-avatar>
        </v-card-actions>
        <v-card-text class="white--text">
            <v-row>
                <v-col cols="12">
                   CARLOS ALBERTO
                </v-col>
            </v-row>
            <v-divider></v-divider>
            <v-row>
                <v-col cols="12">
                    Data de nascimento: <span class="font-weight-black">03/02/1990</span>
                </v-col>
            </v-row>
            <v-row>
                <v-col cols="12">
                    CPF: <span class="font-weight-black">032.539.261-76</span>
                </v-col>
            </v-row>
        </v-card-text>
    </v-card>
</template>

<script>
    import {
        VCard,
        VRow,
        VCol,
        VCardText,
        VCardTitle,
        VCardActions,
        VDivider,
        VIcon,
        VAvatar,
    } from 'vuetify/lib';
    // import './CardDadosPessoais.scss';

    export default {
        name: "cliente-card-dados-pessoais",
        components: {
            VCard,
            VRow,
            VCol,
            VCardText,
            VCardTitle,
            VCardActions,
            VDivider,
            VIcon,
            VAvatar,
        }
    }
</script>