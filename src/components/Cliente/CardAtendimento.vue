<template>
    <v-card class="cliente-card-atendimento-wrapper">
        <v-progress-linear
                indeterminate
                color="primary"
                v-if="isLoading"
        ></v-progress-linear>
            <v-tabs color="secondary" grow>
                <v-tab>Atendimentos</v-tab>
                <v-tab disabled>Histórico de Empréstimos Consignados</v-tab>
            </v-tabs>
            <v-tabs-items v-model="tab">
                <v-tab-item value="tab-atendimento" key="tab-atendimento">
                    <v-row class="ma-5">
                        <v-col align="center">
                            <dialog-cadastrar :isDialogOpen="isDialogOpen"
                                              :toogleDialog="toogleDialog"></dialog-cadastrar>
                            <v-btn outlined icon-left color="tertiary" @click="toogleDialog">
                                <v-icon>mdi-pencil</v-icon>
                                Atender
                            </v-btn>
                        </v-col>
                    </v-row>
                    <v-simple-table>
                        <tbody>
                            <tr v-for="(item, index) in atendimentos" :key="index">
                                <td class="text-right">
                                    <v-avatar
                                            class="profile"
                                            size="50">
                                        <v-img v-if="item.tx_foto" :src="item.tx_foto"></v-img>
                                        <v-img v-if="!item.tx_foto" src="@/assets/img/default-profile-icon-24.png"></v-img>
                                    </v-avatar>
                                </td>
                                <td>
                                    <p class="pt-3 mb-0" v-if="item.no_funcionario">{{ item.no_funcionario }}</p>
                                    <p class="grey--text text--darken-3"
                                       v-if="item.dt_atendimento">
                                        {{ item.dt_atendimento | moment('HH:MM, DD/MM/YYYY') }}
                                    </p>
                                </td>
                                <td>
                                    <v-row>
                                        <v-divider class="ml-n10" vertical></v-divider>
                                        <v-col>
                                            <p class="pt-3 mb-0 f500"
                                               v-if="item.dt_retorno">
                                                Retornar {{ item.dt_retorno | moment('LL [às] HH:MM') }}
                                            </p>
                                            <p v-if="item.ds_observacao">{{ item.ds_observacao }}</p>
                                            <p v-if="!item.ds_observacao" class="font-italic">Sem observações.</p>

                                        </v-col>
                                    </v-row>
                                </td>
                                <td>
                                    <v-chip :color="getColor(item.no_atendimento_situacao)" dark
                                            class="text-uppercase">
                                        {{ item.no_atendimento_situacao }}
                                    </v-chip>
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
        VAvatar,
        VBtn,
        VCard,
        VChip,
        VCol,
        VDivider,
        VIcon,
        VImg,
        VProgressLinear,
        VRow,
        VSimpleTable,
        VTab,
        VTabItem,
        VTabs,
        VTabsItems,
    } from 'vuetify/lib'
    import './CardAtendimento.scss'
    import {mapGetters} from 'vuex'
    import DialogCadastrar from '@/components/Atendimento/DialogCadastrar'
    import {getColor} from '@/utils'

    export default {
        name: "cliente-card-atendimento",
        components: {
            VAvatar,
            VBtn,
            VCard,
            VChip,
            VCol,
            VDivider,
            VIcon,
            VImg,
            VProgressLinear,
            VRow,
            VSimpleTable,
            VTab,
            VTabItem,
            VTabs,
            VTabsItems,
            DialogCadastrar,
        },
        methods: {
            getColor: (noAtendimentoSituacao) => {
                return getColor(noAtendimentoSituacao);
            },
            toogleDialog: function () {
                this.isDialogOpen = !this.isDialogOpen;
            }
        },
        data () {
            return {
                tab: 'tab-atendimento',
                isDialogOpen: false,
                cliente: null,
                atendimentos: []
            }
        },
        computed: {
            ...mapGetters({
                all: 'carteiraCliente/all',
                allAtendimento: 'carteiraCliente/allAtendimento',
                isLoading: 'carteiraCliente/isLoadingAtendimento',
                getClienteById: 'carteiraCliente/getClienteById',
            }),
        },
        watch: {
            all() {
                let idCliente = this.$route.params.id_cliente;
                this.cliente = this.getClienteById(idCliente);
                this.atendimentos = this.allAtendimento(idCliente);
            },
        }
    }
</script>