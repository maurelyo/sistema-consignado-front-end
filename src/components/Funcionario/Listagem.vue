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
                :items="all"
                hide-default-footer
                class="elevation-1"
                :loading="isLoading"
                :search="search"
                :sort-by="['no_funcionario']"
                :sort-desc="[false]"
                item-key="id_funcionario"
                :items-per-page="100"
        >
            <template v-slot:item.tx_foto="{ item }">
                <v-avatar
                        class="profile"
                        size="50">
                    <v-img v-if="item.tx_foto" :src="item.tx_foto"></v-img>
                    <v-img v-if="!item.tx_foto" src="@/assets/img/default-profile-icon-24.png"></v-img>
                </v-avatar>
            </template>

            <template v-slot:item.dt_nascimento="{ item }">
                <div v-if="item.dt_nascimento">{{ item.dt_nascimento | moment('DD [de] MMMM') }}</div>
                <div v-if="!item.dt_nascimento">-</div>
            </template>

            <template v-slot:item.ds_email="{ item }">
                <div v-if="item.ds_email">{{ item.ds_email }}</div>
                <div v-if="!item.ds_email">-</div>
            </template>

            <template v-slot:item.nu_telefone="{ item }">
                <div v-if="item.nu_telefone">{{ formatPhone(item.nu_telefone) }}</div>
                <div v-if="!item.nu_telefone">-</div>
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
                <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                        <v-btn @click="openDialogExcluir(item)"
                               link icon color="grey darken-1" v-on="on">
                            <v-icon>mdi-delete-outline</v-icon>
                        </v-btn>
                    </template>
                    <span>Excluir</span>
                </v-tooltip>
            </template>
        </v-data-table>
        <dialog-confirm
                :isDialogOpen="isDialogExcluirOpen"
                :toogleCancelar="closeDialogExcluir"
                :toogleSalvar="excluirFuncionario"
                textSalvar="Excluir">
            <div class="text-center">
                Deseja realmente excluir o funcionário <b>{{objFuncionarioExcluir.no_funcionario}}</b>?
            </div>
        </dialog-confirm>
    </div>
</template>

<script>
    import {VAvatar, VBtn, VCardTitle, VDataTable, VIcon, VImg, VTextField, VTooltip} from 'vuetify/lib'
    import {mapActions, mapGetters} from 'vuex'
    import {formatPhone, getColor} from '@/utils'
    import DialogConfirm from '@/components/Dialog/Confirm'

    export default {
        name: 'listagem-funcionario',
        components: {
            DialogConfirm,
            VCardTitle,
            VTextField,
            VDataTable,
            VAvatar,
            VImg, VBtn, VIcon, VTooltip
        },
        methods: {
            getColor,
            formatPhone,
            ...mapActions({
                addToast: 'toast/addToast',
                fetchAllFuncionario: 'funcionario/fetchAll',
                removeFuncionario: 'funcionario/remove',
            }),
            closeDialogExcluir() {
                this.isDialogExcluirOpen = false;
                this.objFuncionarioExcluir = {};
            },
            openDialogExcluir(objFuncionario) {
                this.isDialogExcluirOpen = true;
                this.objFuncionarioExcluir = objFuncionario;
            },
            excluirFuncionario() {
                if (this.objFuncionarioExcluir.id_funcionario) {
                    this.isDialogExcluirOpen = false;
                    this.removeFuncionario(this.objFuncionarioExcluir.id_funcionario).then(
                        this.addToast({
                            text: 'Funcionário excluído com sucesso',
                            color: 'success',
                        })
                    );
                }
            }
        },
        computed: {
            ...mapGetters({
                all: 'funcionario/all',
                isLoading: 'funcionario/isLoading',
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
                        value: 'ds_email',
                    },
                    {
                        text: 'Telefone',
                        align: 'center',
                        value: 'nu_telefone',
                    },
                    {
                        text: '',
                        align: 'center',
                        sortable: false,
                        value: 'action',
                    },
                ],
                search: '',
                isDialogExcluirOpen: false,
                objFuncionarioExcluir: {}
            }
        },
        mounted () {
            this.fetchAllFuncionario();
        }
    }
</script>