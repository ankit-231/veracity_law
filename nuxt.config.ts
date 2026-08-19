// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: "2025-07-15",
    devtools: { enabled: true },
    modules: ["@nuxtjs/robots", "@nuxtjs/sitemap", "@nuxt/image", "@nuxtjs/tailwindcss"],
    site: {
        url: "https://lawveracity.swotaha.com",
        name: "Veracity Law",
    },
    css: ["~/assets/css/main.css"],
    tailwindcss: {
        cssPath: "~/assets/css/main.css",
    },
    app: {
        head: {
            htmlAttrs: { lang: "en" },
            link: [
                { rel: "preconnect", href: "https://fonts.googleapis.com" },
                {
                    rel: "preconnect",
                    href: "https://fonts.gstatic.com",
                    crossorigin: "",
                },
                {
                    rel: "stylesheet",
                    href: "https://fonts.googleapis.com/css2?family=Zilla+Slab:wght@500;600;700&family=Work+Sans:wght@400;500;600&display=swap",
                },
            ],
        },
    },
});
