<template>
    <div>
        <slot v-if="hasAccess"></slot>
    </div>
</template>
<script>
    import {
        VBtn,
        VCard,
        VCardActions,
        VCardText,
        VCol,
        VContainer,
        VForm,
        VRow,
        VTextField,
        VToolbar,
        VToolbarTitle,
    } from 'vuetify/lib'
    import './Login.scss'
    import axios from 'axios'
    import {mapActions} from 'vuex'
    import {resources} from '@/plugins/config';
    import {getMessage} from '@/utils'
    import {userFactory} from "@/plugins/auth";

    export default {
        name: 'acl-container',
        components: {
            VBtn,
            VCard,
            VCardActions,
            VCardText,
            VCol,
            VContainer,
            VForm,
            VRow,
            VTextField,
            VToolbar,
            VToolbarTitle,
        },
        methods: {
            /**
             * Conecta o State do Redux nas Propriedades do Componente
             *
             * @param state State do Redux com os Reducers
             * @param ownProps
             * @return {{hasAccess: boolean}} Objeto que será fundido às props do Componente
             */
            mapStateToProps(state, ownProps) {
                const route = aclSelectors.findMatch(state, ownProps.url);
                let acl = [];

                // Pega as regras de ACL da rota, caso exista
                if (route && route.acl) {
                    acl = acl.concat(route.acl);
                }

                // Faz o merge com as regras de ACL deste componente
                if (ownProps.acl && ownProps.acl.length) {
                    ownProps.acl.forEach(function(rule) {
                        if (acl.indexOf(rule) === -1) {
                            acl.push(rule);
                        }
                    });
                }

                return {
                    hasAccess: aclSelectors.checkAcl(state, acl)
                };
            },
            ...mapActions({
                addToast: 'toast/addToast',
            }),
        },
        props: {
            acl: Array,
            url: String
        },
        data() {
            return {
                hasAccess: false
            }
        },
        mounted() {
        }
    }
</script>

<!--<AclContainer acl={['/arcos/pessoa::PUT::entity']}>-->
<!--</AclContainer>-->