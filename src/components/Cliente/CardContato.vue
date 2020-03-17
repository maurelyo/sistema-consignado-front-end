<template>
    <v-card class="cliente-card-contato-wrapper">
        <v-progress-linear
                indeterminate
                color="primary"
                v-if="isLoading"
        ></v-progress-linear>
        <v-card-title class="text-uppercase">Contato</v-card-title>
        <v-card-text>
            <v-tabs-items v-model="tab">
                <v-tab-item value="tab-telefone" key="tab-telefone">
                    <v-list v-if="telefones.length">
                        <template v-for="(item, index) in telefones">
                            <v-list-item :key="index">
                                <v-list-item-content>
                                    <v-list-item-title class="nu_telefone font-weight-black primary--text">
                                        {{ formatPhone(item.nu_telefone) }}
                                    </v-list-item-title>
                                    <v-list-item-subtitle>{{ item.no_tipo_telefone }}</v-list-item-subtitle>
                                </v-list-item-content>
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
                    <!--<v-row>-->
                        <!--<v-col align="center">-->
                            <!--<v-btn depressed text icon-left color="tertiary" disabled>-->
                                <!--<v-icon>mdi-plus-circle</v-icon>-->
                                <!--Adicionar-->
                            <!--</v-btn>-->
                        <!--</v-col>-->
                    <!--</v-row>-->
                </v-tab-item>
                <v-tab-item value="tab-email" key="tab-email">
                    <v-list v-if="emails.length">
                        <template v-for="(item, index) in emails">
                            <v-list-item :key="index">
                                <v-list-item-content>
                                    <v-list-item-title class="font-weight-black primary--text">
                                        {{ item.ds_email }}
                                    </v-list-item-title>
                                    <v-list-item-subtitle>{{ item.no_tipo_email }}</v-list-item-subtitle>
                                </v-list-item-content>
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
                </v-tab-item>
                <v-tab-item value="tab-endereco" key="tab-endereco">
                    <v-list v-if="enderecos.length">
                        <template v-for="(item, index) in enderecos">
                            <v-list-item :key="index" three-line>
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
        VProgressLinear,
        VRow,
        VTabItem,
        VTabsItems,
    } from 'vuetify/lib'
    import './CardContato.scss'
    import {mapActions, mapGetters} from 'vuex'
    import {formatPhone} from '@/utils'
    import NothingHere from "../Layout/NothingHere";

    export default {
        name: "cliente-card-contato",
        components: {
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
        },
        data () {
            return {
                tab: 'tab-telefone',
                isLoading: this.isLoadingTelefone || this.isLoadingEmail || this.isLoadingEndereco,
                telefones: [],
                emails: [],
                enderecos: [],
            }
        },
        methods: {
            formatPhone,
            listarEmail() {
                this.tab = 'tab-email';
                let idCliente = this.$route.params.id_cliente;
                if (!this.emails.length) {
                    this.fetchAllEmail(idCliente).then(() => {
                        this.emails = this.allEmail(idCliente);
                    });
                }
            },
            listarEndereco() {
                this.tab = 'tab-endereco';
                let idCliente = this.$route.params.id_cliente;
                if (!this.enderecos.length) {
                    this.fetchAllEndereco(idCliente).then(() => {
                        this.enderecos = this.allEndereco(idCliente);
                    });
                }
            },
            ...mapActions({
                fetchAllTelefone: 'carteiraCliente/fetchAllTelefone',
                fetchAllEmail: 'carteiraCliente/fetchAllEmail',
                fetchAllEndereco: 'carteiraCliente/fetchAllEndereco'
            }),
            listarTelefone(idCliente) {
                this.fetchAllTelefone(idCliente).then((telefones) => {
                    this.telefones = telefones;
                });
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