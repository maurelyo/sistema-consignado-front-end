<template>
    <router-link
            v-if="hasPermission"
            :to="routeName">
            <a :href="href" @click="navigate">
                <slot></slot>
            </a>
    </router-link>
</template>

<script>
    export default {
        name: 'router-link-permission',
        data() {
            let route = this.$router.options.routes.find((route) => route.name === this.routeName);
            return {
                hasPermission: route ? route.hasPermission : false
            }
        },
        props: {
            routeName: String,
        },
    }
</script>
