<template>
    <v-app>
        <v-app-bar app v-if="isAuthenticated">
            <v-app-bar-nav-icon @click="drawer = !drawer" color="grey"></v-app-bar-nav-icon>
            <!--            <v-btn fab depressed dark color="grey" small>-->
            <!--                <v-icon>mdi-magnify</v-icon>-->
            <!--            </v-btn>-->
            <div class="flex-grow-1"></div>
            <!--            <v-badge-->
            <!--                    overlap-->
            <!--                    color="accent"-->
            <!--                    class="align-self-center badge-new-notification"-->
            <!--            >-->
            <!--                <template v-slot:badge>&nbsp;</template>-->
            <!--                <v-btn icon color="grey">-->
            <!--                    <v-icon>mdi-bell-outline</v-icon>-->
            <!--                </v-btn>-->
            <!--            </v-badge>-->

            <v-tooltip bottom>
                <template v-slot:activator="{ on }">
                    <v-btn icon color="grey" @click="logout()" v-on="on">
                        <v-icon>mdi-power</v-icon>
                    </v-btn>
                </template>
                <span>Sair com segurança</span>
            </v-tooltip>
        </v-app-bar>
        <v-navigation-drawer app
                             v-if="isAuthenticated"
                             v-model="drawer">
            <v-list-item>
                <v-list-item-content class="text-center ml-10">
                    <v-img src="@/assets/img/apolo_slim.png" max-width="72" class="ml-8"></v-img>
                    <v-list-item-subtitle class="ml-n10">
                        consignados
                    </v-list-item-subtitle>
                </v-list-item-content>
            </v-list-item>
            <v-card tile outlined>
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
<!--                        <v-file-input-->
<!--                                accept="image/png, image/jpeg, image/bmp"-->
<!--                                placeholder="Pick an avatar"-->
<!--                                prepend-icon="mdi-camera"-->
<!--                                label="Avatar"-->
<!--                                v-model="novaTxFoto"-->
<!--                        ></v-file-input>-->
                    </template>
                </v-img>
            </v-card>
            <v-divider></v-divider>
            <v-list dense
                    nav
                    rounded>
                <acl-menu :items-menu="itemsMenuTratado"></acl-menu>
            </v-list>
        </v-navigation-drawer>
        <v-content class="grey-container-background">
            <transition>
                <router-view></router-view>
            </transition>
        </v-content>
        <toast></toast>
    </v-app>
</template>

<script>
    import {
        VApp,
        VAppBar,
        VAppBarNavIcon,
        VAvatar,
        VBtn,
        VCard,
        VCol,
        VContent,
        VDivider,
        VFileInput,
        VIcon,
        VImg,
        VList,
        VListItem,
        VListItemContent,
        VListItemSubtitle,
        VListItemTitle,
        VNavigationDrawer,
        VRow,
        VTooltip,
    } from 'vuetify/lib';
    import {userFactory} from '@/plugins/auth'
    import Toast from '@/plugins/toast/Toast'
    import {mapActions, mapGetters} from 'vuex'
    import get from '@/resources/index'
    import {getMessage} from '@/utils'
    import AclMenu from "./plugins/acl/AclMenu";

    const funcionarioResource = get('funcionario');

    export default {
        components: {
            AclMenu,
            VApp,
            VAppBar,
            VAppBarNavIcon,
            VAvatar,
            VBtn,
            VCard,
            VCol,
            VFileInput,
            VContent,
            VDivider,
            VIcon,
            VImg,
            VList,
            VListItem,
            VListItemContent,
            VListItemSubtitle,
            VListItemTitle,
            VNavigationDrawer,
            VRow,
            Toast,
            VTooltip,
        },
        data() {
            return {
                drawer: true,
                isAuthenticated: false,
                itemsMenu: [],
                noPerfil: userFactory().cookieInfo ? userFactory().cookieInfo.no_perfil : null,
                noUsuario: userFactory().cookieInfo ? userFactory().cookieInfo.no_usuario : null,
                txFoto: userFactory().cookieInfo ? userFactory().cookieInfo.tx_foto : null,
                // novaTxFoto: null,
                // isLoadingFotoPerfil: false,
                // success: false,
                // rulesFotoPerfil: [
                //     value => !value || value.size < 2097152 || 'A imagem deve conter menos que 2MB.',
                // ],
            }
        },
        methods: {
            logout() {
                userFactory().logout()
            },
            ...mapActions({
                setRoutes: 'acl/setRoutes',
                loadPermissoes: 'acl/loadPermissoes',
                addToast: 'toast/addToast',
                fetchAllCarteira: 'carteiraCliente/fetchAllCarteira',
                fetchAllCarteiraCliente: 'carteiraCliente/fetchAllCliente',
                // patchFotoPerfil: 'funcionario/patch',
            }),
            recuperarDadosUsuarioLogado(idFuncionario) {
                return funcionarioResource.fetchUsuario(idFuncionario).then(response => {
                    if (response.data.data) {
                        let objUser = {
                            no_usuario: response.data.data.no_usuario,
                            no_perfil: response.data.data.no_perfil,
                            tx_foto: response.data.data.tx_foto,
                        };
                        this.noPerfil = objUser.no_perfil;
                        this.noUsuario = objUser.no_usuario;
                        this.txFoto = objUser.tx_foto;
                        userFactory().setUser(objUser);
                    }
                    this.isLoading = false;
                }).catch(error => {
                    this.addToast({
                        text: getMessage(error),
                        color: 'error',
                    });
                    this.isLoading = false;
                });
            },
        },
        computed: {
            ...mapGetters({
                getPermissoes: 'acl/getPermissoes',
                getClienteProxAtendimento: 'carteiraCliente/getClienteProxAtendimento',
            }),
            itemsMenuTratado: {
                get() {
                    return this.itemsMenu.filter((menu) => {
                        return this.$router.options.routes.find(route => route.name === menu.routeName);
                    })
                },
            },
        },
        watch: {
            isAuthenticated() {
                if (this.isAuthenticated) {
                    this.loadPermissoes().then(() => {
                        if (this.getPermissoes.length === 0) {
                            this.logout();
                        }
                        this.setRoutes(this.$router.options.routes)
                    })
                }
            },
            getClienteProxAtendimento() {
                // Quando o Cliente de Proximo Atendimento é atualizado
                // Altera o botão do menu com o novo id como parametro
                this.itemsMenu = [
                    {
                        title: 'Conquistar cliente',
                        icon: 'mdi-phone-outgoing',
                        routeName: 'detalhar-cliente',
                        params: {id_cliente: this.getClienteProxAtendimento}
                    },
                    {title: 'Histórico de atendimentos', icon: 'mdi-history', routeName: 'atendimentos'},
                    {title: 'Funcionários', icon: 'mdi-account-card-details-outline', routeName: 'funcionarios'},
                    {title: 'Importar .csv', icon: 'mdi-cloud-upload-outline', routeName: 'sem-rota'},
                ];
            },
            novaTxFoto() {
                if (this.novaTxFoto && this.novaTxFoto.size) {
                    if (this.novaTxFoto.size > 1048576) {
                        this.addToast({
                            text: 'A imagem deve conter menos que 1MB.',
                            color: 'error',
                        });
                        return;
                    }
                    const reader = new FileReader();
                    reader.readAsDataURL(this.novaTxFoto);
                    reader.onload = () => {
                        this.patchFotoPerfil({
                            id_funcionario: userFactory().getFuncionario,
                            tx_foto: reader.result
                        })
                    };
                    reader.onerror = error => {
                        this.addToast({
                            text: getMessage(error),
                            color: 'error',
                        });
                    };
                }
            }
        },
        beforeCreate() {
            if (!userFactory().token && (this.$route.name !== 'login' && this.$route.name !== 'password-reset')) {
                this.$router.push('/login');
            }
        },
        mounted() {
            this.isAuthenticated = !!userFactory().token;
            if (this.isAuthenticated) {
                if (!userFactory().getFuncionario) {
                    this.fetchAllCarteira().then(() => {
                        this.recuperarDadosUsuarioLogado(userFactory().getFuncionario)
                    })
                }
                if (Object.entries(userFactory().cookieInfo).length === 0 && userFactory().getFuncionario) {
                    this.recuperarDadosUsuarioLogado(userFactory().getFuncionario)
                }
            }
        },
        updated() {
            if (!this.getClienteProxAtendimento) {
                this.fetchAllCarteiraCliente();
            }
        }
    }
</script>