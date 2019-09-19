<template>
    <v-container class="detalhamento-cliente-wrapper">
        <v-row>
            <v-col cols xs="12" sm="12" md="4" lg="6">
                <card-dados-pessoais></card-dados-pessoais>
            </v-col>
            <v-col cols xs="12" sm="12" md="4" lg="3">
                <card-contato></card-contato>
            </v-col>
            <v-col cols xs="12" sm="12" md="4" lg="3">
                <card-situacao></card-situacao>
            </v-col>
            <v-col cols="12">
                <card-atendimento></card-atendimento>
            </v-col>
        </v-row>
    </v-container>
</template>

<script>
    import {VCol, VContainer, VRow,} from 'vuetify/lib'
    import CardDadosPessoais from '@/components/Cliente/CardDadosPessoais';
    import CardContato from '@/components/Cliente/CardContato';
    import CardSituacao from '@/components/Cliente/CardSituacao';
    import CardAtendimento from '@/components/Cliente/CardAtendimento';
    import './DetalhamentoCliente.scss';
    import {mapActions} from 'vuex'

    export default {
        name: "detalhamento-cliente",
        components: {
            VRow,
            VCol,
            VContainer,
            CardDadosPessoais,
            CardContato,
            CardSituacao,
            CardAtendimento,
        },
        methods: {
            ...mapActions({
                fetchAllAtendimento: 'carteiraCliente/fetchAllAtendimento',
                fetchCliente: 'carteiraCliente/fetchCliente'
            }),
            recuperarCliente(idCliente) {
                this.fetchCliente(idCliente).then(() => {
                    this.fetchAllAtendimento(idCliente);
                });
            }

        },
        created() {
            this.recuperarCliente(this.$route.params.id_cliente);
        },
        beforeRouteUpdate(to, from, next) {
            // Sempre que houver alteracao do parametro da rota busca novamente do back-end
            let idCliente = to.params.id_cliente;
            this.recuperarCliente(idCliente);
            next()
        }
    }
</script>