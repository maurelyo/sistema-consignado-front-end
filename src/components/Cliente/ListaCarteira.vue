<template>
    <div class="lista-carteira-wrapper">
        <v-card-title>
            Carteira de Clientes
            <div class="flex-grow-1"></div>
            <v-text-field
                    v-model="search"
                    append-icon="mdi-magnify"
                    label="Pesquisar"
                    single-line
                    hide-details
            ></v-text-field>
        </v-card-title>
        <v-data-table
                :headers="headers"
                :items="items"
                hide-default-footer
                class="elevation-1"
                :loading="isLoading"
                :search="search"
                :sort-by="['no_cliente', 'no_atendimento_situacao']"
                :sort-desc="[false, true]"
                item-key="id_cliente"
        >
            <template v-slot:item.no_atendimento_situacao="{ item }">
                <v-chip :color="getColor(item.no_atendimento_situacao)" dark>{{ item.no_atendimento_situacao }}</v-chip>
            </template>
            <template v-slot:item.action="{ item }">
                <v-tooltip top>
                    <template v-slot:activator="{ on }">
                        <v-btn icon color="grey darken-1" v-on="on">
                            <v-icon>mdi-dots-horizontal</v-icon>
                        </v-btn>
                    </template>
                    <span>Ver mais</span>
                </v-tooltip>
            </template>
        </v-data-table>
    </div>
</template>

<script>
    import {
        VCardTitle,
        VTextField,
        VDataTable,
        VChip,
        VIcon,
        VBtn,
        VTooltip,
    } from 'vuetify/lib'

    export default {
        name: 'lista-carteira',
        components: {
            VCardTitle,
            VTextField,
            VDataTable,
            VChip,
            VIcon,
            VBtn,
            VTooltip,
        },
        methods: {
            redirect(item) {
                console.log(item);
            },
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
        },
        data() {
            return {
                headers: [
                    {
                        text: 'Nome',
                        align: 'left',
                        value: 'no_cliente',
                    },
                    {
                        text: 'CPF',
                        align: 'center',
                        sortable: false,
                        value: 'co_cpf',
                    },
                    {
                        text: 'Situação',
                        align: 'center',
                        value: 'no_atendimento_situacao',
                    },
                    {
                        text: '',
                        align: 'center',
                        sortable: false,
                        value: 'action',
                    },
                ],
                isLoading: false,
                search: '',
                items: [
                    {
                        id_cliente: 1,
                        no_cliente: 'CARLOS ALBERTO MUYLAERT',
                        co_cpf: '03253926176',
                        id_atendimento_situacao: 1,
                        no_atendimento_situacao: 'FECHADO',
                    },
                    {
                        id_cliente: 2,
                        no_cliente: 'ROBÉRTA VILASBOAS',
                        co_cpf: '03128664102',
                        id_atendimento_situacao: 1,
                        no_atendimento_situacao: 'AGENDADO',
                    },
                ],
            }
        }
    }
</script>