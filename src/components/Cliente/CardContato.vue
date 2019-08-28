<template>
    <v-card class="cliente-card-contato-wrapper">
        <v-card-title class="text-uppercase">Contato</v-card-title>
        <v-card-text>
            <v-tabs-items v-model="tab">
                <v-tab-item value="tab-telefone" key="tab-telefone">
                    <v-row>
                        <v-col>
                            telefone
                        </v-col>
                    </v-row>
                    <v-divider></v-divider>
                    <v-row>
                        <v-col align="center">
                            <v-btn depressed text icon-left color="tertiary">
                                <v-icon>mdi-plus-circle</v-icon>Adicionar
                            </v-btn>
                        </v-col>
                    </v-row>
                </v-tab-item>
                <v-tab-item value="tab-email" key="tab-email">
                    <v-row>
                        <v-col>
                            email
                        </v-col>
                    </v-row>
                    <v-divider></v-divider>
                    <v-row>
                        <v-col align="center">
                            <v-btn depressed text icon-left color="tertiary">
                                <v-icon>mdi-plus-circle</v-icon>Adicionar
                            </v-btn>
                        </v-col>
                    </v-row>
                </v-tab-item>
                <v-tab-item value="tab-endereco" key="tab-endereco">
                    <v-row>
                        <v-col>
                            endereco
                        </v-col>
                    </v-row>
                    <v-divider></v-divider>
                    <v-row>
                        <v-col align="center">
                            <v-btn depressed text icon-left color="tertiary">
                                <v-icon>mdi-plus-circle</v-icon>Adicionar
                            </v-btn>
                        </v-col>
                    </v-row>
                </v-tab-item>
            </v-tabs-items>
        </v-card-text>
        <v-bottom-navigation class="elevation-0" color="deep-purple accent-4" :value="tab" shift>
            <v-btn value="tab-telefone" icon @click="tab = 'tab-telefone'" color="secondary">
                <!--<span>Telefone</span>-->
                <v-icon>mdi-phone</v-icon>
            </v-btn>

            <v-btn value="tab-email" icon @click="tab = 'tab-email'" color="secondary">
                <!--<span>E-mail</span>-->
                <v-icon>mdi-email-outline</v-icon>
            </v-btn>

            <v-btn value="tab-endereco" icon @click="tab = 'tab-endereco'" color="secondary">
                <!--<span>Endereço</span>-->
                <v-icon>mdi-map-marker</v-icon>
            </v-btn>
        </v-bottom-navigation>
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
        VTabs,
        VTab,
        VTabItem,
        VTabsItems,
    } from 'vuetify/lib'
    import './CardContato.scss'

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
            VTabs,
            VTab,
            VTabItem,
            VTabsItems,
        },

        data () {
            return {
                tab: 'tab-telefone',
                typex: ['depressed', 'text', 'outlined', 'icon-left'],
            }
        }
    }
</script>