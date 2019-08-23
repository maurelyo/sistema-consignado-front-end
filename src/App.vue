<template>
    <v-app>
        <v-app-bar app>
            <v-app-bar-nav-icon @click="drawer = !drawer" color="grey"></v-app-bar-nav-icon>
            <v-btn fab depressed dark color="grey" small>
                <v-icon>mdi-magnify</v-icon>
            </v-btn>
            <div class="flex-grow-1"></div>
            <v-badge
                    overlap
                    color="accent"
                    class="align-self-center badge-new-notification"
            >
                <template v-slot:badge>&nbsp;</template>
                <v-btn icon color="grey">
                    <v-icon>mdi-bell-outline</v-icon>
                </v-btn>
            </v-badge>
            <v-btn icon color="grey">
                <v-icon>mdi-power</v-icon>
            </v-btn>
        </v-app-bar>
        <v-navigation-drawer app
                             bottom
                             v-model="drawer">
            <v-list-item>
                <v-list-item-content>
                    <v-list-item-title class="title">
                        Apolo
                    </v-list-item-title>
                    <v-list-item-subtitle>
                        consignados
                    </v-list-item-subtitle>
                </v-list-item-content>
            </v-list-item>

            <v-divider></v-divider>
            <v-card tile outlined>
                <v-img height="100%"
                       src="@/assets/img/AvatarBackground.jpg">
                    <v-row>
                        <v-col align="center"
                               cols="12" class="py-10 pb-0">
                            <v-avatar
                                    class="profile"
                                    size="112">
                                <v-img src="@/assets/img/default-profile-icon-24.png"></v-img>
                            </v-avatar>
                        </v-col>
                        <v-col align="center" class="py-0">
                            <v-list-item>
                                <v-list-item-content>
                                    <v-list-item-title>Rennan Cabral</v-list-item-title>
                                    <v-list-item-subtitle>Administrador</v-list-item-subtitle>
                                </v-list-item-content>
                            </v-list-item>
                        </v-col>
                    </v-row>
                </v-img>
            </v-card>
            <v-divider></v-divider>
            <v-list dense
                    nav
                    rounded>
                <v-list-item
                        v-for="item in items"
                        :key="item.title"
                        link>
                    <v-list-item-icon>
                        <v-icon>{{ item.icon }}</v-icon>
                    </v-list-item-icon>

                    <v-list-item-content>
                        <v-list-item-title>{{ item.title }}</v-list-item-title>
                    </v-list-item-content>
                </v-list-item>
            </v-list>
        </v-navigation-drawer>
        <v-content>
            <v-container
                    fluid
                    class="grey-container-background fill-height">
                <v-row>
                    <v-col align="center">
                        <v-tooltip top>
                            <template v-slot:activator="{ on }">
                                <span v-on="on">Meu conteúdo</span>
                            </template>
                            <span>Bora</span>
                        </v-tooltip>
                    </v-col>
                </v-row>
            </v-container>
        </v-content>
    </v-app>
</template>

<script>
    import {
        VApp,
        VAppBar,
        VAppBarNavIcon,
        VAvatar,
        VBadge,
        VBtn,
        VCard,
        VCol,
        VContainer,
        VContent,
        VDivider,
        VIcon,
        VImg,
        VList,
        VListItem,
        VListItemContent,
        VListItemIcon,
        VListItemSubtitle,
        VListItemTitle,
        VNavigationDrawer,
        VRow,
        VTooltip
    } from 'vuetify/lib'

    export default {
        components: {
            VNavigationDrawer
            , VApp
            , VAppBar
            , VAppBarNavIcon
            , VContainer
            , VContent
            , VCol
            , VTooltip
            , VRow
            , VIcon
            , VList
            , VListItem
            , VListItemContent
            , VListItemIcon
            , VListItemSubtitle
            , VListItemTitle
            , VDivider
            , VBtn
            , VBadge
            , VImg
            , VAvatar
            , VCard
        },
        data() {
            return {
                drawer: true,
                items: [
                    {title: 'Carteira de Clientes', icon: 'mdi-wallet-outline'},
                    {title: 'Funcionários', icon: 'mdi-account-card-details-outline'},
                    {title: 'Importar .csv', icon: 'mdi-cloud-upload-outline'},
                ],
                right: null,
            }
        }
    }
</script>