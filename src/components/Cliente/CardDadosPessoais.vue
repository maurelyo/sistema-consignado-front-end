<template>
    <v-card class="cliente-card-dados-pessoais-wrapper"
            color="primary"
            dark v-if="cliente">
        <v-progress-linear
                indeterminate
                color="yellow darken-2"
                v-if="isLoading"
        ></v-progress-linear>
        <v-card-title class="text-uppercase">Cliente</v-card-title>
        <v-row class="mt-n10">
            <v-col align="right">
                <v-container class="pr-5">
                    <v-avatar color="#081365">
                        <v-icon dark>mdi-account-outline</v-icon>
                    </v-avatar>
                </v-container>
            </v-col>
        </v-row>
        <v-card-text class="white--text">
            <v-row>
                <v-col cols="12" class="no-cliente text-uppercase">
                   {{ cliente.no_cliente }}
                </v-col>
            </v-row>
            <v-divider></v-divider>
            <v-row class="mb-n5" v-if="cliente.dt_nascimento">
                <v-col cols="12" class="f500">
                    Data de nascimento:
                    <span class="font-weight-black">
                        {{ cliente.dt_nascimento | moment('DD/MM/YYYY') }}
                    </span>
                </v-col>
            </v-row>
            <v-row>
                <v-col cols="12" class="f500">
                    CPF: <span class="font-weight-black">{{ cliente.co_cpf }}</span>
                </v-col>
            </v-row>
        </v-card-text>
    </v-card>
</template>

<script>
    import {
        VAvatar,
        VCard,
        VCardText,
        VCardTitle,
        VCol,
        VContainer,
        VDivider,
        VIcon,
        VProgressLinear,
        VRow,
    } from 'vuetify/lib';
    import {mapActions, mapGetters} from 'vuex'
    import './CardDadosPessoais.scss';

    export default {
        name: "cliente-card-dados-pessoais",
        components: {
            VAvatar,
            VCard,
            VCardText,
            VCardTitle,
            VCol,
            VContainer,
            VDivider,
            VIcon,
            VProgressLinear,
            VRow,
        },
        methods: {
            ...mapActions({
                fetchCliente: 'carteiraCliente/fetchCliente'
            }),
        },
        computed: {
            ...mapGetters({
                isLoading: 'carteiraCliente/isLoading',
                getClienteById: 'carteiraCliente/getClienteById'
            }),
        },
        data () {
            return {
                cliente: null,
            }
        },
        mounted() {
            let idCliente = this.$route.params.id_cliente;
            this.cliente = this.getClienteById(idCliente);
            if (!this.cliente) {
                this.fetchCliente(idCliente).then(() => {
                    this.cliente = this.getClienteById(idCliente);
                });
            }
        }
    }
</script>