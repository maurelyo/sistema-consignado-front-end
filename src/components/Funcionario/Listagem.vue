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
                <div v-if="item.dt_nascimento">{{ item.dt_nascimento | moment('DD [de] MMMM') }}</div>
                <div v-if="!item.dt_nascimento">-</div>
            </template>

            <template v-slot:item.usuario="{ item }">
                <div v-if="item.usuario">{{ item.usuario.ds_email }}</div>
                <div v-if="!item.usuario">-</div>
            </template>

            <template v-slot:item.telefones="{ item }">
                <div v-if="(item.telefones && item.telefones[0])">{{ item.telefones[0].nu_telefone }}</div>
                <div v-if="!(item.telefones && item.telefones[0])">-</div>
            </template>

            <template v-slot:item.action="{ item }">
                <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                            <v-btn :to="{name: 'manter-funcionario', params: {id_funcionario: item.id_funcionario}}"
                                   link icon color="grey darken-1" v-on="on">
                                <v-icon>mdi-pencil</v-icon>
                            </v-btn>
                    </template>
                    <span>Editar</span>
                </v-tooltip>
            </template>
        </v-data-table>
    </div>
</template>

<script>
    import {VAvatar, VBtn, VCardTitle, VDataTable, VIcon, VImg, VTextField, VTooltip} from 'vuetify/lib'
    import {mapActions, mapGetters} from 'vuex'
    import {getColor} from '@/utils'
    import AclContainer from "../../plugins/acl/AclContainer";

    export default {
        name: 'listagem-funcionario',
        components: {
            AclContainer,
            VCardTitle,
            VTextField,
            VDataTable,
            VAvatar,
            VImg, VBtn, VIcon, VTooltip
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
                firstTelefone: 'funcionario/firstTelefone',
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
                        value: 'dt_nascimento',
                    },
                    {
                        text: 'E-mail',
                        align: 'center',
                        value: 'usuario',
                    },
                    {
                        text: 'Telefone',
                        align: 'center',
                        value: 'telefones',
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
            this.isLoading = true;
            this.fetchAllFuncionario().then(() => {
                let arrPromisesUsuario = [];
                let arrPromisesTelefone = [];
                this.all().map(funcionario => {
                    arrPromisesUsuario.push(this.fetchUsuario(funcionario.id_funcionario));
                    arrPromisesTelefone.push(this.fetchAllTelefone(funcionario.id_funcionario));
                });
                Promise.all(arrPromisesUsuario.concat(arrPromisesTelefone)).then(() => {
                    this.isLoading = false;
                });
            }).catch(() => {
                this.isLoading = false
            })
        }
    }
</script>