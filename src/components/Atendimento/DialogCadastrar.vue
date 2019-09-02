<template>
    <v-row justify="center">
        <v-dialog v-model="isDialogOpen" persistent max-width="600px">
            <v-card>
                <v-card-title>
                    <span class="headline">Cadastrar Atendimento</span>
                </v-card-title>
                <v-card-text>
                    <v-container>
                        <v-row>
                            <v-col cols="12" sm="6">
                                <v-select
                                        id="id_atendimento_situacao"
                                        name="id_atendimento_situacao"
                                        :items="allSituacao"
                                        label="Situação*"
                                        :loading="isLoadingSituacao"
                                        v-model="atendimentoSituacao"
                                        item-text="no_atendimento_situacao"
                                        item-value="id_atendimento_situacao"
                                        @change="exibeDtRetorno(atendimentoSituacao)"
                                        return-object
                                        required
                                ></v-select>
                            </v-col>
                            <v-col cols="12" sm="3" v-if="isShowDtRetorno">
                                <v-menu
                                        ref="menu1"
                                        v-model="menu1"
                                        :close-on-content-click="false"
                                        transition="scale-transition"
                                        offset-y
                                        full-width
                                        max-width="290px"
                                        min-width="290px"
                                >
                                    <template v-slot:activator="{ on }">
                                        <v-text-field
                                                v-model="dateFormatted"
                                                label="Dia*"
                                                persistent-hint
                                                @blur="dtRetornoDate = parseDate(dateFormatted)"
                                                v-on="on"
                                        ></v-text-field>
                                    </template>
                                    <v-date-picker v-model="dtRetornoDate" no-title @input="menu1 = false"
                                                   required></v-date-picker>
                                </v-menu>
                            </v-col>
                            <v-col cols="12" sm="3" v-if="isShowDtRetorno">
                                <v-menu
                                        ref="menu"
                                        v-model="menu2"
                                        :close-on-content-click="false"
                                        :nudge-right="40"
                                        :return-value.sync="dtRetornoTime"
                                        transition="scale-transition"
                                        offset-y
                                        max-width="290px"
                                        min-width="290px"
                                >
                                    <template v-slot:activator="{ on }">
                                        <v-text-field
                                                v-model="dtRetornoTime"
                                                label="Hora*"
                                                readonly
                                                v-on="on"
                                        ></v-text-field>
                                    </template>
                                    <v-time-picker
                                            v-if="menu2"
                                            v-model="dtRetornoTime"
                                            full-width
                                            required
                                            @click:minute="$refs.menu.save(dtRetornoTime)"
                                    ></v-time-picker>
                                </v-menu>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col cols="12">
                                <v-textarea
                                        id="ds_observacao"
                                        name="ds_observacao"
                                        label="Observação"
                                        v-model="dsObservacao"
                                        hint="Caracteres"
                                        counter
                                ></v-textarea>
                            </v-col>
                        </v-row>
                    </v-container>
                    <small>*campos obrigatórios</small>
                </v-card-text>
                <v-card-actions>
                    <div class="flex-grow-1"></div>
                    <v-btn color="" text @click="toogleDialog">Cancelar</v-btn>
                    <v-btn color="primary" depressed @click="cadastrar">Salvar</v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>
    </v-row>
</template>

<script>
    import {
        VBtn,
        VMenu,
        VCard,
        VCardActions,
        VCardText,
        VCardTitle,
        VCol,
        VContainer,
        VDialog,
        VRow,
        VSelect,
        VTextarea,
        VDatePicker,
        VTimePicker,
        VTextField,
    } from 'vuetify/lib'
    import {mapActions, mapGetters} from 'vuex'

    export default {
        name: "atendimento-dialog-cadastrar",
        components: {
            VMenu,
            VDatePicker,
            VTimePicker,
            VTextarea,
            VBtn,
            VCard,
            VCardActions,
            VCardText,
            VCardTitle,
            VCol,
            VContainer,
            VDialog,
            VRow,
            VSelect,
            VTextField,
        },
        props: {
            isDialogOpen: Boolean,
            toogleDialog: Function
        },
        methods: {
            cadastrar() {
                let objParams = {
                    id_cliente: this.$route.params.id_cliente,
                    id_atendimento_situacao: this.atendimentoSituacao.id_atendimento_situacao,
                    id_funcionario: localStorage.funcionario,
                    dt_retorno: this.isShowDtRetorno ? this.dtRetornoDate + ' ' + this.dtRetornoTime + ':00' : null,
                    ds_observacao: this.dsObservacao,
                };
                this.create(objParams).then(() => this.toogleDialog());
            },
            exibeDtRetorno(objSituacao) {
                let isAgendado = objSituacao.no_atendimento_situacao.toLowerCase() === this.constSituacaoAgendado;
                this.isShowDtRetorno = isAgendado;
                if (!isAgendado) {
                    this.dtRetornoTime = null;
                    this.dtRetornoDate = null;
                }

            },
            formatDate (date) {
                if (!date) return null

                const [year, month, day] = date.split('-')
                return `${day}/${month}/${year}`
            },
            parseDate (date) {
                if (!date) return null

                const [day, month, year] = date.split('/')
                return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`
            },
            ...mapActions({
                create: 'atendimento/create',
                fetchAllSituacao: 'atendimento/fetchAllSituacao',
            }),
        },
        computed: {
            ...mapGetters({
                isLoadingSituacao: 'atendimento/isLoadingSituacao',
                allSituacao: 'atendimento/allSituacao',
                constSituacaoAgendado: 'atendimento/getConstNoSituacaoAgendado',
            }),
        },
        data () {
            return {
                atendimentoSituacao: {
                    no_atendimento_situacao: null,
                    id_atendimento_situacao: null,
                },
                dtRetornoDate: new Date().toISOString().substr(0, 10),
                dtRetornoTime: null,
                dsObservacao: null,
                isShowDtRetorno: false,
                dateFormatted: this.formatDate(new Date().toISOString().substr(0, 10)),
                menu1: false,
                menu2: false,
            }
        },
        mounted() {
            if (this.allSituacao.length === 0) {
                this.fetchAllSituacao();
            }
        },

        watch: {
            dtRetornoDate () {
                this.dateFormatted = this.formatDate(this.dtRetornoDate)
            },
        },

    }
</script>