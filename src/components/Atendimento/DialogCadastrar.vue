<template>
    <v-row justify="center">
        <v-dialog v-model="isDialogOpen" persistent max-width="600px">
            <v-card>
                <v-form ref="form" v-model="formValid" @submit="submit">
                    <v-toolbar dark flat color="tertiary">
                        <v-toolbar-title>
                            Criar atendimento
                        </v-toolbar-title>
                    </v-toolbar>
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
                                            v-model="idAtendimentoSituacao"
                                            :rules="[rules.required]"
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
                                                    :rules="[rules.required]"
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
                                                    :rules="[rules.required]"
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
                        <v-btn color="" text @click="toogleDialogPrivate">Cancelar</v-btn>
                        <v-btn color="primary" depressed type="submit">Salvar</v-btn>
                    </v-card-actions>
                </v-form>
            </v-card>
        </v-dialog>
        <v-dialog v-model="isOpenDialogConfirmacaoEncerramento" persistent max-width="290">
            <v-card>
                <v-card-title class="headline">Deseja arquivar o cliente?</v-card-title>
                <v-card-text>A situação informada removerá o cliente da sua carteira.</v-card-text>
                <v-card-actions>
                    <div class="flex-grow-1"></div>
                    <v-btn color="green darken-1" text
                           @click="toogleDialogConfirmacaoEncerramento()">Ainda não
                    </v-btn>
                    <v-btn color="green darken-1" text
                           @click="aceitaEncerramento()">Arquivar
                    </v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>
    </v-row>
</template>

<script>
    import {
        VBtn,
        VCard,
        VCardActions,
        VCardText,
        VCol,
        VContainer,
        VDatePicker,
        VDialog,
        VForm,
        VMenu,
        VRow,
        VSelect,
        VTextarea,
        VTextField,
        VTimePicker,
        VToolbar,
        VToolbarTitle,
        VCardTitle,
    } from 'vuetify/lib'
    import {mapActions, mapGetters} from 'vuex'

    export default {
        name: "atendimento-dialog-cadastrar",
        components: {
            VForm,
            VCardTitle,
            VToolbar,
            VToolbarTitle,
            VMenu,
            VDatePicker,
            VTimePicker,
            VTextarea,
            VBtn,
            VCard,
            VCardActions,
            VCardText,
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
            submit(e) {
                e.preventDefault();
                if (this.$refs.form.validate() && this.dialogConfirmacaoEncerramento()) {
                    this.cadastrarAtendimento();
                }
            },
            cadastrarAtendimento() {
                let objParams = {
                    id_cliente: this.$route.params.id_cliente,
                    id_atendimento_situacao: this.idAtendimentoSituacao,
                    dt_retorno: this.isShowDtRetorno ? this.dtRetornoDate + ' ' + this.dtRetornoTime + ':00' : null,
                    ds_observacao: this.dsObservacao,
                };
                this.create(objParams).then(() => this.toogleDialogPrivate());
            },
            exibeDtRetorno(noAtendimentoSituacao) {
                let isAgendado = noAtendimentoSituacao.toLowerCase() === this.constSituacaoAgendado;
                this.isShowDtRetorno = isAgendado;
                if (!isAgendado) {
                    this.dtRetornoTime = null;
                    this.dtRetornoDate = null;
                }
            },
            dialogConfirmacaoEncerramento() {
                if (this.getSituacaoById(this.idAtendimentoSituacao).in_encerra_atendimento &&
                    !this.aceitaConfirmacaoEncerramento
                ) {
                    this.toogleDialogConfirmacaoEncerramento();
                    return false;
                }
                return true;
            },
            aceitaEncerramento() {
                this.toogleDialogConfirmacaoEncerramento();
                this.cadastrarAtendimento();
            },
            toogleDialogConfirmacaoEncerramento() {
                this.isOpenDialogConfirmacaoEncerramento = !this.isOpenDialogConfirmacaoEncerramento
            },
            formatDate(date) {
                if (!date) return null

                const [year, month, day] = date.split('-')
                return `${day}/${month}/${year}`
            },
            parseDate(date) {
                if (!date) return null

                const [day, month, year] = date.split('/')
                return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`
            },
            ...mapActions({
                create: 'atendimento/create',
                fetchAllSituacao: 'atendimento/fetchAllSituacao',
            }),
            toogleDialogPrivate() {
                this.idAtendimentoSituacao = this.dtRetornoDate = this.dtRetornoTime = this.dsObservacao = null;
                this.aceitaConfirmacaoEncerramento = false;
                this.toogleDialog();
                this.$router.push({name: 'carteira-cliente'});
            }
        },
        computed: {
            ...mapGetters({
                isLoadingSituacao: 'atendimento/isLoadingSituacao',
                allSituacao: 'atendimento/allSituacao',
                constSituacaoAgendado: 'atendimento/getConstNoSituacaoAgendado',
                getSituacaoById: 'atendimento/getSituacaoById',
            }),
        },
        data() {
            return {
                formValid: true,
                isOpenDialogConfirmacaoEncerramento: false,
                aceitaConfirmacaoEncerramento: false,
                rules: {
                    required: value => !!value || 'Obrigatório.',
                },
                idAtendimentoSituacao: null,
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
            dtRetornoDate() {
                this.dateFormatted = this.formatDate(this.dtRetornoDate)
            },
            idAtendimentoSituacao() {
                let atendimentoSituacao = this.getSituacaoById(this.idAtendimentoSituacao);
                if (atendimentoSituacao) {
                    this.exibeDtRetorno(atendimentoSituacao.no_atendimento_situacao)
                }
            }
        },

    }
</script>