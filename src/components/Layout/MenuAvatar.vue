<template>
    <v-card class="menu-avatar-wrapper" tile outlined>
        <v-img :aspect-ratio="9/10"
               src="@/assets/img/AvatarBackgroundMaterialize.jpg">
            <template>
                <v-row>
                    <v-col cols="12" class="py-10 pb-0 text-center">
                        <v-avatar
                                class="profile"
                                size="112">
                            <v-img v-if="txFoto" :src="txFoto"></v-img>
                            <v-img v-if="!txFoto" src="@/assets/img/default-profile-icon-24.png"></v-img>
                        </v-avatar>
                    </v-col>
                    <v-col class="py-0 text-center white--text">
                        <v-list-item>
                            <v-list-item-content>
                                <v-list-item-title class="white--text">{{ noUsuario }}</v-list-item-title>
                                <v-list-item-subtitle class="white--text">{{ noPerfil }}</v-list-item-subtitle>
                            </v-list-item-content>
                        </v-list-item>
                    </v-col>
                </v-row>

<!--                <vue-upload-component-->
<!--                        ref="upload"-->
<!--                        v-model="novaTxFoto"-->
<!--                        post-action="/post.method"-->
<!--                        put-action="/put.method"-->
<!--                        @input-file="inputFile"-->
<!--                        @input-filter="inputFilter"-->
<!--                >-->
<!--                    Upload file-->
<!--                </vue-upload-component>-->
                        <v-file-input
                                :rules="rulesFileInput"
                                accept="image/png, image/jpeg, image/bmp"
                                placeholder="Pick an avatar"
                                prepend-icon="mdi-camera"
                                label="Avatar"
                                v-model="novaTxFoto"
                        ></v-file-input>
            </template>
        </v-img>
    </v-card>
</template>

<script>
    import {
        VAvatar,
        VCard,
        VCol,
        VFileInput,
        VImg,
        VListItem,
        VListItemContent,
        VListItemSubtitle,
        VListItemTitle,
        VRow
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
            VRow,
            VImg,
            VListItem,
            VListItemContent,
            VListItemSubtitle,
            VListItemTitle,
            VFileInput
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
        data() {
            return {
                novaTxFoto: null,
                isLoadingFotoPerfil: false,
                success: false,
                rulesFileInput: [
                    value => !value || value.size < 2097152 || strErrorMessage,
                ],
            }
        },
        methods: {
            ...mapActions({
                addToast: 'toast/addToast',
                createAnexo: 'atlas/create',
                patchFuncionario: 'funcionario/patch',
            }),
        },
        computed: {
            ...mapGetters({
                constRecursoAvatar: 'atlas/getConstRecursoAvatar',
            }),
        },
        watch: {
            novaTxFoto() {
                if (this.novaTxFoto && this.novaTxFoto.size) {
                    if (this.novaTxFoto.size > 2097152) {
                        this.addToast({
                            text: strErrorMessage,
                            color: 'error',
                        });
                        return;
                    }
                    let formData = new FormData;
                    formData.append('anexo', this.novaTxFoto);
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
        }
    }
</script>