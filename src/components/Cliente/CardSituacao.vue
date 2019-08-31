<template>
    <v-card class="cliente-card-situacao-wrapper">
        <v-card-title class="text-uppercase f-black">Situação</v-card-title>
        <v-list class="mt-n5" shaped dense disabled>
            <v-list-item-group v-model="item"
                               :color="getColor(ultimoAtendimento ? ultimoAtendimento.no_atendimento_situacao : '')">
                <v-list-item key="0">
                    <v-list-item-content>
                        <v-list-item-title class="text-uppercase">
                            {{
                                ultimoAtendimento ? ultimoAtendimento.no_atendimento_situacao : 'Sem atendimento'
                            }}
                        </v-list-item-title>
                    </v-list-item-content>
                </v-list-item>
            </v-list-item-group>
        </v-list>
        <v-card-text class="mt-n5" v-if="ultimoAtendimento">
            <v-row>
                <v-col class="text-justify">
                    {{ ultimoAtendimento.ds_observacao ? ultimoAtendimento.ds_observacao : 'Sem observações.' }}
                </v-col>
            </v-row>
            <v-row>
                <v-col cols="12" class="font-weight-black">
                    {{ ultimoAtendimento.no_funcionario }}
                </v-col>
            </v-row>
            <v-row class="mt-n5">
                <v-col cols="12">
                    Última atualização em {{ ultimoAtendimento.dt_alteracao | moment('DD/MM/YYYY [às] HH:MM')  }}
                </v-col>
            </v-row>
        </v-card-text>
        <v-card-text class="mt-n5 fill-height" v-if="!ultimoAtendimento">
            <v-row>
                <v-col class="text-center font-italic mt-10">
                    Nenhum atendimento realizado.
                </v-col>
            </v-row>
        </v-card-text>
    </v-card>
</template>

<script>
    import {
        VCard,
        VCardText,
        VCardTitle,
        VCol,
        VList,
        VListItem,
        VListItemContent,
        VListItemGroup,
        VListItemTitle,
        VRow,
    } from 'vuetify/lib'
    import {mapActions, mapGetters} from 'vuex'
    import {getColor} from '@/utils'

    export default {
        name: "cliente-card-situacao",
        components: {
            VCard,
            VCardText,
            VCardTitle,
            VCol,
            VList,
            VListItem,
            VListItemContent,
            VListItemGroup,
            VListItemTitle,
            VRow,
        },
        data() {
            return {
                item: 0,
                ultimoAtendimento: false
            }
        },
        methods: {
            getColor: (noAtendimentoSituacao) => {
                return getColor(noAtendimentoSituacao);
            },
            ...mapActions({
                fetchAllAtendimento: 'carteiraCliente/fetchAllAtendimento'
            }),
        },
        computed: {
            ...mapGetters({
                getUltimoAtendimento: 'carteiraCliente/getUltimoAtendimento'
            }),
        },
        mounted() {
            let idCliente = this.$route.params.id_cliente;
            this.ultimoAtendimento = this.getUltimoAtendimento(idCliente);
            if (!this.ultimoAtendimento) {
                this.fetchAllAtendimento(idCliente).then(() => {
                    this.ultimoAtendimento = this.getUltimoAtendimento(idCliente);
                    console.log(this.ultimoAtendimento);
                });
            }
        }
    }
</script>