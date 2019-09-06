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
            <template v-slot:item.tx_foto="{ item }">
                <v-avatar
                        class="profile"
                        size="50">
                    <v-img v-if="item.tx_foto" :src="tx_foto"></v-img>
                    <v-img v-if="!item.tx_foto" src="@/assets/img/default-profile-icon-24.png"></v-img>
                </v-avatar>
            </template>

            <template v-slot:item.dt_nascimento="{ item }">
                <div v-if="item.dt_nascimento">{{ item.dt_nascimento | moment('DD/MM/YYYY') }}</div>
                <div v-if="!item.dt_nascimento">-</div>
            </template>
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
    </div>
</template>

<script>
    import {VCardTitle, VDataTable, VTextField,VAvatar, VImg} from 'vuetify/lib'
    import {mapActions, mapGetters} from 'vuex'
    import {getColor} from '@/utils'

    export default {
        name: 'listagem-funcionario',
        components: {
            VCardTitle,
            VTextField,
            VDataTable,
            VAvatar,
            VImg,
        },
        methods: {
            getColor: (noAtendimentoSituacao) => {
                return getColor(noAtendimentoSituacao);
            },
            all: () => [],
            ...mapActions({
                fetchAllFuncionario: 'funcionario/fetchAll',
                fetchUsuario: 'funcionario/fetchUsuario',
                fetchAllTelefone: 'funcionario/fetchAllTelefone',
            }),
            ...mapGetters({
                all: 'funcionario/all',
            }),
        },
        data() {
            return {
                headers: [
                    {
                        text: '',
                        align: 'center',
                        sortable: false,
                        value: 'tx_foto',
                    },
                    {
                        text: 'Nome',
                        align: 'left',
                        value: 'no_funcionario',
                    },
                    {
                        text: 'Aniversário',
                        align: 'center',
                        sortable: false,
                        value: 'dt_nascimento',
                    },
                    {
                        text: 'Usuário',
                        align: 'center',
                        sortable: false,
                        value: 'usuario',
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
            this.fetchAllFuncionario().then(() => {
                let arrPromisesUsuario = [];
                let arrPromisesTelefone = [];
                this.all().map(funcionario => {
                    arrPromisesUsuario.push(this.fetchUsuario(funcionario.id_funcionario));
                    arrPromisesTelefone.push(this.fetchAllTelefone(funcionario.id_funcionario));
                });
                Promise.all(arrPromisesUsuario.concat(arrPromisesTelefone)).then(() => {
                    console.log('carregou');
                });
            })
        }
    }
</script>