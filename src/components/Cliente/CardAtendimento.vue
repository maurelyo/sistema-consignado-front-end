<template>
    <v-card class="cliente-card-atendimento-wrapper">
            <v-tabs color="secondary" grow>
                <v-tab>Atendimentos</v-tab>
                <v-tab disabled>Histórico de Empréstimos Consignados</v-tab>
            </v-tabs>
            <v-tabs-items v-model="tab">
                <v-tab-item value="tab-atendimento" key="tab-atendimento">
                    <v-row class="ma-5">
                        <v-col align="center">
                            <v-btn outlined icon-left color="tertiary">
                                <v-icon>mdi-pencil</v-icon>
                                Atender
                            </v-btn>
                        </v-col>
                    </v-row>
                    <v-simple-table>
                        <tbody>
                            <tr v-for="(item, index) in atendimentos" :key="index">
                                <td>
                                    {{ item.no_funcionario }}
                                </td>
                                <td>
                                    {{ item.ds_observacao }}
                                </td>
                                <td>
                                    {{ item.no_atendimento_situacao }}
                                </td>
                            </tr>
                        </tbody>
                    </v-simple-table>
                </v-tab-item>
            </v-tabs-items>
    </v-card>
</template>

<script>
    import {
        VCard,
        VRow,
        VCol,
        VTabs,
        VTab,
        VIcon,
        VBtn,
        VTabItem,
        VSimpleTable,
        VTabsItems,
    } from 'vuetify/lib'
    import './CardAtendimento.scss'
    import {mapActions, mapGetters} from 'vuex'

    export default {
        name: "cliente-card-atendimento",
        components: {
            VCard,
            VRow,
            VCol,
            VTabs,
            VTab,
            VIcon,
            VBtn,
            VTabItem,
            VSimpleTable,
            VTabsItems,
        },
        data () {
            return {
                tab: 'tab-atendimento',
                atendimentos: [],
            }
        },
        methods: {
            ...mapActions({
                fetchAllAtendimento: 'carteiraCliente/fetchAllAtendimento'
            }),
        },
        computed: {
            ...mapGetters({
                isLoading: 'carteiraCliente/isLoadingAtendimento',
                allAtendimento: 'carteiraCliente/allAtendimento'
            }),
        },
        created() {
            let idCliente = this.$route.params.id_cliente;
            this.fetchAllAtendimento(idCliente).then(() => {
                this.atendimentos = this.allAtendimento(idCliente);
            });
        }
    }
</script>