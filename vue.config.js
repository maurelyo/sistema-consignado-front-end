module.exports = {
    css: {
        loaderOptions: {
            sass: {
                data: `@import "~@/sass/main.scss"`,
            },
        },
    },
    chainWebpack: config => {
        ["vue-modules", "vue", "normal-modules", "normal"].forEach((match) => {
            config.module.rule('scss').oneOf(match).use('sass-loader')
                .tap(opt => Object.assign(opt, { data: `@import '~@/sass/main.scss';` }))
        })
    },
    configureWebpack: config => {
        config.module.rules.push({
            // "oneOf" will traverse all following loaders until one will
            // match the requirements. When no loader matches it will fall
            // back to the "file" loader at the end of the loader list.
            oneOf: [
                {
                    test: /\.env.js$/,
                    loader: require.resolve('./src/plugins/config/envObjLoader')
                },
            ]
        })
    }
};