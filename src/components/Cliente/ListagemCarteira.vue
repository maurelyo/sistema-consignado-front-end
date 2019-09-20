<template>
    <div class="listagem-carteira-wrapper">
        <v-card-title>
            <v-row class="text-center">
                <v-col cols xs="12" sm="4" md="4" lg="4">
                    Histórico de atendimentos
                </v-col>
                <v-col cols xs="12" sm="4" md="4" lg="4">
                    <v-select
                            id="id_atendimento_situacao"
                            name="id_atendimento_situacao"
                            :items="allSituacao"
                            label="Situação"
                            :loading="isLoadingSituacao"
                            v-model="atendimentoSituacao"
                            item-value="text"
                            clearable
                    ></v-select>
                </v-col>
                <v-col cols xs="12" sm="4" md="4" lg="4">
                    <v-text-field
                            v-model="search"
                            append-icon="mdi-magnify"
                            label="Pesquisar"
                            single-line
                            hide-details
                            class="mb-5"
                    ></v-text-field>
                </v-col>
            </v-row>
        </v-card-title>
        <v-data-table
                :headers="headers"
                :items="all"
                class="elevation-1"
                :loading="isLoading"
                :search="search"
                :sort-by="['dt_atendimento']"
                :sort-desc="[true]"
                item-key="id_atendimento"
        >
            <template v-slot:item.co_cpf="{ item }">
                <div v-if="item.co_cpf" class="col_co_cpf">
                    {{ formatCpf(item.co_cpf) }}
                </div>
            </template>
            <template v-slot:item.no_atendimento_situacao="{ item }">
                <v-chip :color="getColor(item.no_atendimento_situacao)" dark class="text-uppercase">
                    <div v-if="item.no_atendimento_situacao">
                        {{ item.no_atendimento_situacao }}
                    </div>
                    <div v-if="!item.no_atendimento_situacao" class="font-italic">
                        S/atendimento
                    </div>
                </v-chip>
            </template>
            <template v-slot:item.dt_atendimento="{ item }">
                <div v-if="item.dt_atendimento" class="col_dt_atendimento text-uppercase">
                    {{ item.dt_atendimento | moment('H:mm, DD MMM YY') }}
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
                                <v-icon>mdi-dots-horizontal</v-icon>
                            </v-btn>
                        </router-link>
                    </template>
                    <span>Ver mais</span>
                </v-tooltip>
            </template>
        </v-data-table>
    </div>
</template>

<script>
    import {VBtn, VCardTitle, VChip, VCol, VDataTable, VIcon, VRow, VSelect, VTextField, VTooltip} from 'vuetify/lib'
    import {mapActions, mapGetters} from 'vuex'
    import {formatCpf, getColor} from '@/utils'
    import {userFactory} from '@/plugins/auth'
    import './ListagemCarteira.scss'

    export default {
        name: 'listagem-carteira',
        components: {
            VCardTitle, VRow, VCol,
            VTextField,
            VDataTable,
            VChip,
            VIcon,
            VBtn,
            VTooltip,
            VSelect,
        },
        methods: {
            formatCpf,
            getColor,
            ...mapActions({
                fetchAllSituacao: 'atendimento/fetchAllSituacao',
                fetchAllAtendimento: 'atendimento/fetchAll',
            }),
            listarAtendimento() {
                let idFuncionario = userFactory().getFuncionario;
                if (this.$route.params.id_funcionario) {
                    idFuncionario = this.$route.params.id_funcionario;
                }
                if (idFuncionario) {
                    this.fetchAllAtendimento({idFuncionario})
                }
            }
        },
        computed: {
            ...mapGetters({
                allSituacao: 'atendimento/allSituacao',
                isLoadingSituacao: 'atendimento/isLoadingSituacao',
                all: 'atendimento/all',
                isLoading: 'atendimento/isLoadingLista',
                getIdFuncionarioLogado: 'carteiraCliente/getIdFuncionarioLogado',
            }),
        },
        data() {
            return {
                atendimentoSituacao: null,
                headers: [
                    {
                        text: 'Cliente',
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
                        text: 'Situação registrada',
                        align: 'center',
                        value: 'no_atendimento_situacao',
                        filter: (value) => {
                            if (!this.allSituacao || !this.atendimentoSituacao) return true;
                            return value === this.atendimentoSituacao
                        },
                    },
                    {
                        text: 'Data',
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
        mounted() {
            this.fetchAllSituacao();
            this.listarAtendimento()
        },
        watch: {
            getIdFuncionarioLogado() {
                if (this.getIdFuncionarioLogado) {
                    this.listarAtendimento()
                }
            }
        },
    }
</script>