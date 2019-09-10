<template>
    <div class="nothing-here-wrapper v-card--disabled" align="center">
        <v-row>
            <v-col><v-icon color="grey" :size="size">mdi-file-hidden</v-icon></v-col>
        </v-row>
        <v-row>
            <v-col>
                <span>{{ message }}</span>
            </v-col>
        </v-row>
    </div>
</template>

<script>
    import {VIcon,VRow, VCol} from 'vuetify/lib'
    import './NothingHere.scss';

    export default {
        name: "nothing-here",
        components: {VIcon,VRow, VCol},
        props: {
            size: {
                type: Number,
                default: 72
            },
            message: {
                type: String,
                default: 'Nada por aqui... está vazio!'
            }
        }
    }
</script>