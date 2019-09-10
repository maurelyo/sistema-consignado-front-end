<template>
    <div class="listagem-carteira-wrapper">
        <v-card-title>
            Minha carteira de clientes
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
                :items="all()"
                hide-default-footer
                class="elevation-1"
                :loading="isLoading"
                :search="search"
                :sort-by="['no_cliente', 'no_atendimento_situacao']"
                :sort-desc="[false, true]"
                item-key="id_cliente"
        >
            <template v-slot:item.co_cpf="{ item }">
                <div v-if="item.co_cpf">
                    {{ formatCpf(item.co_cpf) }}
                </div>
            </template>
            <template v-slot:item.no_atendimento_situacao="{ item }">
                <v-chip :color="getColor(item.no_atendimento_situacao)" dark class="text-uppercase">
                    <div v-if="item.no_atendimento_situacao">
                        {{ item.no_atendimento_situacao }}
                    </div>
                    <div v-if="!item.no_atendimento_situacao" class="font-italic">
                        S/ atendimento
                    </div>
                </v-chip>
            </template>
            <template v-slot:item.dt_atendimento="{ item }">
                <div v-if="item.dt_atendimento">
                    {{ item.dt_atendimento | moment('LL [às] HH:MM') }}
                </div>
                <div v-if="!item.dt_atendimento" class="font-italic">
                    Não realizado
                </div>
            </template>
            <template v-slot:item.ds_observacao="{ item }">
                <div v-if="item.ds_observacao">
                    {{ item.ds_observacao }}
                </div>
                <div v-if="!item.ds_observacao" class="font-italic">
                    Sem observações.
                </div>
            </template>
            <template v-slot:item.action="{ item }">
                <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                        <router-link :to="{ name: 'detalhar-cliente', params: { id_cliente: item.id_cliente } }"
                                     v-slot="{ href, route, navigate, isActive, isExactActive }">
                            <v-btn :href="href" @click="navigate" link icon color="grey darken-1" v-on="on">
                                <v-icon>mdi-account-card-details-outline</v-icon>
                            </v-btn>
                        </router-link>
                    </template>
                    <span>Detalhar</span>
                </v-tooltip>
            </template>
        </v-data-table>
    </div>
</template>

<script>
    import {VBtn, VCardTitle, VChip, VDataTable, VIcon, VTextField, VTooltip,} from 'vuetify/lib'
    import {mapActions, mapGetters} from 'vuex'
    import {getColor, formatCpf} from '@/utils'

    export default {
        name: 'listagem-carteira',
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
            getColor: (noAtendimentoSituacao) => {
                return getColor(noAtendimentoSituacao);
            },
            ...mapActions({
                fetchAllCliente: 'carteiraCliente/fetchAllCliente'
            }),
            ...mapGetters({
                all: 'carteiraCliente/all',
            }),
        },
        computed: {
            ...mapGetters({
                isLoading: 'carteiraCliente/isLoading'
            }),
        },
        data() {
            return {
                formatCpf,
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
                        text: 'Último atendimento',
                        align: 'center',
                        value: 'dt_atendimento',
                    },
                    {
                        text: 'Observações',
                        align: 'left',
                        value: 'ds_observacao',
                    },
                    {
                        text: '',
                        align: 'center',
                        sortable: false,
                        value: 'action',
                    },
                ],
                search: '',
            }
        },
        mounted () {
            this.fetchAllCliente()
        }
    }
</script>