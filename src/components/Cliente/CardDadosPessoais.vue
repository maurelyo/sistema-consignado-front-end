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
            <v-col class="text-right">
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
                <v-col cols xs="12" sm="4" md="12" lg="4" class="f500 mb-n5">
                    Data de nascimento:
                </v-col>
                <v-col cols xs="12" sm="8" md="12" lg="8" class="font-weight-black">
                    {{ cliente.dt_nascimento | moment('DD/MM/YYYY') }}
                </v-col>
            </v-row>
            <v-row class="mb-n5" v-if="cliente.dt_nascimento">
                <v-col cols xs="12" sm="4" md="12" lg="4" class="f500 mb-n5">
                    Idade:
                </v-col>
                <v-col cols xs="12" sm="8" md="12" lg="8" class="font-weight-black">
                    {{ cliente.dt_nascimento | moment('from', 'now', true) }}
                </v-col>
            </v-row>
            <v-row class="mb-n5" v-if="cliente.co_cpf">
                <v-col cols xs="12" sm="4" md="12" lg="4" class="f500 mb-n5">
                    CPF:
                </v-col>
                <v-col cols xs="12" sm="8" md="12" lg="8" class="font-weight-black">
                    {{ formatCpf(cliente.co_cpf) }}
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
    import {formatCpf} from '@/utils'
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
            formatCpf,
            ...mapActions({
                fetchCliente: 'carteiraCliente/fetchCliente'
            }),
        },
        computed: {
            ...mapGetters({
                isLoading: 'carteiraCliente/isLoading',
                getClienteById: 'carteiraCliente/getClienteById',
                all: 'carteiraCliente/all'
            }),
        },
        data () {
            return {
                cliente: null
            }
        },
        watch: {
            all() {
                this.cliente = this.getClienteById(this.$route.params.id_cliente);
            }
        }
    }
</script>