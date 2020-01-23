<template>
    <div class="listagem-importacao-wrapper">
        <v-card-title>
            Importações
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
                :items="all"
                hide-default-footer
                class="elevation-1"
                :loading="isLoading"
                :search="search"
                :sort-by="['dt_cadastro']"
                :sort-desc="[true]"
                item-key="id_importacao"
                :items-per-page="100"
        >
            <template v-slot:item.in_permite_idoso="{ item }">
                <div>{{ item.in_permite_idoso ? 'Sim' : 'Não' }}</div>
            </template>

            <template v-slot:item.in_importar_telefone="{ item }">
                <div>{{ item.in_importar_telefone ? 'Sim' : 'Não' }}</div>
            </template>

            <template v-slot:item.in_importar_email="{ item }">
                <div>{{ item.in_importar_email ? 'Sim' : 'Não' }}</div>
            </template>

            <template v-slot:item.in_importar_endereco="{ item }">
                <div>{{ item.in_importar_endereco ? 'Sim' : 'Não' }}</div>
            </template>

            <template v-slot:item.dt_cadastro_alias="{ item }">
                <div class="col_data text-uppercase">
                    {{ item.dt_cadastro | moment('DD MMM YY') }}
                </div>
            </template>

            <template v-slot:item.dt_cadastro="{ item }">
                <div class="col_data text-uppercase">
                    {{ item.dt_cadastro | moment('H:mm:ss') }}
                </div>
            </template>

            <template v-slot:item.dt_alteracao="{ item }">
                <div v-if="item.dt_alteracao" class="col_data text-uppercase">
                    {{ item.dt_alteracao | moment('H:mm:ss') }}
                </div>
                <div v-if="!item.dt_alteracao" class="font-italic">
                    Não finalizado
                </div>
            </template>
        </v-data-table>
    </div>
</template>

<script>
    import {VCardTitle, VDataTable, VTextField} from 'vuetify/lib'
    import {mapActions, mapGetters} from 'vuex'
    import {formatPhone, getColor} from '@/utils'
    import './Listagem.scss'

    export default {
        name: 'listagem-importacao',
        components: {
            VCardTitle,
            VTextField,
            VDataTable,
        },
        methods: {
            getColor,
            formatPhone,
            ...mapActions({
                fetchAllImportacao: 'importacao/fetchAll',
            }),
        },
        computed: {
            ...mapGetters({
                all: 'importacao/all',
                isLoading: 'importacao/isLoading',
            }),
        },
        data() {
            return {
                headers: [
                    {
                        text: 'Nome',
                        align: 'left',
                        value: 'no_importacao',
                    },
                    {
                        text: 'Contém idoso',
                        align: 'center',
                        value: 'in_permite_idoso',
                    },
                    {
                        text: 'Contém telefone',
                        align: 'center',
                        value: 'in_importar_telefone',
                    },
                    {
                        text: 'Contém e-mail',
                        align: 'center',
                        value: 'in_importar_email',
                    },
                    {
                        text: 'Contém endereço',
                        align: 'center',
                        value: 'in_importar_endereco',
                    },
                    {
                        text: 'Data',
                        align: 'center',
                        value: 'dt_cadastro_alias',
                    },
                    {
                        text: 'Hora início',
                        align: 'center',
                        value: 'dt_cadastro',
                    },
                    {
                        text: 'Hora fim',
                        align: 'center',
                        value: 'dt_alteracao',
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
            this.fetchAllImportacao();
        }
    }
</script>