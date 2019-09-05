<template>
    <div class="lista-funcionario-wrapper">
        <v-card-title>
            Funcionários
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
                :sort-by="['no_funcionario']"
                :sort-desc="[false]"
                item-key="id_funcionario"
        >
<!--            <template v-slot:item.no_atendimento_situacao="{ item }">-->
<!--                <v-chip :color="getColor(item.no_atendimento_situacao)" dark class="text-uppercase">-->
<!--                    {{ item.no_atendimento_situacao ? item.no_atendimento_situacao : 'S/ atendimento' }}-->
<!--                </v-chip>-->
<!--            </template>-->
<!--            <template v-slot:item.action="{ item }">-->
<!--                <v-tooltip bottom>-->
<!--                    <template v-slot:activator="{ on }">-->
<!--                        <router-link :to="{ name: 'detalhar-funcionario', params: { id_funcionario: item.id_funcionario } }"-->
<!--                                     v-slot="{ href, route, navigate, isActive, isExactActive }">-->
<!--                            <v-btn :href="href" @click="navigate" link icon color="grey darken-1" v-on="on">-->
<!--                                <v-icon>mdi-account-card-details-outline</v-icon>-->
<!--                            </v-btn>-->
<!--                        </router-link>-->
<!--                    </template>-->
<!--                    <span>Detalhar</span>-->
<!--                </v-tooltip>-->
<!--            </template>-->
        </v-data-table>

        <acl-router-link toName="funcionarios">
            <!--            <v-btn :href="href" @click="navigate" link icon color="grey darken-1" v-on="on">-->
            <v-icon>mdi-account-card-details-outline</v-icon>
            <!--            </v-btn>-->
        </acl-router-link>
    </div>
</template>

<script>
    import {VBtn, VCardTitle, VChip, VDataTable, VIcon, VTextField, VTooltip,} from 'vuetify/lib'
    import {mapActions} from 'vuex'
    import {getColor} from '@/utils'
    import {AclRouterLink} from '@/plugins/acl'

    export default {
        name: 'listagem-funcionario',
        components: {
            VCardTitle,
            VTextField,
            VDataTable,
            VChip,
            VIcon,
            VBtn,
            VTooltip,
            AclRouterLink,
        },
        methods: {
            getColor: (noAtendimentoSituacao) => {
                return getColor(noAtendimentoSituacao);
            },
            all: () => [],
            ...mapActions({
                // fetchAllFuncionario: 'funcionario/fetchAllFuncionario'
            }),
        },
        computed: {
            // ...mapGetters({
            //     all: () => []//'funcionario/all'
            // }),
        },
        data() {
            return {
                headers: [
                    {
                        text: 'Nome',
                        align: 'left',
                        value: 'no_funcionario',
                    },
                    {
                        text: '',
                        align: 'center',
                        sortable: false,
                        value: 'tx_foto',
                    },
                    {
                        text: 'E-mail',
                        align: 'left',
                        value: 'email',
                    },
                    {
                        text: 'Carteira de Clientes',
                        align: 'center',
                        value: 'qt_nu_clientes',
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
            }
        },
        mounted () {
            // this.fetchAllFuncionario()
        }
    }
</script>