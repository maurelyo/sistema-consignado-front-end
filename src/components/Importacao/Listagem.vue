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
                <v-icon color="green" v-if="item.in_permite_idoso">mdi-check</v-icon>
                <v-icon color="red lighten-4" v-if="!item.in_permite_idoso">mdi-close</v-icon>
            </template>

            <template v-slot:item.in_importar_telefone="{ item }">
                <v-icon color="green" v-if="item.in_importar_telefone">mdi-check</v-icon>
                <v-icon color="red lighten-4" v-if="!item.in_importar_telefone">mdi-close</v-icon>
            </template>

            <template v-slot:item.in_importar_email="{ item }">
                <v-icon color="green" v-if="item.in_importar_email">mdi-check</v-icon>
                <v-icon color="red lighten-4" v-if="!item.in_importar_email">mdi-close</v-icon>
            </template>

            <template v-slot:item.in_importar_endereco="{ item }">
                <v-icon color="green" v-if="item.in_importar_endereco">mdi-check</v-icon>
                <v-icon color="red lighten-4" v-if="!item.in_importar_endereco">mdi-close</v-icon>
            </template>

            <template v-slot:item.dt_cadastro="{ item }">
                <div class="col_data text-uppercase">
                    {{ item.dt_cadastro | moment('DD MMM, H:mm:ss') }}
                </div>
            </template>

            <template v-slot:item.dt_alteracao="{ item }">
                <div v-if="item.dt_alteracao" class="col_data text-uppercase">
                    {{ item.dt_alteracao | moment('DD MMM, H:mm:ss') }}
                </div>
                <div v-if="!item.dt_alteracao" class="font-italic">
                    Não finalizado
                </div>
            </template>

            <template v-slot:item.qt_sucesso="{ item }">
                <div v-if="item.qt_sucesso >= 0">
                    {{ item.qt_sucesso }}
                </div>
                <div v-if="item.qt_sucesso === null" class="font-italic">
                    Não finalizado
                </div>
            </template>

            <template v-slot:item.qt_falha="{ item }">
                <div v-if="item.qt_falha >= 0">
                    {{ item.qt_falha }}
                </div>
                <div v-if="item.qt_falha === null" class="font-italic">
                    Não finalizado
                </div>
            </template>
        </v-data-table>
    </div>
</template>

<script>
    import {VCardTitle, VDataTable, VTextField, VIcon} from 'vuetify/lib'
    import {mapActions, mapGetters} from 'vuex'
    import {formatPhone, getColor} from '@/utils'
    import './Listagem.scss'

    export default {
        name: 'listagem-importacao',
        components: {
            VCardTitle,
            VTextField,
            VDataTable,
            VIcon,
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
                        text: 'Idoso',
                        align: 'center',
                        value: 'in_permite_idoso',
                    },
                    {
                        text: 'Telefone',
                        align: 'center',
                        value: 'in_importar_telefone',
                    },
                    {
                        text: 'E-mail',
                        align: 'center',
                        value: 'in_importar_email',
                    },
                    {
                        text: 'Endereço',
                        align: 'center',
                        value: 'in_importar_endereco',
                    },
                    {
                        text: 'Data início',
                        align: 'center',
                        value: 'dt_cadastro',
                    },
                    {
                        text: 'Data fim',
                        align: 'center',
                        value: 'dt_alteracao',
                    },
                    {
                        text: 'Qtde. sucesso',
                        align: 'right',
                        value: 'qt_sucesso',
                    },
                    {
                        text: 'Qtde. falha',
                        align: 'right',
                        value: 'qt_falha',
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