<template>
    <div>
        <v-card class="cliente-card-contato-wrapper">
            <v-progress-linear
                    indeterminate
                    color="primary"
                    v-if="isLoadingTelefone || isLoadingEmail || isLoadingEndereco"
            ></v-progress-linear>
            <v-card-title class="text-uppercase">Contato</v-card-title>
            <v-card-text>
                <v-tabs-items v-model="tab">
                    <v-tab-item value="tab-telefone" key="tab-telefone">
                        <v-list v-if="telefones.length">
                            <template v-for="(item, index) in telefones">
                                <v-list-item :key="item.id_telefone">
                                    <v-list-item-content>
                                        <v-list-item-title class="nu_telefone font-weight-black primary--text">
                                            {{ formatPhone(item.nu_telefone) }}
                                        </v-list-item-title>
                                        <v-list-item-subtitle>{{ item.no_tipo_telefone }}</v-list-item-subtitle>
                                    </v-list-item-content>
                                    <v-list-item-avatar>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-btn @click="openDialogExcluir(item)"
                                                       link icon color="grey darken-1" v-on="on">
                                                    <v-icon>mdi-delete-outline</v-icon>
                                                </v-btn>
                                            </template>
                                            <span>Excluir</span>
                                        </v-tooltip>
                                    </v-list-item-avatar>
                                </v-list-item>
                                <v-divider
                                        v-if="index + 1 < telefones.length"
                                        :key="index"
                                ></v-divider>
                            </template>
                        </v-list>
                        <div v-else>
                            <nothing-here></nothing-here>
                        </div>
                        <v-divider v-if="telefones.length"></v-divider>
                        <v-row>
                            <v-col class="text-center">
                                <v-btn depressed text icon-left color="tertiary" disabled>
                                    <v-icon>mdi-plus-circle</v-icon>Adicionar
                                </v-btn>
                            </v-col>
                        </v-row>
                    </v-tab-item>
                    <v-tab-item value="tab-email" key="tab-email">
                        <v-list v-if="emails.length">
                            <template v-for="(item, index) in emails">
                                <v-list-item :key="item.id_email">
                                    <v-list-item-content>
                                        <v-list-item-title class="font-weight-black primary--text">
                                            {{ item.ds_email }}
                                        </v-list-item-title>
                                        <v-list-item-subtitle>{{ item.no_tipo_email }}</v-list-item-subtitle>
                                    </v-list-item-content>
                                    <v-list-item-avatar>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-btn @click="openDialogExcluir(item)"
                                                       link icon color="grey darken-1" v-on="on">
                                                    <v-icon>mdi-delete-outline</v-icon>
                                                </v-btn>
                                            </template>
                                            <span>Excluir</span>
                                        </v-tooltip>
                                    </v-list-item-avatar>
                                </v-list-item>
                                <v-divider
                                        v-if="index + 1 < emails.length"
                                        :key="index"
                                ></v-divider>
                            </template>
                        </v-list>
                        <div v-else>
                            <nothing-here></nothing-here>
                        </div>
                        <v-divider v-if="emails.length"></v-divider>
                        <v-row>
                            <v-col class="text-center">
                                <v-btn depressed text icon-left color="tertiary" disabled>
                                    <v-icon>mdi-plus-circle</v-icon>Adicionar
                                </v-btn>
                            </v-col>
                        </v-row>
                    </v-tab-item>
                    <v-tab-item value="tab-endereco" key="tab-endereco">
                        <v-list v-if="enderecos.length">
                            <template v-for="(item, index) in enderecos">
                                <v-list-item :key="item.id_endereco" three-line>
                                    <v-list-item-content>
                                        <v-list-item-title class="font-weight-black primary--text">
                                            {{ item.co_cep }}
                                        </v-list-item-title>
                                        <v-list-item-subtitle>
                                            {{ item.ds_logradouro }}
                                            <v-row v-if="item.co_numero" class="mb-n5">
                                                <v-col cols="4">
                                                    Número:
                                                </v-col>
                                                <v-col cols="8" class="font-weight-black">
                                                    {{ item.co_numero }}
                                                </v-col>
                                            </v-row>
                                            <v-row v-if="item.no_cidade" class="mb-n5">
                                                <v-col cols="4">
                                                    Cidade:
                                                </v-col>
                                                <v-col cols="8" class="font-weight-black">
                                                    {{ item.no_cidade }}
                                                </v-col>
                                            </v-row>
                                            <v-row v-if="item.no_bairro" class="mb-n5">
                                                <v-col cols="4">
                                                    Bairro:
                                                </v-col>
                                                <v-col cols="8" class="font-weight-black">
                                                    {{ item.no_bairro }}
                                                </v-col>
                                            </v-row>
                                            <v-row v-if="item.sg_unidade_federativa">
                                                <v-col cols="4">
                                                    Estado:
                                                </v-col>
                                                <v-col cols="8" class="font-weight-black">
                                                    {{ item.sg_unidade_federativa }}
                                                </v-col>
                                            </v-row>
                                        </v-list-item-subtitle>
                                    </v-list-item-content>
                                    <v-list-item-avatar>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-btn @click="openDialogExcluir(item)"
                                                       link icon color="grey darken-1" v-on="on">
                                                    <v-icon>mdi-delete-outline</v-icon>
                                                </v-btn>
                                            </template>
                                            <span>Excluir</span>
                                        </v-tooltip>
                                    </v-list-item-avatar>
                                </v-list-item>
                                <v-divider
                                        v-if="index + 1 < enderecos.length"
                                        :key="index"
                                ></v-divider>
                            </template>
                        </v-list>
                        <div v-else>
                            <nothing-here></nothing-here>
                        </div>
                        <v-divider v-if="enderecos.length"></v-divider>
                        <v-row>
                            <v-col class="text-center">
                                <v-btn depressed text icon-left color="tertiary" disabled>
                                    <v-icon>mdi-plus-circle</v-icon>Adicionar
                                </v-btn>
                            </v-col>
                        </v-row>
                    </v-tab-item>
                </v-tabs-items>
            </v-card-text>
            <v-bottom-navigation class="elevation-0" color="deep-purple accent-4" :value="tab" shift>
                <v-btn value="tab-telefone" icon @click="tab = 'tab-telefone'" color="secondary">
                    <span>Telefone</span>
                    <v-icon>mdi-phone</v-icon>
                </v-btn>

                <v-btn value="tab-email" icon @click="listarEmail" color="secondary">
                    <span>E-mail</span>
                    <v-icon>mdi-email-outline</v-icon>
                </v-btn>

                <v-btn value="tab-endereco" icon @click="listarEndereco" color="secondary">
                    <span>Endereço</span>
                    <v-icon>mdi-map-marker</v-icon>
                </v-btn>
            </v-bottom-navigation>
        </v-card>
        <dialog-confirm
                :isDialogOpen="isDialogExcluirOpen"
                :toogleCancelar="closeDialogExcluir"
                :toogleSalvar="excluir"
                textSalvar="Excluir">
            <div class="text-center">
                Deseja realmente excluir o registro?
            </div>
        </dialog-confirm>
    </div>
</template>

<script>
    import {
        VBottomNavigation,
        VBtn,
        VCard,
        VCardText,
        VCardTitle,
        VCol,
        VDivider,
        VIcon,
        VList,
        VListItem,
        VListItemContent,
        VListItemSubtitle,
        VListItemTitle,
        VListItemAvatar,
        VProgressLinear,
        VRow,
        VTabItem,
        VTabsItems,
        VTooltip,
    } from 'vuetify/lib'
    import './CardContato.scss'
    import {mapActions, mapGetters} from 'vuex'
    import {formatPhone} from '@/utils'
    import NothingHere from "../Layout/NothingHere";
    import DialogConfirm from '@/components/Dialog/Confirm'

    export default {
        name: "cliente-card-contato",
        components: {
            VListItemAvatar,
            DialogConfirm,
            NothingHere,
            VBottomNavigation,
            VBtn,
            VCard,
            VCardText,
            VCardTitle,
            VCol,
            VDivider,
            VIcon,
            VList,
            VListItem,
            VListItemContent,
            VListItemSubtitle,
            VListItemTitle,
            VProgressLinear,
            VRow,
            VTabItem,
            VTabsItems,
            VTooltip,
        },
        data () {
            return {
                tab: 'tab-telefone',
                telefones: [],
                emails: [],
                enderecos: [],
                isDialogExcluirOpen: false,
                objExcluir: {}
            }
        },
        methods: {
            ...mapActions({
                addToast: 'toast/addToast',
                fetchAllTelefone: 'carteiraCliente/fetchAllTelefone',
                fetchAllEmail: 'carteiraCliente/fetchAllEmail',
                fetchAllEndereco: 'carteiraCliente/fetchAllEndereco',
                removeTelefone: 'carteiraCliente/removeTelefone',
                removeEmail: 'carteiraCliente/removeEmail',
                removeEndereco: 'carteiraCliente/removeEndereco',
            }),
            formatPhone,
            listarEmail() {
                this.tab = 'tab-email';
                let idCliente = this.$route.params.id_cliente;
                this.fetchAllEmail(idCliente).then(() => {
                    this.emails = this.allEmail(idCliente);
                });
            },
            listarEndereco() {
                this.tab = 'tab-endereco';
                let idCliente = this.$route.params.id_cliente;
                this.fetchAllEndereco(idCliente).then(() => {
                    this.enderecos = this.allEndereco(idCliente);
                });
            },
            listarTelefone(idCliente) {
                this.fetchAllTelefone(idCliente).then((telefones) => {
                    this.telefones = telefones;
                });
            },
            closeDialogExcluir() {
                this.isDialogExcluirOpen = false;
                this.objExcluir = {};
            },
            openDialogExcluir(item) {
                this.isDialogExcluirOpen = true;
                this.objExcluir = item;
            },
            excluir() {
                let idCliente = this.$route.params.id_cliente;
                if ('id_telefone' in this.objExcluir) {
                    this.removeTelefone(this.objExcluir.id_telefone).then(() => {
                        this.listarTelefone(idCliente)
                        this.addToast({
                            text: 'Telefone excluído com sucesso',
                            color: 'success',
                        })
                    });
                }
                if ('id_email' in this.objExcluir) {
                    this.removeEmail(this.objExcluir.id_email).then(() => {
                        this.listarEmail()
                        this.addToast({
                            text: 'E-mail excluído com sucesso',
                            color: 'success',
                        })
                    });
                }
                if ('id_endereco' in this.objExcluir) {
                    this.removeEndereco(this.objExcluir.id_endereco).then(() => {
                        this.listarEndereco()
                        this.addToast({
                            text: 'Endereço excluído com sucesso',
                            color: 'success',
                        })
                    });
                }
                this.isDialogExcluirOpen = false;
            }
        },
        computed: {
            ...mapGetters({
                isLoadingTelefone: 'carteiraCliente/isLoadingTelefone',
                isLoadingEmail: 'carteiraCliente/isLoadingEmail',
                isLoadingEndereco: 'carteiraCliente/isLoadingEndereco',
                allTelefone: 'carteiraCliente/allTelefone',
                allEmail: 'carteiraCliente/allEmail',
                allEndereco: 'carteiraCliente/allEndereco'
            }),
        },
        mounted() {
            this.listarTelefone(this.$route.params.id_cliente);
        },
        watch: {
            $route(to) {
                this.listarTelefone(to.params.id_cliente);
            }
        }
    }
</script>