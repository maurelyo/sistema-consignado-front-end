<template>
    <v-card class="cliente-card-situacao-wrapper">
        <v-card-title class="text-uppercase f-black">Situação</v-card-title>
        <v-list shaped>
            <v-list-item-group v-model="item" color="primary">
                <v-list-item color="primary" key="item">
                    <v-list-item-content>
                        <v-list-item-title>teste</v-list-item-title>
                    </v-list-item-content>
                </v-list-item>
            </v-list-item-group>
        </v-list>
        <v-card-text>
            <!--<v-row>-->
                <!--<v-col cols="12">-->
                    <!--teste-->
                <!--</v-col>-->
            <!--</v-row>-->
        </v-card-text>
    </v-card>
</template>

<script>
    import {
        VBottomNavigation,
        VBtn,
        VCard,
        VCardText,
        VCardTitle,
        VCol,
        VDivider,
        VIcon,
        VList,
        VListItem,
        VListItemContent,
        VListItemGroup,
        VListItemIcon,
        VListItemSubtitle,
        VListItemTitle,
        VRow,
        VTabItem,
        VTabsItems,
    } from 'vuetify/lib'

    export default {
        name: "cliente-card-situacao",
        components: {
            VListItemGroup,
            VListItemIcon,
            VBottomNavigation,
            VBtn,
            VCard,
            VCardText,
            VCardTitle,
            VCol,
            VDivider,
            VIcon,
            VList,
            VListItem,
            VListItemContent,
            VListItemSubtitle,
            VListItemTitle,
            VRow,
            VTabItem,
            VTabsItems,
        },
        data() {
            return {
                item: 'item'
            }
        }
    }
</script>