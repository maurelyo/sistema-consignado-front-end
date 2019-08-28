<template>
    <v-card class="cliente-card-contato-wrapper">
        <v-card-title class="text-uppercase">Contato</v-card-title>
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
                <v-col cols="12" class="text-center">
                    <v-btn class="ma-2" tile outlined color="success">
                        <v-icon left>mdi-pencil</v-icon> Adicionar
                    </v-btn>
                </v-col>
            </v-row>
        </v-card-text>
        <v-card-actions>
            <v-bottom-navigation class="elevation-0" color="deep-purple accent-4" value="1">
            <v-btn icon>
                <!--<span>Telefone</span>-->
                <v-icon>mdi-phone</v-icon>
            </v-btn>

            <v-btn icon>
                <!--<span>E-mail</span>-->
                <v-icon>mdi-email-outline</v-icon>
            </v-btn>

            <v-btn icon>
                <!--<span>Endereço</span>-->
                <v-icon>mdi-map-marker</v-icon>
            </v-btn>
        </v-bottom-navigation>
        </v-card-actions>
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
        VBtn,
        VBottomNavigation,
    } from 'vuetify/lib'

    export default {
        name: "cliente-card-contato",
        components: {
            VCard,
            VRow,
            VCol,
            VCardText,
            VCardTitle,
            VCardActions,
            VDivider,
            VIcon,
            VBtn,
            VBottomNavigation,
        }
    }
</script>