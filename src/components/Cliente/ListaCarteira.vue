<template>
    <div class="lista-carteira-wrapper">
        <v-card-title>
            Carteira de Clientes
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
            <template v-slot:item.no_atendimento_situacao="{ item }">
                <v-chip :color="getColor(item.no_atendimento_situacao)" dark>
                    {{ item.no_atendimento_situacao ? item.no_atendimento_situacao : 'Sem atendimento' }}
                </v-chip>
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

    export default {
        name: 'lista-carteira',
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
            getColor (noAtendimentoSituacao) {
                if (noAtendimentoSituacao) {
                    let color = '';
                    switch (noAtendimentoSituacao.toLowerCase()) {
                        case 'fechado':
                            color = 'green';
                            break;
                        case 'agendado':
                            color = 'orange';
                            break;
                        default:
                            color = 'red';
                            break;
                    }
                    return color;
                }
            },
            ...mapActions({
                fetchAll: 'carteiraCliente/fetchAll'
            }),
            ...mapGetters({
                all: 'carteiraCliente/all'
            }),
        },
        data() {
            return {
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
            this.fetchAll()
        }
    }
</script>