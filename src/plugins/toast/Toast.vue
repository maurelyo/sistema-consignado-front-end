<template>
    <div>
        <v-snackbar
                v-model="snackbar"
                :color="color"
                right
                :timeout="timeout"
                top
        >
            {{ text }}
            <v-btn icon @click="snackbar = false">
                <v-icon>mdi-close</v-icon>
            </v-btn>
        </v-snackbar>
    </div>
</template>

<script>
    import {
        VSnackbar,
        VBtn,
        VIcon,
    } from 'vuetify/lib'
    import {mapGetters} from 'vuex'

    export default {
        name: 'toast',
        components: {
            VSnackbar,
            VBtn,
            VIcon,
        },
        data() {
            return {
                snackbar: false,
                color: 'success',
                timeout: 6000,
                text: '',
            }
        },
        computed: {
            ...mapGetters({
                getLista: 'toast/getLista',
                getUltimoToast: 'toast/getUltimoToast',
            }),
        },
        watch: {
            getLista() {
                // let array clone this.getLista;
                let toast = this.getUltimoToast;
                this.snackbar = true;
                this.text = toast.text;
                this.color = toast.color ? toast.color : 'success';
            }
        }
    }
</script>