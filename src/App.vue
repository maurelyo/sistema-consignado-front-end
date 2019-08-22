<template>
    <v-app id="apolo">
        <v-app-bar
                app
                clipped-left
                color="amber"
        >
            <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon>
            <span class="title ml-12 mr-12">Google&nbsp;<span class="font-weight-light">Keep</span></span>
            <v-text-field
                    solo-inverted
                    flat
                    hide-details
                    label="Search"
                    prepend-inner-icon="search"
            ></v-text-field>
            <div class="flex-grow-1"></div>
        </v-app-bar>
        <v-navigation-drawer app
                             bottom
                             permanent
        >
            <v-list-item>
                <v-list-item-content>
                    <v-list-item-title class="title">
                        Application
                    </v-list-item-title>
                    <v-list-item-subtitle>
                        subtext
                    </v-list-item-subtitle>
                </v-list-item-content>
            </v-list-item>

            <v-divider></v-divider>

            <v-list
                    dense
                    nav
                    rounded
            >
                <v-list-item
                        v-for="item in items"
                        :key="item.title"
                        link
                >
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
                    class="grey lighten-4 fill-height"
            >
                <v-row
                        justify="center"
                        align="center"
                >
                    <v-col class="shrink">
                        <v-tooltip right>
                            <span>Source</span>
                        </v-tooltip>
                        <v-tooltip right>
                            <span>Codepen</span>
                        </v-tooltip>
                    </v-col>
                </v-row>
            </v-container>
        </v-content>
    </v-app>
</template>

<script>
    import {
        VNavigationDrawer
        , VApp
        , VAppBar
        , VAppBarNavIcon
        , VContainer
        , VContent
        , VCol
        , VTooltip
        , VTextField
        , VRow
        , VIcon
        , VList
        , VListItem
        , VListItemContent
        , VListItemIcon
        , VListItemSubtitle
        , VListItemTitle
        , VDivider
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
            , VTextField
            , VRow
            , VIcon
            , VList
            , VListItem
            , VListItemContent
            , VListItemIcon
            , VListItemSubtitle
            , VListItemTitle
            , VDivider
        },
        data () {
            return {
                items: [
                    { title: 'Carteira de Clientes', icon: 'mdi-wallet-outline' },
                    { title: 'Funcionários', icon: 'mdi-account-card-details-outline' },
                    { title: 'Importar .csv', icon: 'mdi-cloud-upload-outline' },
                ],
                right: null,
            }
        }
    }
</script>