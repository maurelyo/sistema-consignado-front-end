<template>
    <v-card class="menu-avatar-wrapper" tile outlined>
        <v-img :aspect-ratio="9/10"
               src="@/assets/img/AvatarBackgroundMaterialize.jpg">
            <template>
                <v-row>
                    <v-col cols="12" class="py-10 pb-0 text-center">
                        <v-tooltip right>
                            <template v-slot:activator="{ on }">
                                <v-avatar
                                        v-on="on"
                                        class="profile avatar-click"
                                        size="112">
                                    <v-img v-if="txFoto"
                                           :src="txFoto"
                                           @click="abrirFileInput"></v-img>
                                    <v-img v-if="!txFoto"
                                           src="@/assets/img/default-profile-icon-24.png"
                                           @click="abrirFileInput"></v-img>
                                </v-avatar>
                            </template>
                            <span>Alterar foto do perfil</span>
                        </v-tooltip>
                    </v-col>
                    <v-col class="py-0 text-center white--text">
                        <v-list-item>
                            <v-list-item-content>
                                <v-list-item-title class="white--text">{{ noUsuario }}</v-list-item-title>
                                <v-list-item-subtitle class="white--text">{{ noPerfil }}</v-list-item-subtitle>
                            </v-list-item-content>
                        </v-list-item>
                    </v-col>
                    <input
                            hidden
                            ref="avatarInputFile"
                            name="avatarInputFile"
                            type="file"
                            accept="image/png, image/jpeg, image/bmp"
                            @change="alterarFotoFuncionario">
                </v-row>
            </template>
        </v-img>
    </v-card>
</template>

<script>
    import {
        VAvatar,
        VCard,
        VCol,
        VImg,
        VListItem,
        VListItemContent,
        VListItemSubtitle,
        VListItemTitle,
        VRow,
        VTooltip
    } from 'vuetify/lib'
    import {userFactory} from '@/plugins/auth'
    import {mapActions, mapGetters} from 'vuex'
    import './MenuAvatar.scss';

    const strErrorMessage = 'A imagem deve conter menos que 2MB.';

    export default {
        name: "menu-avatar",
        components: {
            VAvatar,
            VCard,
            VCol,
            VImg,
            VListItem,
            VListItemContent,
            VListItemSubtitle,
            VListItemTitle,
            VRow,
            VTooltip
        },
        props: {
            noPerfil: {
                type: String,
                default: 'Visitante'
            },
            noUsuario: {
                type: String,
                default: 'Usuário'
            },
            txFoto: {
                type: String,
                default: ''
            },
            recuperarDadosUsuarioLogado: {
                type: Function
            }
        },
        methods: {
            ...mapActions({
                addToast: 'toast/addToast',
                createAnexo: 'atlas/create',
                patchFuncionario: 'funcionario/patch',
            }),
            abrirFileInput() {
                this.$refs.avatarInputFile.click()
            },
            alterarFotoFuncionario() {
                let anexo = this.$refs.avatarInputFile.files[0];
                if (anexo && anexo.size) {
                    if (anexo.size > 2097152) {
                        this.addToast({
                            text: strErrorMessage,
                            color: 'error',
                        });
                        return;
                    }
                    let formData = new FormData;
                    formData.append('anexo', anexo);
                    formData.append('id_referencia', userFactory().getFuncionario);
                    formData.append('ds_recurso', this.constRecursoAvatar);
                    this.createAnexo(formData).then((anexo) => {
                        this.patchFuncionario({
                            id_funcionario: userFactory().getFuncionario,
                            tx_foto: anexo.no_url
                        }).then(() => {
                            this.recuperarDadosUsuarioLogado(userFactory().getFuncionario)
                        })
                    });
                }
            }
        },
        computed: {
            ...mapGetters({
                constRecursoAvatar: 'atlas/getConstRecursoAvatar',
            }),
        },
    }
</script>