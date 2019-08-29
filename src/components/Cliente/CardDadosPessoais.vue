<template>
    <v-card class="cliente-card-dados-pessoais-wrapper"
            color="primary"
            dark>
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
            <v-row class="mb-n5">
                <v-col cols="12" class="f500">
                    Data de nascimento:
                    <span class="font-weight-black">{{ cliente.dt_nascimento | moment('DD/MM/YYYY') }}</span>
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
    import {VAvatar, VCard, VCardText, VCardTitle, VCol, VContainer, VDivider, VIcon, VRow,} from 'vuetify/lib';
    import {mapGetters, mapActions} from 'vuex'
    import './CardDadosPessoais.scss';

    export default {
        name: "cliente-card-dados-pessoais",
        components: {
            VAvatar, VCard, VCardText, VCardTitle, VCol, VContainer, VDivider, VIcon, VRow,
        },
        methods: {
            getColor (noSituacaoSolicitacao) {
                let color = '';
                switch (noSituacaoSolicitacao.toLowerCase()) {
                    case 'fechado':
                        color = 'green';
                        break;
                    case 'agendado':
                        color = 'orange';
                        break;
                    default:
                        color = 'red';
                        break;
                }
                return color;
            },
            ...mapActions({
                fetchAll: 'carteiraCliente/fetchAll'
            }),
            ...mapGetters({
                getById: 'carteiraCliente/getById'
            }),
        },
        data () {
            return {
                cliente: {}
            }
        },
        mounted() {
            this.fetchAll().then(() => {
                this.cliente = this.$store.getters['carteiraCliente/getById'](this.$route.params.id_cliente);
            });
        }
    }
</script>